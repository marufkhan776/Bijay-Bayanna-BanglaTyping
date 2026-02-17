
import { useState, useEffect, useCallback, useMemo } from 'react';
import { LAYOUT_MAPS, BIJAY_COMPOSITION_RULES } from '../constants';
import { audioService } from '../services/audioService';
import { KeyMapping } from '../types';
import { progressManager } from '../services/progressManager';

interface UseRealWorldTypingProps {
  targetText: string;
  articleId: string;
}

export const useRealWorldTyping = ({ targetText, articleId }: UseRealWorldTypingProps) => {
  // Persistence Loading via progressManager
  const loadProgress = () => {
    const data = progressManager.getRealWorldProgress(articleId);
    return data ? data.input : "";
  };

  const [userInput, setUserInput] = useState<string>(loadProgress);
  const [pendingChar, setPendingChar] = useState<string | null>(null);
  
  // Stats
  const [startTime, setStartTime] = useState<number | null>(null);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0); // Total key presses including backspaces
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isError, setIsError] = useState(false); // Track error state for UI feedback

  // Layout Map (Bijay)
  const layoutMap = useMemo(() => LAYOUT_MAPS['bijay'], []);

  // Save Progress on Change via progressManager (DEBOUNCED)
  useEffect(() => {
    localStorage.setItem(`rw_progress_${articleId}`, userInput.length.toString());

    // Debounce the heavier DB/JSON save operation to avoid spamming Firestore
    const timeoutId = setTimeout(() => {
        progressManager.updateRealWorldProgress(articleId, userInput, userInput.length);
    }, 1500); 

    return () => clearTimeout(timeoutId);
  }, [userInput, articleId]);

  // Reset if article changes
  useEffect(() => {
    const saved = loadProgress();
    setUserInput(saved);
    setPendingChar(null);
    setStartTime(null);
    setTotalKeystrokes(0);
    setWpm(0);
    setAccuracy(100);
    setIsError(false);
  }, [articleId]);

  // WPM & Accuracy Calculator
  useEffect(() => {
    if (!startTime || userInput.length === 0) return;
    
    const interval = setInterval(() => {
      const now = Date.now();
      const elapsedMin = (now - startTime) / 60000;
      const duration = Math.max(elapsedMin, 0.01); // Prevent div by zero

      // Calculate Correct Chars
      let correctChars = 0;
      for (let i = 0; i < userInput.length; i++) {
          if (i < targetText.length && userInput[i] === targetText[i]) {
              correctChars++;
          }
      }

      // Net WPM: (Correct Chars / 5) / Minutes
      const currentWpm = Math.round((correctChars / 5) / duration);
      
      // Accuracy
      const currentAcc = totalKeystrokes > 0 
        ? Math.round((correctChars / totalKeystrokes) * 100) 
        : 100;

      setWpm(currentWpm);
      setAccuracy(currentAcc);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, userInput, targetText, totalKeystrokes]);

  const mapKeyToBangla = (code: string, key: string, shift: boolean): string => {
      if (key === 'Enter') return '\n';
      if (code === 'Space' || key === ' ') return ' ';
      
      const entry = (Object.values(layoutMap) as KeyMapping[]).find((m) => m.code === code);
      if (entry) {
          return shift ? entry.shiftChar : entry.char;
      }
      return '';
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (['Shift', 'CapsLock', 'Tab'].includes(e.key)) return;

      // Handle Backspace
      if (e.key === 'Backspace') {
          e.preventDefault();
          if (pendingChar) {
              setPendingChar(null);
              setIsError(false);
              audioService.playClick();
          } else if (userInput.length > 0) {
              setUserInput(prev => prev.slice(0, -1));
              setIsError(false);
              audioService.playClick();
          }
          return;
      }

      e.preventDefault();

      // Stop if end of text reached
      if (userInput.length >= targetText.length) return;

      // Start timer on first keypress
      if (!startTime) setStartTime(Date.now());
      setTotalKeystrokes(prev => prev + 1);

      let typedChar = mapKeyToBangla(e.code, e.key, e.shiftKey);
      const targetChar = targetText[userInput.length];

      // Mixed Language / Fallback Logic
      if (typedChar !== targetChar) {
          if (e.key === targetChar) {
              typedChar = targetChar;
          }
          else if (/^[A-Za-z]$/.test(targetChar) && e.code.startsWith('Key')) {
               const charFromCode = e.code.slice(3).toLowerCase();
               const finalChar = e.shiftKey ? charFromCode.toUpperCase() : charFromCode;
               if (finalChar === targetChar) typedChar = targetChar;
          }
          else if (/^[0-9]$/.test(targetChar) && e.code.startsWith('Digit')) {
               const digitFromCode = e.code.slice(5);
               if (digitFromCode === targetChar) typedChar = targetChar;
          }
      }

      if (!typedChar && e.key.length === 1) {
          typedChar = e.key; 
      }

      if (typedChar) {
          // --- COMPOSITION CHECK (For Vowels & Complex Kars) ---
          const rule = BIJAY_COMPOSITION_RULES[targetChar];

          if (rule) {
              if (pendingChar) {
                  // We already have prefix, checking suffix
                  if (pendingChar === rule.prefix && typedChar === rule.suffix) {
                      // Matched Composition!
                      setUserInput(prev => prev + targetChar);
                      setPendingChar(null);
                      setIsError(false);
                      if (targetChar === ' ' || targetChar === '\n') audioService.playWordComplete();
                      else audioService.playClick();
                  } else {
                      // Wrong Suffix
                      audioService.playIncorrect();
                      setIsError(true);
                      setTimeout(() => setIsError(false), 400);
                  }
              } else {
                  // Checking for Prefix
                  if (typedChar === rule.prefix) {
                      // Matched Prefix
                      setPendingChar(typedChar);
                      setIsError(false);
                      audioService.playClick();
                  } else {
                      // Wrong Prefix
                      audioService.playIncorrect();
                      setIsError(true);
                      setTimeout(() => setIsError(false), 400);
                  }
              }
              return;
          }

          // --- STANDARD CHECK (No Composition) ---
          if (typedChar === targetChar) {
              setUserInput(prev => prev + typedChar);
              setPendingChar(null);
              setIsError(false);

              if (targetChar === ' ' || targetChar === '\n') {
                  audioService.playWordComplete();
              } else {
                  audioService.playClick();
              }
          } else {
              audioService.playIncorrect();
              setIsError(true);
              setTimeout(() => setIsError(false), 400);
          }
      }
  }, [userInput, targetText, startTime, layoutMap, pendingChar]);

  // Attach Global Listener
  useEffect(() => {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const progressPercent = Math.min(100, Math.round((userInput.length / targetText.length) * 100));

  return {
    cursorIndex: userInput.length,
    userInput, 
    pendingChar, 
    isError, 
    wpm,
    accuracy,
    progressPercent
  };
};
