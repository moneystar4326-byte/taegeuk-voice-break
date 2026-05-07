export type FallingWordStatus = "falling" | "breaking";

export type FallingWord = {
  id: string;
  text: string;
  x: number;
  y: number;
  lane: number;
  speed: number;
  status: FallingWordStatus;
  role: "target" | "decoy";
  stepIndex: number;
  createdAt: number;
};

export type GameStatus = "ready" | "playing" | "gameover" | "cleared";

export type PoomsaeStep = {
  step: number;
  label: string;
  aliases: string[];
};

export type PoomsaeLevel = {
  id: string;
  level: number;
  name: string;
  group: "taegeuk" | "yudanja";
  difficulty: "easy" | "normal" | "hard" | "expert";
  timeLimit: number;
  targetBreaks: number;
  maxVisibleWords: number;
  spawnInterval: number;
  baseSpeed: number;
  lives: number;
  sequence: string[]; // For backward compatibility with legacy logic
  steps?: PoomsaeStep[]; // New structured sequence
};


export type GameState = {
  status: GameStatus;
  score: number;
  lives: number;
  combo: number;
  maxCombo: number;
  timeLeft: number;
  brokenCount: number;
  missedCount: number;
  mistakes: number;
  currentStepIndex: number;
  words: FallingWord[];
  lastTranscript: string;
  lastJudgement: "success" | "fail" | "miss" | "retry" | null;
  message: string | null;
};
