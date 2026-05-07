import React from "react";

interface GameHUDProps {
  score: number;
  combo: number;
  timeLeft: number;
  brokenCount: number;
  lives: number;
  currentAction?: string;
  currentStep?: number;
  totalSteps?: number;
}

const GameHUD: React.FC<GameHUDProps> = ({ score, combo, timeLeft, brokenCount, lives, currentAction, currentStep, totalSteps }) => {
  return (
    <div className="flex justify-between items-center w-full px-8 py-5 bg-gray-900/60 backdrop-blur-xl border-b border-gray-800 text-white z-10 shadow-2xl">
      <div className="flex gap-8 items-center">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-black mb-1">Total Score</span>
          <span className="text-3xl font-black text-white tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{score.toLocaleString()}</span>
        </div>
        <div className="w-px h-10 bg-gray-800" />
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-black mb-1">Lives</span>
          <div className="flex gap-1.5 mt-0.5">
            {[...Array(3)].map((_, i) => (
              <span key={i} className={`text-xl transition-all duration-300 ${i < lives ? "text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] scale-110" : "text-gray-800 scale-90 grayscale"}`}>
                ❤️
              </span>
            ))}
          </div>
        </div>
      </div>

      {currentAction && (
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center bg-gray-800/40 px-6 py-2 rounded-2xl border border-gray-700/50">
          <span className="text-[9px] text-cyan-400 font-black uppercase tracking-[0.3em] mb-1">Next Action ({currentStep} / {totalSteps})</span>
          <span className="text-xl font-black text-white tracking-tight">{currentAction}</span>
        </div>
      )}
      
      <div className="flex flex-col items-center">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Combo</span>
        <span className={`text-3xl font-black transition-all duration-200 ${combo > 0 ? "text-yellow-400 scale-110" : "text-gray-600"}`}>
          {combo}x
        </span>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Time</span>
        <span className={`text-2xl font-black tabular-nums ${timeLeft < 10 ? "text-red-500 animate-pulse" : "text-white"}`}>
          {timeLeft}s
        </span>
      </div>

      <div className="flex flex-col items-end">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Broken</span>
        <span className="text-2xl font-black text-green-400 tabular-nums">{brokenCount}</span>
      </div>
    </div>
  );
};

export default GameHUD;
