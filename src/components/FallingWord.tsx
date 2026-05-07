import React from "react";
import type { FallingWord as FallingWordType } from "../engine/gameTypes";

interface FallingWordProps {
  word: FallingWordType;
}

const FallingWord: React.FC<FallingWordProps> = ({ word }) => {
  const isBreaking = word.status === "breaking";

  return (
    <div
      id={word.id}
      className={`absolute transition-opacity duration-100 ease-out transform -translate-x-1/2 whitespace-nowrap
        ${isBreaking ? "opacity-0 scale-125" : "opacity-100 scale-100"}`}
      style={{
        left: `${word.x}%`,
        top: `${word.y}px`,
      }}
    >
      <div className={`px-4 py-2 rounded-lg font-bold text-lg shadow-xl border-2 
        ${isBreaking 
          ? "bg-yellow-400 border-yellow-200 text-white animate-ping" 
          : "bg-gray-800/80 border-cyan-500 text-cyan-50 backdrop-blur-sm"
        }`}
      >
        {word.text}
      </div>
    </div>
  );
};

export default FallingWord;
