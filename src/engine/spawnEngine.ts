import { TAEGEUK_1_STEPS } from "../data/poomsaeWords";
import type { FallingWord } from "./gameTypes";

const LANES = [15, 32, 50, 68, 85];
const MIN_VERTICAL_GAP = 150;

/**
 * 진행 단계에 따른 난이도 매개변수 계산
 */
const getDifficultyParams = (index: number) => {
  if (index <= 4) {
    // 초반: 중앙 위주, 느림, 방해 적음
    return {
      allowedLanes: [1, 2, 3], // 32, 50, 68
      speedMult: 1.0,
      distractorProb: 0.2,
      maxVisible: 3
    };
  } else if (index <= 10) {
    // 중반: 전체 레인, 보통 속도
    return {
      allowedLanes: [0, 1, 2, 3, 4],
      speedMult: 1.1,
      distractorProb: 0.4,
      maxVisible: 4
    };
  } else if (index <= 15) {
    // 후반: 속도 증가, 방해 증가
    return {
      allowedLanes: [0, 1, 2, 3, 4],
      speedMult: 1.3,
      distractorProb: 0.5,
      maxVisible: 5
    };
  } else {
    // 마지막: 가장 빠름, 무작위 흩어짐
    return {
      allowedLanes: [0, 1, 2, 3, 4],
      speedMult: 1.5,
      distractorProb: 0.6,
      maxVisible: 6
    };
  }
};

export const createTargetWord = (
  existingWords: FallingWord[],
  lastLane: number,
  targetText: string,
  currentStepIndex: number,
  baseSpeed: number,
  role: "target" | "decoy" = "target"
): FallingWord | null => {
  const params = getDifficultyParams(currentStepIndex);
  
  if (existingWords.length >= params.maxVisible) return null;

  // 레인 선택
  const availableLanes = params.allowedLanes.filter(idx => idx !== lastLane);
  const laneIdx = availableLanes[Math.floor(Math.random() * availableLanes.length)];
  const selectedLanePercent = LANES[laneIdx];

  // 거리 체크
  const wordsInSameLane = existingWords.filter(w => w.lane === laneIdx);
  if (wordsInSameLane.some(w => w.y < MIN_VERTICAL_GAP)) return null;

  return {
    id: `word-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    text: targetText,
    x: selectedLanePercent,
    y: -50,
    lane: laneIdx,
    speed: (baseSpeed * params.speedMult) + Math.random() * 0.2,
    status: "falling",
    role: role,
    stepIndex: currentStepIndex,
    createdAt: Date.now()
  };
};

export const createDistractorWord = (
  existingWords: FallingWord[],
  lastLane: number,
  currentStepIndex: number,
  baseSpeed: number
): FallingWord | null => {
  const params = getDifficultyParams(currentStepIndex);
  
  if (Math.random() > params.distractorProb) return null;

  // 방해 단어 선택: 현재 레벨의 전체 시퀀스에서 무작위 선택
  const pool = TAEGEUK_1_STEPS.map(s => s.label);
  const distractorText = pool[Math.floor(Math.random() * pool.length)];
  
  return createTargetWord(existingWords, lastLane, distractorText, currentStepIndex, baseSpeed, "decoy");
};
