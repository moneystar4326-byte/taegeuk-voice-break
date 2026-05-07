import { VOICE_ALIASES, KEYWORD_RULES } from "../data/poomsaeWords";
import type { FallingWord } from "./gameTypes";

/**
 * 한국어 텍스트 정규화: 공백, 특수문자 제거 및 조사/어미 일부 보정
 */
export const normalizeKoreanText = (text: string): string => {
  if (!text) return "";
  // 1. 공백 및 특수문자 제거
  let normalized = text.replace(/\s+/g, "").replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣]/g, "");
  
  // 2. 음성 인식 시 자주 붙는 조사 및 어미 제거 (선택적)
  // 단, 원본 품새 단어의 일부를 훼손하지 않도록 주의
  const particles = ["은", "는", "이", "가", "을", "를", "요", "다"];
  particles.forEach(p => {
    // 문장 끝에 붙는 경우만 제거 시도
    if (normalized.endsWith(p) && normalized.length > 2) {
      normalized = normalized.slice(0, -1);
    }
  });
  
  return normalized;
};

/**
 * 편집 거리(Levenshtein Distance)를 이용한 유사도 측정
 */
export const getSimilarity = (a: string, b: string): number => {
  if (a.length === 0) return b.length === 0 ? 1 : 0;
  if (b.length === 0) return 0;

  const matrix = Array.from({ length: a.length + 1 }, () =>
    Array.from({ length: b.length + 1 }, () => 0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,      // deletion
        matrix[i][j - 1] + 1,      // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );
    }
  }

  const distance = matrix[a.length][b.length];
  const maxLength = Math.max(a.length, b.length);
  return 1 - distance / maxLength;
};

/**
 * 1단계: 완전 정규화 매칭 (spoken이 target을 포함하는지)
 */
const matchesExactly = (spokenNorm: string, targetNorm: string): boolean => {
  return spokenNorm.includes(targetNorm);
};

/**
 * 2단계: 별칭 사전 매칭
 */
const matchesByAlias = (spokenNorm: string, target: string): boolean => {
  const aliases = VOICE_ALIASES[target] || [];
  return aliases.some(alias => {
    const aliasNorm = normalizeKoreanText(alias);
    return spokenNorm.includes(aliasNorm);
  });
};

/**
 * 3단계: 핵심 키워드 매칭
 * KEYWORD_RULES[target] = [["키워드1", "키워드2"], ["키워드3"]]
 * 각 배열 중 하나라도 전체가 spoken에 포함되면 true (AND 조합)
 */
const matchesByKeywords = (spokenNorm: string, target: string): boolean => {
  const ruleGroups = KEYWORD_RULES[target] || [];
  if (ruleGroups.length === 0) return false;

  return ruleGroups.some(group => {
    // 모든 키워드가 spokenNorm에 포함되어야 함
    return group.every(keyword => {
      const keywordNorm = normalizeKoreanText(keyword);
      return spokenNorm.includes(keywordNorm);
    });
  });
};

/**
 * 관대한 게임형 매칭 판단 함수
 */
export const isLooseVoiceMatch = (spoken: string, target: string): boolean => {
  const spokenNorm = normalizeKoreanText(spoken);
  const targetNorm = normalizeKoreanText(target);
  
  if (!spokenNorm || !targetNorm) return false;

  // --- 태극 2장 전용 엄격 판정 예외 규칙 ---
  
  // 1. 얼굴지르기 vs 몸통지르기 상호 배제
  if (target.includes("얼굴지르기") && spokenNorm.includes("몸통")) return false;
  if (target.includes("몸통지르기") && spokenNorm.includes("얼굴")) return false;

  // 2. 기합 단독 발성 방지 (18번 앞차고 몸통지르기 기합 전용)
  if (target === "앞차고 몸통지르기 기합") {
    const genericShouts = ["얍", "야", "합", "기합", "핫", "앗", "얏", "이얍"];
    // 인식된 단어가 오직 기합뿐이면 탈락
    if (genericShouts.some(shout => spokenNorm === shout)) return false;
  }

  // 1. 완전 정규화 매칭
  if (matchesExactly(spokenNorm, targetNorm)) return true;

  // 2. 역방향 매칭 (target이 긴 경우 spoken이 target의 상당 부분을 포함하는지)
  if (targetNorm.length > 4 && targetNorm.includes(spokenNorm) && spokenNorm.length >= 2) return true;

  // 3. 별칭 사전 매칭
  if (matchesByAlias(spokenNorm, target)) return true;

  // 4. 핵심 키워드 매칭
  if (matchesByKeywords(spokenNorm, target)) return true;

  // 5. 유사도 매칭 (0.65 이상 + 최소 키워드 체크)
  const similarity = getSimilarity(spokenNorm, targetNorm);
  if (similarity >= 0.65) {
    // 최소한 한 글자 이상은 포함되어야 함 (너무 엉뚱한 매칭 방지)
    const hasOverlap = targetNorm.split("").some(char => spokenNorm.includes(char));
    if (hasOverlap) return true;
  }

  return false;
};

/**
 * 음성 인식 결과와 현재 화면의 단어들을 매칭하여 제거할 ID 목록 반환
 */
export const findMatchedWordIds = (
  transcript: string,
  words: FallingWord[]
): string[] => {
  if (!transcript) return [];

  const matchedIds: string[] = [];
  const activeWords = words.filter(w => w.status === "falling");

  activeWords.forEach(word => {
    if (isLooseVoiceMatch(transcript, word.text)) {
      matchedIds.push(word.id);
    }
  });

  return matchedIds;
};

/**
 * (선택 사항) 중복 매칭 시 가장 아래에 있는 단어 하나만 선택하는 함수
 */
export const filterBestMatch = (
  matchedIds: string[],
  words: FallingWord[]
): string[] => {
  if (matchedIds.length <= 1) return matchedIds;

  // 텍스트별로 그룹화하여 가장 아래에 있는 단어만 남김
  const textMap = new Map<string, FallingWord>();
  
  matchedIds.forEach(id => {
    const word = words.find(w => w.id === id);
    if (word) {
      const existing = textMap.get(word.text);
      if (!existing || word.y > existing.y) {
        textMap.set(word.text, word);
      }
    }
  });

  return Array.from(textMap.values()).map(w => w.id);
};
