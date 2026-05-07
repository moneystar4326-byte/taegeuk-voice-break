import React from "react";

interface ResultScreenProps {
  score: number;
  brokenCount: number;
  missedCount: number;
  maxCombo: number;
  mistakes: number;
  lives: number;
  isPerfect: boolean;
  status: "gameover" | "cleared";
  currentStepIndex: number;
  totalSteps: number;
  onRestart: () => void;
  onSelectLevel: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ 
  score, brokenCount, missedCount, maxCombo, mistakes, lives, isPerfect, status, currentStepIndex, totalSteps, onRestart, onSelectLevel 
}) => {
  const isGameOver = status === "gameover";

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center z-50 animate-in fade-in zoom-in duration-300">
      <div className={`bg-gray-900 border-2 ${isPerfect ? "border-yellow-500" : isGameOver ? "border-red-500" : "border-cyan-500"} p-12 rounded-[40px] shadow-2xl max-w-md w-full text-center relative overflow-hidden`}>
        {/* Decorative Background */}
        <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 ${isGameOver ? "bg-red-500" : "bg-cyan-500"}`} />
        
        {isPerfect && (
          <div className="mb-6 bg-yellow-400 text-black font-black py-2 px-6 rounded-full inline-block animate-bounce shadow-[0_0_20px_rgba(250,204,21,0.8)] text-sm tracking-tighter">
            PERFECT POOMSAE!
          </div>
        )}

        <h2 className={`text-6xl font-black mb-2 tracking-tighter ${isGameOver ? "text-red-500" : "text-white"}`}>
          {isGameOver ? "GAME OVER" : isPerfect ? "LEGENDARY" : "TRAINING DONE"}
        </h2>
        
        <p className="text-gray-400 font-bold mb-8 uppercase tracking-widest text-sm">
          Progress: {currentStepIndex} / {totalSteps} 동작
        </p>
        
        <div className={`h-1 w-24 mx-auto mb-10 rounded-full ${isGameOver ? "bg-red-500" : "bg-cyan-500"}`} />
        
        <div className="space-y-4 mb-12">
          <div className="flex justify-between items-center bg-gray-800/40 p-5 rounded-2xl border border-gray-700/50">
            <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Total Score</span>
            <span className={`text-4xl font-black ${isGameOver ? "text-gray-300" : "text-cyan-400"}`}>{score.toLocaleString()}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-700/50 flex flex-col items-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-1">Max Combo</span>
              <span className="text-2xl font-black text-yellow-400">{maxCombo}x</span>
            </div>
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-700/50 flex flex-col items-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-1">Lives Left</span>
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="text-sm">{i < lives ? "❤️" : "🖤"}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-800/40 p-3 rounded-2xl border border-gray-700/50 flex flex-col items-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[8px] mb-1">Broken</span>
              <span className="text-xl font-black text-green-400">{brokenCount}</span>
            </div>
            <div className="bg-gray-800/40 p-3 rounded-2xl border border-gray-700/50 flex flex-col items-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[8px] mb-1">Mistakes</span>
              <span className="text-xl font-black text-orange-400">{mistakes}</span>
            </div>
            <div className="bg-gray-800/40 p-3 rounded-2xl border border-gray-700/50 flex flex-col items-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[8px] mb-1">Missed</span>
              <span className="text-xl font-black text-red-400">{missedCount}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-3">
          <button
            onClick={onRestart}
            className={`w-full py-5 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl text-xl
              ${isGameOver ? "bg-red-600 hover:bg-red-500 shadow-red-900/20" : "bg-cyan-500 hover:bg-cyan-400 shadow-cyan-900/20"}`}
          >
            {isGameOver ? "TRY AGAIN" : "RESTART TRAINING"}
          </button>
          
          <button
            onClick={onSelectLevel}
            className="w-full py-4 bg-gray-800 hover:bg-gray-700 text-white font-black rounded-2xl transition-all text-sm uppercase tracking-widest"
          >
            Back to Level Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
