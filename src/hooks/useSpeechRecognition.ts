import { useState, useEffect, useCallback, useRef } from "react";

interface SpeechRecognitionOptions {
  lang?: string;
  continuous?: boolean;
  interimResults?: boolean;
}

export const useSpeechRecognition = (options: SpeechRecognitionOptions = {}) => {
  const { lang = "ko-KR", continuous = true, interimResults = true } = options;
  const [transcript, setTranscript] = useState("");
  const [lastResultAt, setLastResultAt] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const isStartingRef = useRef(false);

  useEffect(() => {
    // 1. 브라우저 환경 및 HTTPS 체크
    if (typeof window === "undefined") return;

    const isLocalhost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    if (window.location.protocol !== "https:" && !isLocalhost) {
      setError("음성 인식은 HTTPS 환경에서만 작동합니다.");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setError("브라우저가 음성 인식을 지원하지 않습니다. Chrome 또는 Edge를 사용해 주세요.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang;
      recognition.continuous = continuous;
      recognition.interimResults = interimResults;

      recognition.onstart = () => {
        setIsListening(true);
        isStartingRef.current = false;
        setError(null);
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech Recognition Error:", event.error);
        isStartingRef.current = false;
        
        if (event.error === "not-allowed") {
          setError("마이크 권한이 거부되었습니다.");
        } else if (event.error === "network") {
          setError("네트워크 오류가 발생했습니다. 연결을 확인하세요.");
        } else if (event.error === "no-speech") {
          // 'no-speech'는 단순 침묵이므로 에러로 처리하지 않고 리스닝 상태만 업데이트
          console.log("No speech detected, waiting...");
        } else if (event.error === "aborted") {
          console.log("Speech recognition aborted.");
        } else {
          setError(`음성 인식 오류: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        isStartingRef.current = false;
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = "";
        // 최신 결과만 추출 (연속 발화 대응)
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          } else {
            // 중간 결과도 포함하여 반응성 향상
            currentTranscript += event.results[i][0].transcript;
          }
        }
        
        const trimmed = currentTranscript.trim();
        if (trimmed) {
          setTranscript(trimmed);
          setLastResultAt(Date.now());
        }
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.error("Failed to initialize Speech Recognition:", e);
      setError("음성 인식 초기화 실패");
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignore stop errors on unmount
        }
      }
    };
  }, [lang, continuous, interimResults]);

  const start = useCallback(() => {
    if (recognitionRef.current && !isListening && !isStartingRef.current) {
      try {
        isStartingRef.current = true;
        recognitionRef.current.start();
      } catch (err) {
        console.error("Failed to start speech recognition:", err);
        isStartingRef.current = false;
        // Don't set error here to allow automatic retry logic in App.tsx
      }
    }
  }, [isListening]);

  const stop = useCallback(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.error("Failed to stop speech recognition:", err);
      }
    }
  }, [isListening]);

  const clearTranscript = useCallback(() => {
    setTranscript("");
    setLastResultAt(0);
  }, []);

  return {
    transcript,
    lastResultAt,
    isListening,
    error,
    start,
    stop,
    setTranscript,
    clearTranscript
  };
};

