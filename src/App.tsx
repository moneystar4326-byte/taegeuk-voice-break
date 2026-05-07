import { useState, useEffect, useCallback, useRef } from "react";
import "./App.css";
import type { FallingWord, GameState, PoomsaeLevel } from "./engine/gameTypes";
import { createTargetWord, createDistractorWord } from "./engine/spawnEngine";
import { isLooseVoiceMatch, normalizeKoreanText } from "./engine/voiceMatchEngine";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { soundEngine } from "./engine/soundEngine";
import { ALL_LEVELS } from "./data/poomsaeWords";

// Components
import FallingWordComponent from "./components/FallingWord";
import GameHUD from "./components/GameHUD";
import VoicePanel from "./components/VoicePanel";
import ResultScreen from "./components/ResultScreen";

const INITIAL_TIME = 180;
const COMBO_SCORE_BASE = 100;

function App() {
  const [selectedLevel, setSelectedLevel] = useState<PoomsaeLevel>(ALL_LEVELS[0]);
  const [showLevelSelect, setShowLevelSelect] = useState(true);
  
  const [gameState, setGameState] = useState<GameState>({
    status: "ready",
    score: 0,
    lives: 3,
    combo: 0,
    maxCombo: 0,
    timeLeft: INITIAL_TIME,
    brokenCount: 0,
    missedCount: 0,
    mistakes: 0,
    currentStepIndex: 0,
    words: [],
    lastTranscript: "",
    lastJudgement: null,
    message: null,
  });

  const { transcript, lastResultAt, isListening, error, start, stop, clearTranscript } = useSpeechRecognition();
  const lastLaneRef = useRef(-1);
  const spawnTimerRef = useRef<number | null>(null);
  const requestRef = useRef<number | null>(null);
  const lastProcessedTimeRef = useRef(0); 
  
  // --- 자동 격파 방지 핵심 Refs ---
  const successLockRef = useRef(false);
  const stepChangedAtRef = useRef(Date.now());
  const processedStepRef = useRef<{
    stepIndex: number;
    spoken: string;
    time: number;
  } | null>(null);
  const lastVoiceEventAtRef = useRef(0);

  // 현재 목표 단어
  const currentTargetWord = selectedLevel.sequence[gameState.currentStepIndex];

  // 메시지 자동 삭제 처리
  useEffect(() => {
    if (gameState.message) {
      const timer = setTimeout(() => {
        setGameState(prev => ({ ...prev, message: null }));
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [gameState.message]);

  // 스텝 변경 시 쿨다운 및 초기화
  useEffect(() => {
    stepChangedAtRef.current = Date.now();
    clearTranscript();
    processedStepRef.current = null;
    console.log("[DEBUG] Step changed to:", gameState.currentStepIndex);
  }, [gameState.currentStepIndex, clearTranscript]);

  // 레벨 선택 처리
  const handleSelectLevel = (level: PoomsaeLevel) => {
    setSelectedLevel(level);
    setShowLevelSelect(false);
    setGameState(prev => ({
      ...prev,
      status: "ready",
      timeLeft: level.timeLimit,
      currentStepIndex: 0,
      lives: 3,
      score: 0,
      combo: 0,
      words: []
    }));
  };

  // 게임 시작
  const startGame = () => {
    setGameState({
      status: "playing",
      score: 0,
      lives: 3,
      combo: 0,
      maxCombo: 0,
      timeLeft: selectedLevel.timeLimit,
      brokenCount: 0,
      missedCount: 0,
      mistakes: 0,
      currentStepIndex: 0,
      words: [],
      lastTranscript: "",
      lastJudgement: null,
      message: `${selectedLevel.name} 시작!`,
    });
    lastLaneRef.current = -1;
    successLockRef.current = false;
    processedStepRef.current = null;
    stepChangedAtRef.current = Date.now();
    lastVoiceEventAtRef.current = 0;
    clearTranscript();
    start();
    soundEngine.playWarningSound();
  };

  // 게임 오버
  const handleGameOver = useCallback(() => {
    setGameState(prev => ({ ...prev, status: "gameover" }));
    stop();
    soundEngine.playGameOverSound();
  }, [stop]);

  // 클리어
  const handleClear = useCallback(() => {
    setGameState(prev => ({ ...prev, status: "cleared" }));
    stop();
    soundEngine.playClearSound();
  }, [stop]);

  // 타이머 처리
  useEffect(() => {
    let timer: number | null = null;
    if (gameState.status === "playing" && gameState.timeLeft > 0) {
      timer = window.setInterval(() => {
        setGameState(prev => {
          if (prev.timeLeft <= 1) {
            handleGameOver();
            return { ...prev, timeLeft: 0 };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [gameState.status, gameState.timeLeft, handleGameOver]);

  // 스폰 엔진
  useEffect(() => {
    if (gameState.status !== "playing") return;

    spawnTimerRef.current = window.setInterval(() => {
      setGameState(prev => {
        const hasTargetOnScreen = prev.words.some(
          w => w.role === "target" && w.stepIndex === prev.currentStepIndex && w.status === "falling"
        );
        
        let newWord: FallingWord | null = null;
        
        if (!hasTargetOnScreen) {
          newWord = createTargetWord(
            prev.words, 
            lastLaneRef.current, 
            selectedLevel.sequence[prev.currentStepIndex],
            prev.currentStepIndex,
            selectedLevel.baseSpeed
          );
        } else {
          newWord = createDistractorWord(
            prev.words, 
            lastLaneRef.current, 
            prev.currentStepIndex,
            selectedLevel.baseSpeed
          );
        }

        if (newWord) {
          lastLaneRef.current = newWord.lane;
          return { ...prev, words: [...prev.words, newWord] };
        }
        return prev;
      });
    }, selectedLevel.spawnInterval);

    return () => {
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
    };
  }, [gameState.status, gameState.currentStepIndex, selectedLevel]);

  // 낙하 엔진
  const animate = useCallback((_time: number) => {
    setGameState(prev => {
      if (prev.status !== "playing") return prev;

      const screenHeight = window.innerHeight;
      let targetMissed = false;
      
      const updatedWords = prev.words
        .map(word => ({
          ...word,
          y: word.status === "falling" ? word.y + word.speed : word.y
        }))
        .filter(word => {
          if (word.y > screenHeight - 100) {
            if (word.role === "target" && word.stepIndex === prev.currentStepIndex && word.status === "falling") {
              targetMissed = true;
            }
            return false;
          }
          return true;
        });

      if (targetMissed) {
        soundEngine.playFailSound();
        const newLives = prev.lives - 1;
        
        if (newLives <= 0) {
          setTimeout(() => handleGameOver(), 0);
          return {
            ...prev,
            words: updatedWords,
            lives: 0,
            missedCount: prev.missedCount + 1,
            combo: 0,
            message: "목표를 놓쳤습니다!",
            lastJudgement: "miss"
          };
        }
        
        return {
          ...prev,
          words: updatedWords,
          lives: newLives,
          missedCount: prev.missedCount + 1,
          combo: 0,
          message: "목표를 놓쳤습니다! 목숨 -1",
          lastJudgement: "miss"
        };
      }

      return { ...prev, words: updatedWords };
    });
    requestRef.current = requestAnimationFrame(animate);
  }, [handleGameOver]);

  useEffect(() => {
    if (gameState.status === "playing") {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState.status, animate]);

  // --- 핵심 음성 판정 엔진 (Instructed Stability Fix) ---
  const handleVoiceCommand = useCallback((rawTranscript: string, eventAt: number) => {
    if (gameState.status !== "playing") return;
    if (!isListening) return;
    if (!rawTranscript) return;

    const now = Date.now();
    const spoken = normalizeKoreanText(rawTranscript);
    const target = currentTargetWord;

    // 1. 기본 유효성 검사
    if (!spoken || spoken.length < 2) return;
    if (!target) return;
    if (successLockRef.current) return;

    // 2. 신선도 및 중복 처리 체크
    if (now - eventAt > 1000) {
      return;
    }
    if (eventAt <= lastProcessedTimeRef.current) {
      return;
    }

    // 3. 스텝 변경 쿨다운 (500ms)
    if (now - stepChangedAtRef.current < 500) {
      console.log("[IGNORED]", { reason: "step_changed_cooldown", spoken });
      return;
    }

    // 4. 중복 처리 방지 (동일 스텝, 동일 단어, 1200ms)
    const lastProcessed = processedStepRef.current;
    if (
      lastProcessed &&
      lastProcessed.stepIndex === gameState.currentStepIndex &&
      lastProcessed.spoken === spoken &&
      now - lastProcessed.time < 1200
    ) {
      console.log("[IGNORED]", { reason: "duplicate_voice", spoken, step: gameState.currentStepIndex });
      return;
    }

    // 처리 이력 갱신
    processedStepRef.current = {
      stepIndex: gameState.currentStepIndex,
      spoken,
      time: now
    };

    console.log("[VOICE_EVENT]", {
      rawTranscript,
      spoken,
      currentStepIndex: gameState.currentStepIndex,
      currentTargetWord: target,
      gameStatus: gameState.status,
      isListening,
      lastVoiceEventAt: eventAt,
      now
    });

    // 5. 성공 판정
    if (isLooseVoiceMatch(rawTranscript, target)) {
      console.log("[SUCCESS]", { spoken, target, step: gameState.currentStepIndex });
      
      successLockRef.current = true;
      const nextIndex = gameState.currentStepIndex + 1;

      if (nextIndex >= selectedLevel.sequence.length) {
        setTimeout(() => handleClear(), 500);
      }

      setGameState(prev => {
        const newCombo = prev.combo + 1;
        const newMaxCombo = Math.max(prev.maxCombo, newCombo);
        const newScore = prev.score + COMBO_SCORE_BASE + (newCombo * 10);

        soundEngine.playSuccessSound();
        if (newCombo >= 3 && newCombo % 5 === 0) soundEngine.playComboSound(newCombo);

        return {
          ...prev,
          words: [], // 화면 단어 정리
          score: newScore,
          combo: newCombo,
          maxCombo: newMaxCombo,
          brokenCount: prev.brokenCount + 1,
          currentStepIndex: nextIndex,
          message: "격파 성공!",
          lastJudgement: "success",
          lastTranscript: rawTranscript
        };
      });

      // 성공 후 초기화 및 락 해제
      lastProcessedTimeRef.current = eventAt;
      setTimeout(() => {
        clearTranscript();
        successLockRef.current = false;
      }, 600);
      
      return;
    }


    // 6. 실패 판정 (다른 단어 명확히 매칭 시)
    const otherWordsOnScreen = gameState.words.filter(w => w.text !== target && w.status === "falling");
    const matchedWrongWord = otherWordsOnScreen.find(w => isLooseVoiceMatch(rawTranscript, w.text));

    if (matchedWrongWord) {
      console.log("[FAIL]", { spoken, target, reason: "wrong_order" });
      soundEngine.playFailSound();
      setGameState(prev => {
        const newLives = prev.lives - 1;
        if (newLives <= 0) {
          setTimeout(() => handleGameOver(), 0);
          return { ...prev, lives: 0, combo: 0, mistakes: prev.mistakes + 1, message: "순서가 달라요!", lastJudgement: "fail", lastTranscript: rawTranscript };
        }
        return {
          ...prev,
          lives: newLives,
          combo: 0,
          mistakes: prev.mistakes + 1,
          message: "순서가 달라요!",
          lastJudgement: "fail",
          lastTranscript: rawTranscript
        };
      });
      clearTranscript();
    } else {
      setGameState(prev => ({ ...prev, lastJudgement: "retry", lastTranscript: rawTranscript }));
    }
  }, [gameState.status, gameState.currentStepIndex, gameState.words, isListening, currentTargetWord, clearTranscript, handleGameOver]);

  // 음성 이벤트 감시 (useEffect를 신중하게 사용)
  useEffect(() => {
    if (transcript && lastResultAt > 0) {
      handleVoiceCommand(transcript, lastResultAt);
    }
  }, [transcript, lastResultAt, handleVoiceCommand]);

  // 음성 인식 자동 재시작 (게임 중인 경우에만)
  useEffect(() => {
    let restartTimer: number | null = null;
    
    if (gameState.status === "playing" && !isListening) {
      // 잦은 재시작 방지를 위해 약간의 지연 추가
      restartTimer = window.setTimeout(() => {
        if (gameState.status === "playing" && !isListening) {
          start();
        }
      }, 300);
    }
    
    return () => {
      if (restartTimer) clearTimeout(restartTimer);
    };
  }, [gameState.status, isListening, start]);

  return (
    <div className="relative w-full h-screen bg-gray-950 overflow-hidden font-sans select-none text-white">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1e293b,transparent)] pointer-events-none" />
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: "radial-gradient(#334155 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      {/* Level Selection Overlay */}
      {showLevelSelect && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-xl z-30 animate-in fade-in duration-500">
          <h2 className="text-5xl font-black mb-12 tracking-tighter">SELECT LEVEL</h2>
          <div className="flex gap-8">
            {ALL_LEVELS.map(level => (
              <button
                key={level.id}
                onClick={() => handleSelectLevel(level)}
                className="group relative w-64 h-80 bg-gray-900 border-2 border-gray-800 hover:border-cyan-500 rounded-3xl p-8 flex flex-col items-center justify-between transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              >
                <div className="absolute top-4 right-4 bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Level {level.level}
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-gray-800 rounded-2xl mb-6 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    <span className="text-4xl font-black text-gray-700 group-hover:text-cyan-400">{level.level}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">{level.name}</h3>
                  <span className="text-xs text-gray-500 mt-2 uppercase tracking-widest">{level.difficulty} Mode</span>
                </div>
                <div className="w-full h-12 bg-gray-800 group-hover:bg-cyan-500 rounded-xl flex items-center justify-center font-black transition-all">
                  TRAIN
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* HUD */}
      {!showLevelSelect && (
        <GameHUD 
          score={gameState.score} 
          combo={gameState.combo} 
          timeLeft={gameState.timeLeft} 
          brokenCount={gameState.brokenCount}
          lives={gameState.lives}
          currentAction={currentTargetWord}
          currentStep={gameState.currentStepIndex + 1}
          totalSteps={selectedLevel.sequence.length}
        />
      )}

      {/* Game Area */}
      {!showLevelSelect && (
        <div className="relative w-full h-full">
          {gameState.words.map(word => (
            <FallingWordComponent key={word.id} word={word} />
          ))}
          
          {/* Judgement Message */}
          {gameState.status === "playing" && gameState.message && (
            <div className="absolute top-32 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
               <div className={`px-6 py-2 rounded-full font-black text-lg animate-in zoom-in slide-in-from-top-4 duration-300 shadow-lg
                ${gameState.lastJudgement === "success" ? "bg-green-500/90 text-white" : 
                  gameState.lastJudgement === "fail" || gameState.lastJudgement === "miss" ? "bg-red-500/90 text-white" : 
                  "bg-cyan-500/90 text-white"}`}
              >
                {gameState.message}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ready Screen */}
      {!showLevelSelect && gameState.status === "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-20">
          <h1 className="text-7xl font-black text-white mb-6 tracking-tighter text-center">
            {selectedLevel.name} <span className="text-cyan-400 block mt-2 text-5xl">순서 격파 수련</span>
          </h1>
          <div className="bg-gray-800/80 p-8 rounded-3xl mb-12 border border-gray-700 max-w-md text-center shadow-2xl">
            <p className="text-gray-300 mb-6 text-lg">품새 순서대로 정확히 외치세요!</p>
            <div className="flex justify-around mb-2">
              <div className="flex flex-col items-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">Time</span>
                <span className="text-xl font-black">{selectedLevel.timeLimit}s</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">Lives</span>
                <span className="text-xl font-black text-red-400">3 HEARTS</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => {
                stop();
                setShowLevelSelect(true);
              }}
              className="px-8 py-5 bg-gray-800 hover:bg-gray-700 text-white font-black text-xl rounded-3xl transition-all active:scale-95 border border-gray-700"
            >
              LEVEL SELECT
            </button>
            <button
              onClick={startGame}
              className="px-12 py-5 bg-cyan-500 hover:bg-cyan-400 text-white font-black text-xl rounded-3xl transition-all active:scale-95 shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              START TRAINING
            </button>
          </div>
        </div>
      )}

      {/* Result Screens */}
      {!showLevelSelect && (gameState.status === "cleared" || gameState.status === "gameover") && (
        <ResultScreen 
          score={gameState.score}
          brokenCount={gameState.brokenCount}
          missedCount={gameState.missedCount}
          maxCombo={gameState.maxCombo}
          mistakes={gameState.mistakes}
          lives={gameState.lives}
          isPerfect={gameState.status === "cleared" && gameState.mistakes === 0 && gameState.missedCount === 0 && gameState.lives === 3}
          status={gameState.status}
          currentStepIndex={gameState.currentStepIndex}
          totalSteps={selectedLevel.sequence.length}
          onRestart={startGame}
          onSelectLevel={() => setShowLevelSelect(true)}
        />
      )}

      {/* Debug Info */}
      {!showLevelSelect && gameState.status === "playing" && (
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm p-3 rounded-xl border border-gray-800 text-[10px] text-gray-400 font-mono z-10 pointer-events-none">
          <div className="flex gap-4">
            <div><span className="text-gray-600">INPUT:</span> <span className="text-white">{gameState.lastTranscript || "-"}</span></div>
            <div><span className="text-gray-600">TARGET:</span> <span className="text-cyan-400">{currentTargetWord}</span></div>
            <div><span className="text-gray-600">JUDGE:</span> <span className={gameState.lastJudgement === "success" ? "text-green-500" : gameState.lastJudgement === "fail" ? "text-red-500" : "text-gray-400"}>{gameState.lastJudgement?.toUpperCase() || "-"}</span></div>
          </div>
        </div>
      )}

      {/* Voice Transcript Panel */}
      {!showLevelSelect && (
        <VoicePanel 
          transcript={transcript} 
          isListening={isListening} 
          error={error} 
        />
      )}
    </div>
  );
}

export default App;
