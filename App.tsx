
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { LAYOUT_MAPS, INITIAL_TEXT } from './constants';
import { GameState, TypingStats, LayoutName, UserProgress, Lesson } from './types';
import { audioService } from './services/audioService';
import { progressManager } from './services/progressManager';
import { auth } from './services/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { CURRICULUM } from './data/curriculum';

// Components
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { TypingArea } from './components/TypingArea';
import { Stats } from './components/Stats';
import { MappingReference } from './components/MappingReference';
import { NavBar } from './components/NavBar';
import { LessonPath } from './components/LessonPath';
import { Dashboard } from './components/Dashboard';
import { Badges } from './components/Badges';
import { TypingGame } from './components/TypingGame';
import { RealWorldPractice } from './components/RealWorldPractice';
import { CertificateGenerator } from './components/CertificateGenerator';

import { RefreshCw, Volume2, VolumeX, Grid, Pause, Clock, Trophy, Zap, Map, Star, Play, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

// Composition Rules for Bijay
const BIJAY_COMPOSITION_RULES: Record<string, { prefix: string, suffix: string }> = {
    'ো': { prefix: 'ে', suffix: 'া' },
    'ৌ': { prefix: 'ে', suffix: 'ঔ' },
    'আ': { prefix: '্', suffix: 'া' },
    'ই': { prefix: '্', suffix: 'ি' },
    'ঈ': { prefix: '্', suffix: 'ী' },
    'উ': { prefix: '্', suffix: 'ু' },
    'ঊ': { prefix: '্', suffix: 'ূ' },
    'ঋ': { prefix: '্', suffix: 'ৃ' },
    'এ': { prefix: '্', suffix: 'ে' },
    'ঐ': { prefix: '্', suffix: 'ৈ' },
};

// Reverse composition map for non-blocking mode
const REVERSE_COMPOSITION: Record<string, Record<string, string>> = {};
Object.entries(BIJAY_COMPOSITION_RULES).forEach(([composite, parts]) => {
    if (!REVERSE_COMPOSITION[parts.prefix]) REVERSE_COMPOSITION[parts.prefix] = {};
    REVERSE_COMPOSITION[parts.prefix][parts.suffix] = composite;
});

type ViewState = 'dashboard' | 'lessons' | 'badges' | 'practice' | 'game' | 'realworld' | 'certificate';

const App: React.FC = () => {
  // --- THEME ---
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // --- NAVIGATION & PROGRESS ---
  const [currentView, setCurrentView] = useState<ViewState>('lessons');
  const [userProgress, setUserProgress] = useState<UserProgress>(progressManager.load());
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [resultData, setResultData] = useState<any>(null);
  
  // Helper to determine initial active section based on progress
  const getInitialActiveSection = (progress: UserProgress) => {
      let target = CURRICULUM[0].id;
      for (const section of CURRICULUM) {
          const hasUnlocked = section.lessons.some(l => progress.unlockedLessons.includes(l.id));
          if (hasUnlocked) {
              target = section.id;
              const allComplete = section.lessons.every(l => progress.completedLessons[l.id]);
              if (!allComplete) break; 
          }
      }
      return target;
  };

  // Lifted state for lesson path navigation persistence
  const [activeSectionId, setActiveSectionId] = useState<string>(() => getInitialActiveSection(progressManager.load()));

  // --- AUTH STATE ---
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // --- GAME STATE ---
  const [activeGameSectionId, setActiveGameSectionId] = useState<string | null>(null);
  const [gameWords, setGameWords] = useState<string[]>([]);
  const [gameSectionTitle, setGameSectionTitle] = useState('');

  // --- TYPING ENGINE STATE ---
  const [targetText, setTargetText] = useState("");
  const [userInput, setUserInput] = useState('');
  const [pendingChar, setPendingChar] = useState<string | null>(null); 
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [activeKeyCode, setActiveKeyCode] = useState<string | null>(null);
  const [isShiftPressed, setIsShiftPressed] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [currentLayout, setCurrentLayout] = useState<LayoutName>('bijay');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showReference, setShowReference] = useState(false);
  const [isError, setIsError] = useState(false);

  // --- MASTERY MODE STATE ---
  const [masteryTimer, setMasteryTimer] = useState(0); // in seconds
  const [isPaused, setIsPaused] = useState(false);

  const currentStreakRef = useRef(0);
  const errorTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Track accumulated time from previous sessions (for resume functionality)
  const accumulatedTimeRef = useRef(0);

  const [stats, setStats] = useState<TypingStats>({
    wpm: 0, accuracy: 100, correctChars: 0, incorrectChars: 0, startTime: null, totalChars: 0, longestStreak: 0,
  });

  // Computed
  const isMasteryMode = useMemo(() => activeLesson?.id.includes('mastery') || false, [activeLesson]);

  // Auth Listener & Cloud Sync
  useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
          // Strict verification check for data saving capability
          if (user && user.emailVerified) {
              setCurrentUser(user);
              // User logged in, sync/merge data
              const syncedProgress = await progressManager.syncWithCloud(user.uid);
              setUserProgress(syncedProgress);
          } else {
              // User logged out or unverified, don't allow saving
              setCurrentUser(null);
              // Load default empty state or local cache (read-only mode essentially)
              setUserProgress(progressManager.load());
          }
      });
      return () => unsubscribe();
  }, []);

  // Theme Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    audioService.toggle(soundEnabled);
  }, [soundEnabled]);

  // Mastery Timer Effect
  useEffect(() => {
    let interval: any;
    if (isMasteryMode && gameState === GameState.PLAYING && !isPaused) {
        interval = setInterval(() => {
            setMasteryTimer(t => t + 1);
        }, 1000);
    }
    return () => clearInterval(interval);
  }, [isMasteryMode, gameState, isPaused]);

  // Key Listeners
  useEffect(() => {
    if (currentView === 'game' || currentView === 'realworld' || currentView === 'certificate') return; 

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      setActiveKeyCode(e.code);
      if (e.key === 'Shift') setIsShiftPressed(true);
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      setActiveKeyCode(null);
      if (e.key === 'Shift') setIsShiftPressed(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [currentView]);

  const layoutMap = useMemo(() => LAYOUT_MAPS[currentLayout], [currentLayout]);

  const nextCharToType = useMemo(() => {
      if (userInput.length >= targetText.length) return '';
      const targetChar = targetText[userInput.length];
      if (pendingChar && currentLayout === 'bijay') {
          const rule = BIJAY_COMPOSITION_RULES[targetChar];
          if (rule && rule.prefix === pendingChar) return rule.suffix;
      }
      if (currentLayout === 'bijay') {
          const rule = BIJAY_COMPOSITION_RULES[targetChar];
          if (rule) return rule.prefix;
      }
      return targetChar;
  }, [userInput.length, targetText, pendingChar, currentLayout]);

  // --- ACTIONS ---

  const resetPractice = () => {
      // NOTE: We don't clear session here if user isn't logged in, as session saving is disabled for guests
      if (activeLesson && currentUser) {
          // Only clear if we actually had permission to save
          // But clearSession uses localStorage key, which we only write to if logged in (in previous implementation we wrote always)
          // Since we changed logic to only write if logged in, this is fine.
      }
      setUserInput('');
      setPendingChar(null);
      setGameState(GameState.IDLE);
      setIsError(false);
      setMasteryTimer(0);
      setIsPaused(false);
      accumulatedTimeRef.current = 0;
      currentStreakRef.current = 0;
      setStats({
        wpm: 0, accuracy: 100, correctChars: 0, incorrectChars: 0, startTime: null, totalChars: 0, longestStreak: 0,
      });
      setShowResultModal(false);
  };

  const startLesson = (lessonId: string) => {
      let foundLesson: Lesson | null = null;
      for (const sec of CURRICULUM) {
          const l = sec.lessons.find(x => x.id === lessonId);
          if (l) { foundLesson = l; break; }
      }
      if (foundLesson) {
          setActiveLesson(foundLesson);
          
          const section = CURRICULUM.find(s => s.lessons.some(l => l.id === lessonId));
          if (section) setActiveSectionId(section.id);

          setTargetText(foundLesson.content);
          setCurrentView('practice');
          
          resetPractice(); // Start fresh by default for simplicity in this version
      }
  };

  const handleStartGame = (sectionId: string) => {
      const section = CURRICULUM.find(s => s.id === sectionId);
      if (!section) return;

      const allText = section.lessons.map(l => l.content).join(' ');
      const words = Array.from(new Set(
          allText
            .replace(/[।,?!;:"']/g, '')
            .split(/\s+/)
            .filter(w => w.length > 1)
      ));

      if (words.length === 0) {
          alert("Not enough words in this section to play!");
          return;
      }

      setGameWords(words);
      setActiveGameSectionId(sectionId);
      setGameSectionTitle(section.title);
      setCurrentView('game');
  };

  const handleManualUnlock = (lessonId: string) => {
      const updated = progressManager.manualUnlock(lessonId);
      setUserProgress(updated);
      
      // Save ONLY if logged in
      if (currentUser) {
          progressManager.saveToCloud(currentUser.uid, updated);
      }
      
      startLesson(lessonId);
  };

  const togglePause = () => {
      setIsPaused(!isPaused);
  };

  const handleNextLesson = () => {
      if (resultData?.nextLessonId) {
          startLesson(resultData.nextLessonId);
      } else {
          setCurrentView('lessons');
      }
  };

  const handleTypingFinished = (finalCorrect?: number, finalTotal?: number) => {
      setGameState(GameState.FINISHED);
      if (activeLesson) {
          let durationMin: number;
          
          if (isMasteryMode) {
              durationMin = Math.max(masteryTimer, 1) / 60;
          } else {
              const currentSessionTime = stats.startTime ? Date.now() - stats.startTime : 0;
              const totalDurationMs = accumulatedTimeRef.current + currentSessionTime;
              durationMin = (totalDurationMs / 60000) || 0.1;
          }
          
          const durationSeconds = Math.round(durationMin * 60);

          let correctCount = finalCorrect !== undefined ? finalCorrect : stats.correctChars;
          const totalChars = finalTotal !== undefined ? finalTotal : stats.totalChars;

          if (isMasteryMode) {
              correctCount = 0;
              for(let i=0; i < Math.min(userInput.length, targetText.length); i++) {
                  if (userInput[i] === targetText[i]) correctCount++;
              }
          }

          const finalWpm = (correctCount / 5) / durationMin;
          const finalAcc = totalChars > 0 ? (correctCount / totalChars) * 100 : 100;
          
          const stars = progressManager.calculateStars(finalWpm, finalAcc, activeLesson.minWpm, activeLesson.minAccuracy);
          
          // Calculate new state but do NOT save inside manager
          const { newBadges, unlockedNext, nextLessonId, updatedProgress } = progressManager.completeLesson(activeLesson.id, {
              stars,
              wpm: finalWpm,
              accuracy: finalAcc,
              timestamp: Date.now()
          }, durationSeconds);

          setUserProgress(updatedProgress);
          
          // SAVE DATA ONLY IF LOGGED IN
          if (currentUser) {
              progressManager.saveToCloud(currentUser.uid, updatedProgress);
          } else {
              // Optional: You could show a "Sign up to save progress" modal here
          }

          setResultData({
              stars,
              wpm: Math.round(finalWpm),
              accuracy: Math.round(finalAcc),
              badges: newBadges,
              unlocked: unlockedNext,
              nextLessonId
          });
          setShowResultModal(true);
      }
  };

  const handleInputChange = (newValue: string) => {
    // ... (Typing logic remains same as previous, just updating in-memory state)
    // Same logic as before, omitted for brevity as it doesn't affect data persistence logic directly
    // Logic for validation, mastery mode checks, etc.
    
    // === MASTERY MODE (NON-BLOCKING) ===
    if (isMasteryMode) {
        if (isPaused) return; 

        const currentLen = userInput.length;
        if (newValue.length < currentLen) {
            setUserInput(prev => prev.slice(0, -1));
            return;
        }
        const newRawChar = newValue.slice(currentLen);
        if (!newRawChar) return;

        const transformChar = (char: string): string => {
            if (char === '\n') return '\n';
            const lower = char.toLowerCase();
            const entry = layoutMap[lower];
            if (entry) {
                if (char !== lower && char === char.toUpperCase()) return entry.shiftChar;
                if (char === lower) return entry.char;
            }
            // Simple reverse lookup for English fallback
            for (const key in layoutMap) {
                const m = layoutMap[key];
                if (m.char === char || m.shiftChar === char) return char; 
            }
            if (entry) return entry.char;
            return char; 
        };

        const typedChar = transformChar(newRawChar.slice(-1));

        if (gameState === GameState.IDLE) {
            setGameState(GameState.PLAYING);
            setStats(prev => ({ ...prev, startTime: Date.now() }));
        }

        const lastChar = userInput.slice(-1);
        let nextInput = userInput + typedChar;

        if (REVERSE_COMPOSITION[lastChar] && REVERSE_COMPOSITION[lastChar][typedChar]) {
            const composite = REVERSE_COMPOSITION[lastChar][typedChar];
            nextInput = userInput.slice(0, -1) + composite;
        }

        setUserInput(nextInput);

        setStats(prev => ({
            ...prev,
            totalChars: nextInput.length,
            correctChars: nextInput.split('').filter((c, i) => c === targetText[i]).length
        }));

        if (nextInput.length >= targetText.length) {
            audioService.playSuccess();
            handleTypingFinished();
        }
        return; 
    }

    // === STANDARD MODE ===
    const rawValue = newValue;
    const currentTotalLength = userInput.length + (pendingChar ? 1 : 0);
    
    if (rawValue.length < currentTotalLength) {
        if (pendingChar) setPendingChar(null);
        else setUserInput(userInput.slice(0, -1));
        setIsError(false);
        return;
    }

    const newCharRaw = rawValue.slice(currentTotalLength);
    if (!newCharRaw) return; 
    
    const lastRawChar = newCharRaw.slice(-1);
    
    const transformChar = (char: string): string => {
        if (char === '\n') return '\n';
        const lower = char.toLowerCase();
        const entry = layoutMap[lower];
        if (entry) {
            if (char !== lower && char === char.toUpperCase()) return entry.shiftChar;
            if (char === lower) return entry.char;
        }
        return char; 
    };

    let typedChar = transformChar(lastRawChar);
    const targetChar = targetText[userInput.length];

    // Fallback for direct input (e.g. mobile)
    if (typedChar !== targetChar && lastRawChar === targetChar) typedChar = targetChar;

    let isValid = false;
    let isComplete = false;
    let nextPending: string | null = null;

    if (pendingChar && currentLayout === 'bijay') {
        const rule = BIJAY_COMPOSITION_RULES[targetChar];
        if (rule && rule.prefix === pendingChar && typedChar === rule.suffix) {
            isValid = true;
            isComplete = true;
        }
    } else {
        if (typedChar === targetChar) {
            isValid = true;
            isComplete = true;
        } else if (currentLayout === 'bijay' && BIJAY_COMPOSITION_RULES[targetChar]) {
            const rule = BIJAY_COMPOSITION_RULES[targetChar];
            if (typedChar === rule.prefix) {
                isValid = true;
                isComplete = false;
                nextPending = typedChar;
            }
        }
    }

    if (isValid) {
        currentStreakRef.current += 1;
        setIsError(false);
        if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);

        if (isComplete) {
            setPendingChar(null);
            const nextInput = userInput + targetChar;
            setUserInput(nextInput);
            
            const newCorrectChars = stats.correctChars + 1;
            const newTotalChars = stats.totalChars + 1;

            if (nextInput.length >= targetText.length) {
                audioService.playSuccess();
                handleTypingFinished(newCorrectChars, newTotalChars);
            } else {
                if (targetChar === ' ' || targetChar === '\n') audioService.playWordComplete();
                updateStats(nextInput, currentStreakRef.current, true);
            }
        } else {
            setPendingChar(nextPending);
        }

        if (gameState === GameState.IDLE) {
            setGameState(GameState.PLAYING);
            setStats(prev => ({ ...prev, startTime: Date.now() }));
        }

    } else {
        currentStreakRef.current = 0;
        updateStats(userInput, 0, false);
        setIsError(true);
        if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
        errorTimeoutRef.current = setTimeout(() => setIsError(false), 400);
    }
  };

  const updateStats = (currentInput: string, currentStreak: number, isCorrectHit: boolean) => {
      const now = Date.now();
      const start = stats.startTime || now;
      const currentSessionDuration = now - start;
      const totalDurationMs = accumulatedTimeRef.current + currentSessionDuration;
      const durationMinutes = totalDurationMs / 60000;

      setStats(prev => ({
          ...prev,
          wpm: durationMinutes > 0 ? (prev.correctChars / 5) / durationMinutes : 0,
          correctChars: isCorrectHit ? prev.correctChars + 1 : prev.correctChars,
          incorrectChars: isCorrectHit ? prev.incorrectChars : prev.incorrectChars + 1,
          totalChars: prev.totalChars + 1, 
          longestStreak: Math.max(prev.longestStreak, currentStreak),
          accuracy: (prev.totalChars + 1) > 0 
            ? ((isCorrectHit ? prev.correctChars + 1 : prev.correctChars) / (prev.totalChars + 1)) * 100 
            : 100
      }));
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-screen bg-transparent text-slate-900 dark:text-slate-100 overflow-hidden font-sans transition-colors duration-500">
        
        {/* Navigation */}
        {currentView !== 'practice' && currentView !== 'game' && currentView !== 'realworld' && currentView !== 'certificate' && (
            <NavBar 
                currentView={currentView as any} 
                onNavigate={(v) => setCurrentView(v as ViewState)} 
                isDarkMode={isDarkMode}
                toggleTheme={() => setIsDarkMode(!isDarkMode)}
            />
        )}

        {/* Views */}
        <div className={clsx(
            "flex-grow flex flex-col relative w-full",
            (currentView === 'practice' || currentView === 'game' || currentView === 'realworld' || currentView === 'certificate') ? "overflow-hidden h-full" : "overflow-y-auto custom-scrollbar"
        )}>
            
            {currentView === 'dashboard' && <Dashboard progress={userProgress} onNavigate={(v) => setCurrentView(v)} />}
            
            {currentView === 'lessons' && (
                <LessonPath 
                    progress={userProgress} 
                    onSelectLesson={startLesson}
                    onUnlockLesson={handleManualUnlock}
                    onStartGame={handleStartGame}
                    activeSectionId={activeSectionId}
                    onSectionChange={setActiveSectionId}
                    onOpenCertificate={() => setCurrentView('certificate')}
                />
            )}
            
            {currentView === 'badges' && <Badges progress={userProgress} />}
            
            {currentView === 'certificate' && (
                <CertificateGenerator 
                    progress={userProgress}
                    onBack={() => setCurrentView('lessons')}
                />
            )}
            
            {currentView === 'realworld' && <RealWorldPractice onExit={() => setCurrentView('lessons')} />}

            {currentView === 'game' && activeGameSectionId && (
                <TypingGame 
                    sectionId={activeGameSectionId}
                    sectionTitle={gameSectionTitle}
                    words={gameWords}
                    layoutMap={layoutMap}
                    onClose={() => setCurrentView('lessons')}
                />
            )}

            {currentView === 'practice' && (
                <div className="flex flex-col h-full max-w-6xl mx-auto relative w-full">
                    {/* Header */}
                    <div className={clsx(
                        "flex-none p-2 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-center z-20 mx-4 mt-2 sm:mt-4 rounded-2xl border transition-all duration-300",
                        "bg-white/80 border-slate-200 shadow-sm backdrop-blur-md",
                        "dark:bg-slate-900/60 dark:border-white/10 dark:shadow-[0_0_20px_rgba(30,41,59,0.5)]"
                    )}>
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <button onClick={() => setCurrentView('lessons')} className="p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-transparent text-slate-600 dark:text-slate-200 transition-colors shadow-sm active:translate-y-0.5">
                                <ArrowLeft size={18} />
                            </button>
                            <div className="flex flex-col min-w-0">
                                <h2 className="font-bold text-base sm:text-xl leading-none flex items-center gap-2 text-slate-800 dark:text-white truncate">
                                    <span className="truncate">{activeLesson?.title}</span>
                                    {isMasteryMode && <span className="bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[10px] px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-500/30 font-bold tracking-wider shrink-0">MASTERY</span>}
                                </h2>
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mt-1 truncate">
                                    Goal: <span className="text-slate-700 dark:text-white font-bold">{activeLesson?.minWpm} WPM</span> • <span className="text-slate-700 dark:text-white font-bold">{activeLesson?.minAccuracy}% Acc</span>
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                            {isMasteryMode && (
                                <div className="flex items-center gap-2 mr-2 border-r border-slate-200 dark:border-white/10 pr-2">
                                     <div className={clsx(
                                         "flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono font-bold text-sm border transition-colors",
                                         isPaused 
                                            ? "bg-amber-100 text-amber-700 border-amber-200" 
                                            : "bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
                                     )}>
                                         <Clock size={14} />
                                         {formatTime(masteryTimer)}
                                     </div>
                                     <button 
                                         onClick={togglePause}
                                         className={clsx(
                                             "p-1.5 rounded-lg transition-colors border",
                                             isPaused 
                                                ? "bg-blue-100 text-blue-700 border-blue-200" 
                                                : "bg-white dark:bg-transparent text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                                         )}
                                     >
                                         {isPaused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
                                     </button>
                                </div>
                            )}

                            <button onClick={resetPractice} className="p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full text-slate-500 dark:text-slate-300 transition-colors" title="Restart">
                                <RefreshCw size={18} />
                            </button>
                            <button onClick={() => setSoundEnabled(!soundEnabled)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full text-slate-500 dark:text-slate-300 transition-colors" title={soundEnabled ? "Mute" : "Unmute"}>
                                {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                            </button>
                            <button onClick={() => setShowReference(true)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full text-slate-500 dark:text-slate-300 transition-colors" title="Keyboard Layout">
                                <Grid size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="flex-none px-4 py-1 sm:py-2 relative z-10">
                        <Stats 
                            stats={stats} 
                            variant="grid" 
                            totalTargetChars={targetText.length} 
                            gameState={gameState} 
                            customDuration={Math.floor(accumulatedTimeRef.current / 1000)}
                        />
                    </div>

                    {/* Typing Area */}
                    <div className="flex-grow flex flex-col min-h-0 px-4 pb-1 sm:pb-2 relative z-10">
                         {isPaused && isMasteryMode ? (
                             <div className="absolute inset-4 z-30 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md rounded-[2rem] flex flex-col items-center justify-center border-4 border-dashed border-slate-300 dark:border-white/20">
                                 <Pause size={64} className="text-slate-400 dark:text-slate-200 mb-4" />
                                 <h3 className="text-2xl font-bold text-slate-700 dark:text-white">Paused</h3>
                                 <button onClick={togglePause} className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-lg hover:bg-blue-700 transition-transform hover:scale-105 active:scale-95">Resume Practice</button>
                             </div>
                         ) : null}

                         <TypingArea 
                            targetText={targetText}
                            userInput={userInput}
                            pendingChar={pendingChar}
                            onInputChange={handleInputChange}
                            isFocused={isFocused && !isPaused}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            isError={isError}
                            hideFutureText={false} 
                            disabled={isPaused}
                         />
                    </div>

                    {/* Virtual Keyboard */}
                    <div className="flex-none pb-2 sm:pb-6 px-4 z-20">
                        <VirtualKeyboard 
                            activeKeyCode={activeKeyCode} 
                            isShiftPressed={isShiftPressed} 
                            nextCharToType={nextCharToType}
                            layoutMap={layoutMap}
                        />
                    </div>
                </div>
            )}
        </div>

        {/* Modals */}
        <MappingReference 
            isOpen={showReference} 
            onClose={() => setShowReference(false)} 
            layoutMap={layoutMap}
            layoutName={currentLayout}
        />

        {showResultModal && resultData && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-300">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.3)] w-full max-w-md p-8 relative overflow-hidden border-t border-white/50 dark:border-slate-700 transform perspective-1000 rotate-x-6">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500"></div>
                    
                    <div className="text-center mb-6">
                        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                            {resultData.stars === 3 ? <Trophy size={40} className="text-emerald-600 dark:text-emerald-400 drop-shadow-md" /> : <Star size={40} className="text-emerald-600 dark:text-emerald-400" />}
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">Lesson Complete!</h2>
                        <div className="flex justify-center gap-1 my-2">
                             {[...Array(3)].map((_, i) => (
                                 <Star 
                                    key={i} 
                                    size={24} 
                                    className={clsx(
                                        "transition-all duration-500", 
                                        i < resultData.stars ? "fill-amber-400 text-amber-500 scale-110 drop-shadow" : "text-slate-200 dark:text-slate-700"
                                    )} 
                                    style={{ animationDelay: `${i * 100}ms` }}
                                 />
                             ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Speed</div>
                            <div className="text-3xl font-black text-slate-800 dark:text-white">{resultData.wpm} <span className="text-xs font-medium text-slate-400">WPM</span></div>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Accuracy</div>
                            <div className="text-3xl font-black text-slate-800 dark:text-white">{resultData.accuracy}%</div>
                        </div>
                    </div>

                    {resultData.unlocked && (
                         <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl flex items-center gap-3 text-blue-700 dark:text-blue-300 font-bold text-sm border border-blue-100 dark:border-blue-900/30">
                             <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg"><Zap size={16} /></div>
                             New Lesson Unlocked!
                         </div>
                    )}

                    <div className="flex gap-3">
                        <button 
                            onClick={() => {
                                setShowResultModal(false);
                                setCurrentView('lessons');
                            }} 
                            className="flex-none p-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border-b-4 border-slate-200 dark:border-slate-950 active:border-b-0 active:translate-y-1"
                            title="Back to Map"
                        >
                            <Map size={20} />
                        </button>

                        <button onClick={resetPractice} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border-b-4 border-slate-200 dark:border-slate-950 active:border-b-0 active:translate-y-1">
                            Retry
                        </button>
                        <button onClick={handleNextLesson} className="flex-[2] py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1">
                            {resultData.nextLessonId ? "Next Lesson" : "Finish"}
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default App;
