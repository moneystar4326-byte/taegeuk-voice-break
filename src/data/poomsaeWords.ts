import type { PoomsaeLevel, PoomsaeStep } from "../engine/gameTypes";

/**
 * 태극 1장 데이터
 */
export const TAEGEUK_1_STEPS: PoomsaeStep[] = [
  { step: 0, label: "기본 준비자세", aliases: ["준비", "기본준비", "준비자세", "기본자세"] },
  { step: 1, label: "아래막기", aliases: ["아래 막기", "아래막", "아래마기", "밑에막기"] },
  { step: 2, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기", "몸통질러", "몸통지르"] },
  { step: 3, label: "아래막기", aliases: ["아래 막기", "아래막", "아래마기"] },
  { step: 4, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기", "몸통질러"] },
  { step: 5, label: "아래막고 몸통지르기", aliases: ["아래막고지르기", "아래막고", "지르기"] },
  { step: 6, label: "몸통막기", aliases: ["몸통 막기", "몸통마기", "몸통막"] },
  { step: 7, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기"] },
  { step: 8, label: "몸통막기", aliases: ["몸통 막기", "몸통마기"] },
  { step: 9, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기"] },
  { step: 10, label: "아래막고 몸통지르기", aliases: ["아래막고지르기", "아래막고"] },
  { step: 11, label: "얼굴막기", aliases: ["얼굴 막기", "얼굴마기", "얼굴막", "위에막기"] },
  { step: 12, label: "앞차고 몸통지르기", aliases: ["앞차기 몸통지르기", "앞차고몸통", "몸통지르기"] },
  { step: 13, label: "얼굴막기", aliases: ["얼굴 막기", "얼굴마기"] },
  { step: 14, label: "앞차고 몸통지르기", aliases: ["앞차기 몸통지르기", "앞차고몸통"] },
  { step: 15, label: "아래막기", aliases: ["아래 막기", "아래막"] },
  { step: 16, label: "몸통지르기 기합", aliases: ["몸통지르기기합", "지르기얍", "지르기야", "얍", "기합"] },
  { step: 17, label: "기본 준비자세", aliases: ["준비", "바로"] }
];

/**
 * 태극 2장 데이터
 */
export const TAEGEUK_2_STEPS: PoomsaeStep[] = [
  { step: 0, label: "기본 준비자세", aliases: ["준비", "기본준비", "준비자세"] },
  { step: 1, label: "아래막기", aliases: ["아래 막기", "아래막", "아래마기"] },
  { step: 2, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기", "몸통질러"] },
  { step: 3, label: "아래막기", aliases: ["아래 막기", "아래막"] },
  { step: 4, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기"] },
  { step: 5, label: "몸통막기", aliases: ["몸통 막기", "몸통마기"] },
  { step: 6, label: "몸통막기", aliases: ["몸통 막기", "몸통마기"] },
  { step: 7, label: "아래막기", aliases: ["아래 막기", "아래막"] },
  { step: 8, label: "앞차고 얼굴지르기", aliases: ["앞차기 얼굴지르기", "앞차고얼굴", "얼굴지르기"] },
  { step: 9, label: "아래막기", aliases: ["아래 막기", "아래막"] },
  { step: 10, label: "앞차고 얼굴지르기", aliases: ["앞차기 얼굴지르기", "앞차고얼굴"] },
  { step: 11, label: "얼굴막기", aliases: ["얼굴 막기", "얼굴마기"] },
  { step: 12, label: "얼굴막기", aliases: ["얼굴 막기", "얼굴마기"] },
  { step: 13, label: "몸통막기", aliases: ["몸통 막기", "몸통마기"] },
  { step: 14, label: "몸통막기", aliases: ["몸통 막기", "몸통마기"] },
  { step: 15, label: "아래막기", aliases: ["아래 막기", "아래막"] },
  { step: 16, label: "앞차고 몸통지르기", aliases: ["앞차기 몸통지르기", "앞차고몸통"] },
  { step: 17, label: "앞차고 몸통지르기", aliases: ["앞차기 몸통지르기", "앞차고몸통"] },
  { step: 18, label: "앞차고 몸통지르기 기합", aliases: ["앞차고몸통기합", "몸통지르기얍", "얍", "기합"] },
  { step: 19, label: "기본 준비자세", aliases: ["준비", "바로"] }
];

/**
 * 태극 3장 데이터
 */
export const TAEGEUK_3_STEPS: PoomsaeStep[] = [
  { step: 0, label: "기본 준비자세", aliases: ["준비", "기본준비", "준비자세", "기본자세"] },
  { step: 1, label: "아래막기", aliases: ["아래 막기", "아래마기", "아래막어", "아래막아"] },
  { step: 2, label: "앞차고 몸통지르기 두번", aliases: ["앞차고 몸통 지르기 두번", "앞차기 몸통지르기 두번", "앞차고 지르기 두번"] },
  { step: 3, label: "아래막기", aliases: ["아래 막기", "아래마기"] },
  { step: 4, label: "앞차고 몸통지르기 두번", aliases: ["앞차기 몸통지르기 두번", "앞차고 지르기 두번"] },
  { step: 5, label: "손날 목치기", aliases: ["손날 목 치기", "손날 안치기", "손날 안 치기", "손날 안으로 치기"] },
  { step: 6, label: "손날 목치기", aliases: ["손날 목 치기", "손날 안치기", "손날 안 치기"] },
  { step: 7, label: "손날 바깥막기", aliases: ["손날 바깥 막기", "손날 거들어 막기", "손날 거들어 바깥막기"] },
  { step: 8, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기", "몸통질러"] },
  { step: 9, label: "손날 바깥막기", aliases: ["손날 바깥 막기", "손날 거들어 막기"] },
  { step: 10, label: "몸통지르기", aliases: ["몸통 지르기", "몸통찌르기"] },
  { step: 11, label: "몸통막기", aliases: ["몸통 막기", "몸통마기", "몸통막어"] },
  { step: 12, label: "몸통막기", aliases: ["몸통 막기", "몸통마기"] },
  { step: 13, label: "아래막기", aliases: ["아래 막기", "아래마기"] },
  { step: 14, label: "앞차고 몸통지르기 두번", aliases: ["앞차고 몸통 지르기 두번", "앞차기 몸통지르기 두번"] },
  { step: 15, label: "아래막기", aliases: ["아래 막기", "아래마기"] },
  { step: 16, label: "앞차고 몸통지르기 두번", aliases: ["앞차고 몸통 지르기 두번", "앞차기 몸통지르기 두번"] },
  { step: 17, label: "아래막고 몸통지르기", aliases: ["아래막기 몸통지르기", "아래막고 지르기"] },
  { step: 18, label: "아래막고 몸통지르기", aliases: ["아래막기 몸통지르기", "아래막고 지르기"] },
  { step: 19, label: "앞차고 아래막고 몸통지르기", aliases: ["앞차기 아래막기 몸통지르기", "앞차고 아래막고 지르기"] },
  { step: 20, label: "앞차고 아래막고 몸통지르기 기합", aliases: ["앞차고 아래막기 몸통지르기 기합", "앞차고 아래막고 지르기 얍"] },
  { step: 21, label: "기본 준비자세", aliases: ["준비", "바로", "기본준비"] }
];

export const LEVEL_1_JANG: PoomsaeLevel = {
  id: "taegeuk-1",
  level: 1,
  name: "태극 1장",
  group: "taegeuk",
  difficulty: "normal",
  timeLimit: 180,
  targetBreaks: TAEGEUK_1_STEPS.length,
  maxVisibleWords: 4,
  spawnInterval: 1800,
  baseSpeed: 1.0,
  lives: 3,
  sequence: TAEGEUK_1_STEPS.map(s => s.label),
  steps: TAEGEUK_1_STEPS
};

export const LEVEL_2_JANG: PoomsaeLevel = {
  id: "taegeuk-2",
  level: 2,
  name: "태극 2장",
  group: "taegeuk",
  difficulty: "easy",
  timeLimit: 70,
  targetBreaks: TAEGEUK_2_STEPS.length,
  maxVisibleWords: 5,
  spawnInterval: 1150,
  baseSpeed: 1.35,
  lives: 3,
  sequence: TAEGEUK_2_STEPS.map(s => s.label),
  steps: TAEGEUK_2_STEPS
};

export const LEVEL_3_JANG: PoomsaeLevel = {
  id: "taegeuk-3",
  level: 3,
  name: "태극 3장",
  group: "taegeuk",
  difficulty: "normal",
  timeLimit: 180,
  targetBreaks: TAEGEUK_3_STEPS.length,
  maxVisibleWords: 4,
  spawnInterval: 1500,
  baseSpeed: 1.1,
  lives: 3,
  sequence: TAEGEUK_3_STEPS.map(s => s.label),
  steps: TAEGEUK_3_STEPS
};

export const ALL_LEVELS: PoomsaeLevel[] = [LEVEL_1_JANG, LEVEL_2_JANG, LEVEL_3_JANG];

// 하위 호환성을 위해 유지 (필요한 경우 엔진에서 참조 가능)
export const VOICE_ALIASES: Record<string, string[]> = {
  "기본 준비자세": ["기본준비자세", "준비자세", "준비", "기본자세"],
  "아래막기": ["아래 막기", "아래막", "아래마기", "밑에막기"],
  "몸통지르기": ["몸통 지르기", "몸통찌르기", "몸통질러", "몸통지르"],
  "몸통막기": ["몸통 막기", "몸통마기", "몸통막"],
  "얼굴막기": ["얼굴 막기", "얼굴마기", "얼굴막", "위에막기"],
  "앞차고 몸통지르기": ["앞차기 몸통지르기", "앞차고몸통", "몸통지르기"],
  "아래막고 몸통지르기": ["아래막고지르기", "아래막고"],
  "몸통지르기 기합": ["몸통지르기기합", "지르기얍", "얍"],
  "앞차고 얼굴지르기": ["앞차기 얼굴지르기", "앞차고얼굴", "얼굴지르기"],
  "앞차고 몸통지르기 기합": ["앞차고몸통기합", "몸통지르기얍", "얍"],
  "앞차고 몸통지르기 두번": ["앞차기 몸통지르기 두번", "앞차고 지르기 두번"],
  "손날 목치기": ["손날 목 치기", "손날 안치기", "손날 안 치기"],
  "손날 바깥막기": ["손날 바깥 막기", "손날 거들어 막기"],
  "앞차고 아래막고 몸통지르기": ["앞차기 아래막기 몸통지르기", "앞차고 아래막고 지르기"],
  "앞차고 아래막고 몸통지르기 기합": ["앞차고 아래막기 몸통지르기 기합", "앞차고 아래막고 지르기 얍"]
};

export const KEYWORD_RULES: Record<string, string[][]> = {
  "기본 준비자세": [["준비"], ["기본", "자세"]],
  "아래막기": [["아래"]],
  "몸통지르기": [["몸통", "지"], ["몸통", "찌"]],
  "몸통막기": [["몸통", "막"], ["몸통", "마"]],
  "얼굴막기": [["얼굴", "막"], ["얼굴", "마"]],
  "앞차고 몸통지르기": [["앞차", "몸통"], ["앞", "차", "몸통"]],
  "아래막고 몸통지르기": [["아래", "막고", "지"]],
  "몸통지르기 기합": [["지르", "얍"], ["지르", "야"], ["지르", "합"], ["몸통", "얍"]],
  "앞차고 얼굴지르기": [["앞차", "얼굴"], ["앞", "차", "얼굴"], ["얼굴", "지"], ["얼굴", "찌"]],
  "앞차고 몸통지르기 기합": [["앞차", "몸통", "얍"], ["앞차", "몸통", "야"], ["앞차", "몸통", "합"], ["몸통", "지르", "얍"], ["몸통", "지르", "야"]],
  "앞차고 몸통지르기 두번": [["앞차", "지르기", "두번"]],
  "손날 목치기": [["손날", "목"], ["손날", "안"]],
  "손날 바깥막기": [["손날", "바깥"], ["손날", "막"]],
  "앞차고 아래막고 몸통지르기": [["앞차", "아래", "막고"]],
  "앞차고 아래막고 몸통지르기 기합": [["앞차", "아래", "막고", "얍"], ["앞차", "아래", "막고", "야"]]
};


