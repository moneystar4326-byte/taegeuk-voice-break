import React from "react";

interface VoicePanelProps {
  transcript: string;
  isListening: boolean;
  error: string | null;
}

const VoicePanel: React.FC<VoicePanelProps> = ({ transcript, isListening, error }) => {
  return (
    <div className="absolute bottom-0 left-0 w-full p-3 bg-black/80 backdrop-blur-md border-t border-gray-800 text-white flex flex-col items-center gap-1 z-20 md:p-4 md:gap-2">
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${isListening ? "bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" : "bg-red-500"}`} />
        <span className="text-sm font-medium text-gray-300">
          {error ? <span className="text-red-400">{error}</span> : (isListening ? "Listening..." : "Mic Offline")}
        </span>
      </div>
      
      <div className="h-12 flex items-center justify-center w-full max-w-2xl text-center">
        {transcript ? (
          <p className="text-lg font-bold text-yellow-300 italic">
            "{transcript}"
          </p>
        ) : (
          <p className="text-gray-500 italic text-sm">Waiting for voice input...</p>
        )}
      </div>
    </div>
  );
};

export default VoicePanel;
