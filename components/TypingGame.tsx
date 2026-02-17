
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { GameState, KeyMapDictionary, KeyMapping } from '../types';
import { audioService } from '../services/audioService';
import { X, Shield, Zap, Crosshair, Skull, Rocket, RefreshCw, ArrowLeft, Trophy, Flame } from 'lucide-react';
import clsx from 'clsx';

interface TypingGameProps {
  sectionId: string;
  sectionTitle: string;
  words: string[];
  layoutMap: KeyMapDictionary;
  onClose: () => void;
}

interface GameObject {
  id: number;
  text: string;
  x: number; // Percentage 0-90
  y: number; // Percentage 0-100
  speed: number;
  typedIndex: number;
  isLocked: boolean;
  shake?: boolean;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0.0 to 1.0
  color: string;
  size: number;
}

interface Laser {
  id: number;
  targetX: number;
  targetY: number;
  color: string;
  width: number;
  side: 'left' | 'right';
}

const GAME_DURATION = 180; // 3 Minutes
const BASE_SPAWN_RATE = 1500; 

export const TypingGame: React.FC<TypingGameProps> = ({ sectionId, sectionTitle, words, layoutMap, onClose }) => {
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(100); 
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [fallingWords, setFallingWords] = useState<GameObject[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [lasers, setLasers] = useState<Laser[]>([]);
  const [highScore, setHighScore] = useState(0);
  const [lastFiredSide, setLastFiredSide] = useState<'left' | 'right'>('left');
  
  // Game State
  const [combo, setCombo] = useState(0);
  const [screenShake, setScreenShake] = useState(false);
  
  // Visual Effects State
  const [muzzleFlash, setMuzzleFlash] = useState<{left: boolean, right: boolean}>({ left: false, right: false });

  // Stats
  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [wordsDestroyed, setWordsDestroyed] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const lastSpawnRef = useRef<number>(0);
  const wordsRef = useRef<GameObject[]>([]); 
  const isShiftPressed = useRef(false);

  // Sync ref with state
  useEffect(() => {
    wordsRef.current = fallingWords;
  }, [fallingWords]);

  // Load High Score
  useEffect(() => {
    const saved = localStorage.getItem(`typing_game_highscore_${sectionId}`);
    setHighScore(saved ? parseInt(saved, 10) : 0);
  }, [sectionId]);

  // Calculated Stats
  const wpm = useMemo(() => {
    const timeElapsed = GAME_DURATION - timeLeft;
    const minutes = timeElapsed / 60;
    if (minutes <= 0) return 0;
    return Math.round((correctChars / 5) / minutes);
  }, [correctChars, timeLeft]);

  const accuracy = useMemo(() => {
      const total = correctChars + incorrectChars;
      if (total === 0) return 100;
      return Math.round((correctChars / total) * 100);
  }, [correctChars, incorrectChars]);

  // Difficulty Scaling
  const difficultyMultiplier = useMemo(() => {
      const timeProgress = (GAME_DURATION - timeLeft) / GAME_DURATION; 
      return 1 + (timeProgress * 0.5) + (score / 15000); 
  }, [timeLeft, score]);

  // Key Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'Shift') isShiftPressed.current = true;
      if (gameState === GameState.PLAYING) handleInput(e.code, e.key);
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Shift') isShiftPressed.current = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, layoutMap]);

  // End Game
  const endGame = () => {
      setGameState(GameState.FINISHED);
      if (score > highScore) {
          setHighScore(score);
          localStorage.setItem(`typing_game_highscore_${sectionId}`, score.toString());
          audioService.playSuccess();
      }
  };

  // Check Game Over
  useEffect(() => {
      if (gameState === GameState.PLAYING) {
          if (lives <= 0 || timeLeft <= 0) {
              endGame();
          }
      }
  }, [lives, timeLeft, gameState]);

  // Helper: Trigger Screen Shake
  const triggerShake = () => {
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 300);
  };

  // Game Loop
  useEffect(() => {
    if (gameState !== GameState.PLAYING) {
        cancelAnimationFrame(frameRef.current);
        return;
    }

    const loop = (timestamp: number) => {
      if (!lastSpawnRef.current) lastSpawnRef.current = timestamp;

      const currentSpawnRate = Math.max(800, BASE_SPAWN_RATE / difficultyMultiplier);
      const activeWordCount = wordsRef.current.length;

      if (timestamp - lastSpawnRef.current > currentSpawnRate && activeWordCount < 8) {
        spawnWord();
        lastSpawnRef.current = timestamp;
      }

      updatePhysics();
      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);

    const timerInterval = setInterval(() => {
        setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => {
        cancelAnimationFrame(frameRef.current);
        clearInterval(timerInterval);
    };
  }, [gameState, difficultyMultiplier]);

  const spawnWord = () => {
    if (words.length === 0) return;
    
    const randomWord = words[Math.floor(Math.random() * words.length)];
    const text = randomWord.length > 8 ? randomWord.substring(0, 8) : randomWord;

    const newObj: GameObject = {
      id: Date.now() + Math.random(),
      text: text,
      x: Math.random() * 80 + 10,
      y: -15, 
      speed: (0.04 + (Math.random() * 0.04)) * difficultyMultiplier,
      typedIndex: 0,
      isLocked: false,
      shake: false,
    };

    setFallingWords(prev => [...prev, newObj]);
  };

  const spawnParticles = (x: number, y: number, color: string, count: number = 15) => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 0.5 + 0.2;
          newParticles.push({
              id: Math.random(),
              x: x,
              y: y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 1.0,
              color: color,
              size: Math.random() * 6 + 2
          });
      }
      setParticles(prev => [...prev, ...newParticles]);
  };

  const updatePhysics = () => {
    // Update Words
    setFallingWords(prev => {
        const nextWords: GameObject[] = [];
        let hitBottom = false;

        prev.forEach(word => {
            word.y += word.speed;

            if (word.y > 85) { 
                hitBottom = true;
                // Just remove it, no particle explosion for crash (maybe sound only)
            } else {
                nextWords.push(word);
            }
        });

        if (hitBottom) {
            audioService.playIncorrect();
            setLives(l => Math.max(0, l - 10)); 
            setCombo(0); // Reset combo on damage
            triggerShake();
        }

        return nextWords;
    });

    // Update Particles
    setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        life: p.life - 0.02, // Decay rate
        vy: p.vy + 0.01 // Gravity
    })).filter(p => p.life > 0));
  };

  const fireLaser = (targetX: number, targetY: number, isKillShot: boolean) => {
      const id = Date.now();
      const side = lastFiredSide === 'left' ? 'right' : 'left';
      setLastFiredSide(side);

      // Trigger Visuals - Muzzle Flash
      setMuzzleFlash(prev => ({ ...prev, [side]: true }));
      setTimeout(() => setMuzzleFlash(prev => ({ ...prev, [side]: false })), 100);

      // Trigger Sound
      audioService.playLaser();

      let laserColor = isKillShot ? '#d946ef' : '#22d3ee'; // Magenta / Cyan
      let width = 4;

      // Combo visual upgrades
      if (combo > 10) { laserColor = '#facc15'; width = 6; } // Yellow
      if (combo > 25) { laserColor = '#fff'; width = 8; } // White

      setLasers(prev => [...prev, { id, targetX, targetY, color: laserColor, side, width }]);
      
      setTimeout(() => {
          setLasers(prev => prev.filter(l => l.id !== id));
      }, 150); 
  };

  const mapKeyToBangla = (code: string, key: string): string | null => {
      const layoutEntries = Object.values(layoutMap) as KeyMapping[];
      const mapping = layoutEntries.find(m => m.code === code);
      if (!mapping) return null;
      return isShiftPressed.current ? mapping.shiftChar : mapping.char;
  };

  const handleInput = (code: string, key: string) => {
      const typedChar = mapKeyToBangla(code, key);
      if (!typedChar) return;

      const words = wordsRef.current;
      let hitIndex = -1;
      let isNewLock = false;
      let wordCompleted = false;
      let scoreGain = 0;

      const lockedIndex = words.findIndex(w => w.isLocked);
      
      if (lockedIndex !== -1) {
          const w = words[lockedIndex];
          if (w.text[w.typedIndex] === typedChar) {
              hitIndex = lockedIndex;
              if (w.typedIndex + 1 >= w.text.length) {
                  wordCompleted = true;
                  scoreGain = w.text.length * 20 + 100;
                  // Combo bonus
                  scoreGain += (combo * 10);
              }
          } else {
              audioService.playIncorrect();
              setIncorrectChars(p => p + 1);
              setCombo(0); // Break combo
              setFallingWords(prev => prev.map((wd, idx) => 
                  idx === lockedIndex ? { ...wd, shake: true } : wd
              ));
              setTimeout(() => {
                  setFallingWords(prev => prev.map((wd, idx) => 
                      idx === lockedIndex ? { ...wd, shake: false } : wd
                  ));
              }, 200);
              return;
          }
      } else {
          // New Lock Logic: Prioritize closest to bottom
          const matches = words
              .map((w, i) => ({ ...w, idx: i }))
              .filter(w => w.text[0] === typedChar)
              .sort((a, b) => b.y - a.y); 
          
          if (matches.length > 0) {
              hitIndex = matches[0].idx;
              isNewLock = true;
              if (matches[0].text.length === 1) {
                  wordCompleted = true;
                  scoreGain = 100 + (combo * 10); 
              }
          }
      }

      if (hitIndex !== -1) {
          const target = words[hitIndex];
          fireLaser(target.x, target.y, wordCompleted); 
          
          if (wordCompleted) {
              // Destroy Logic
              audioService.playExplosion();
              setCorrectChars(prev => prev + 1);
              setScore(s => s + scoreGain);
              setWordsDestroyed(c => c + 1);
              setCombo(c => c + 1);

              // Spawn Debris
              spawnParticles(target.x, target.y, '#d946ef');

              // Remove Word
              setFallingWords(prev => prev.filter(w => w.id !== target.id));

          } else {
              // Hit Logic
              audioService.playClick();
              setCorrectChars(prev => prev + 1);
              
              setFallingWords(prev => {
                  const newWords = [...prev];
                  const targetId = words[hitIndex]?.id;
                  const actualIndex = newWords.findIndex(w => w.id === targetId);
                  
                  if (actualIndex === -1) return prev;

                  const w = { ...newWords[actualIndex] };
                  if (isNewLock) {
                      w.isLocked = true;
                      w.typedIndex = 1;
                  } else {
                      w.typedIndex++;
                  }
                  newWords[actualIndex] = w;
                  return newWords;
              });
          }
      }
  };

  const startGame = () => {
      setScore(0);
      setLives(100);
      setTimeLeft(GAME_DURATION);
      setFallingWords([]);
      setParticles([]);
      setCorrectChars(0);
      setIncorrectChars(0);
      setWordsDestroyed(0);
      setCombo(0);
      setGameState(GameState.PLAYING);
      lastSpawnRef.current = 0;
  };

  return (
    <div className={clsx(
        "fixed inset-0 z-[60] bg-[#09090b] flex flex-col items-center justify-center overflow-hidden font-sans select-none perspective-distant",
        screenShake && "animate-shake"
    )}>
      
      {/* Visual Effects Styles */}
      <style>{`
        @keyframes grid-move {
          0% { transform: translateY(0); }
          100% { transform: translateY(40px); }
        }
        @keyframes shake {
          0%, 100% { transform: translate(0, 0); }
          10%, 30%, 50%, 70%, 90% { transform: translate(-5px, -5px); }
          20%, 40%, 60%, 80% { transform: translate(5px, 5px); }
        }
        .perspective-distant {
            perspective: 800px;
        }
        .retro-grid {
            position: absolute;
            width: 200%;
            height: 200%;
            bottom: -50%;
            left: -50%;
            background-image: 
                linear-gradient(rgba(217, 70, 239, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(217, 70, 239, 0.3) 1px, transparent 1px);
            background-size: 40px 40px;
            transform: rotateX(60deg);
            animation: grid-move 1s linear infinite;
            mask-image: linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%);
        }
        .muzzle-flash {
            width: 30px;
            height: 30px;
            background: radial-gradient(circle, #fff, #22d3ee, transparent 70%);
            border-radius: 50%;
            position: absolute;
            top: -15px;
            left: 50%;
            transform: translateX(-50%) scale(0);
            transition: transform 0.05s ease-out;
            opacity: 0;
        }
        .muzzle-flash.active {
            transform: translateX(-50%) scale(1.5);
            opacity: 1;
        }
        .particle {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            box-shadow: 0 0 8px currentColor;
        }
      `}</style>

      {/* --- CYBER GRID BACKGROUND --- */}
      <div className="absolute inset-0 bg-[#09090b] overflow-hidden pointer-events-none transform-style-3d">
          {/* Top Gradient (Sky) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1e1b4b] to-[#09090b] opacity-80"></div>
          
          {/* Retro Grid Floor */}
          <div className="retro-grid"></div>
          
          {/* Horizon Glow */}
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#d946ef]/20 to-transparent"></div>
      </div>

      {/* --- GAME CANVAS --- */}
      <div ref={containerRef} className="relative w-full max-w-6xl h-full flex-grow mx-auto overflow-hidden z-10">
         
         {/* Top Info Bar */}
         <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
             <div className="flex gap-4">
                 <div className="bg-black/60 backdrop-blur-md border border-[#22d3ee]/30 px-4 py-2 rounded-br-2xl clip-path-polygon">
                     <h2 className="text-[#22d3ee] font-bold uppercase text-xs tracking-[0.2em] flex items-center gap-2 shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                         <Zap size={14} /> Sector: {sectionTitle}
                     </h2>
                 </div>
                 {/* Combo Meter */}
                 {combo > 1 && (
                     <div className="bg-black/60 backdrop-blur-md border border-[#d946ef]/30 px-4 py-2 rounded-xl flex items-center gap-2 animate-in slide-in-from-top-4">
                         <Flame size={16} className="text-[#d946ef] animate-pulse" />
                         <span className="text-[#d946ef] font-black text-xl italic">{combo}x</span>
                     </div>
                 )}
             </div>
             
             <button onClick={onClose} className="p-2 bg-red-900/20 hover:bg-red-500/20 text-red-500 border border-red-500/30 rounded-full transition-all">
                 <X size={20} />
             </button>
         </div>

         {/* Start Screen */}
         {gameState === GameState.IDLE && (
             <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm">
                 <div className="relative p-10 max-w-lg w-full text-center border-2 border-[#22d3ee]/50 bg-[#0f172a] rounded-3xl shadow-[0_0_50px_rgba(34,211,238,0.3)]">
                     <div className="relative z-10">
                         <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#d946ef] mb-2 tracking-tighter uppercase italic">Cyber Typer</h1>
                         <p className="text-slate-400 mb-8 font-mono text-sm tracking-widest">DEFEND THE GRID</p>
                         
                         <div className="grid grid-cols-2 gap-4 mb-8">
                             <div className="bg-black/40 p-4 border border-[#22d3ee]/30 rounded-xl">
                                 <div className="text-[10px] text-[#22d3ee] uppercase font-bold">High Score</div>
                                 <div className="text-2xl text-white font-mono">{highScore}</div>
                             </div>
                             <div className="bg-black/40 p-4 border border-[#22d3ee]/30 rounded-xl">
                                 <div className="text-[10px] text-[#22d3ee] uppercase font-bold">Status</div>
                                 <div className="text-xl text-emerald-400 font-mono">ONLINE</div>
                             </div>
                         </div>

                         <button 
                            onClick={startGame}
                            className="w-full py-4 bg-[#d946ef] hover:bg-[#c026d3] text-white font-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all transform hover:scale-105"
                         >
                             Initiate
                         </button>
                     </div>
                 </div>
             </div>
         )}

         {/* Game Over Screen */}
         {gameState === GameState.FINISHED && (
             <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/90 backdrop-blur-md animate-in zoom-in duration-300">
                 <div className="relative p-10 max-w-xl w-full text-center border-y-4 border-[#d946ef] bg-[#1e1b4b]">
                     <div className="mb-6">
                        {lives > 0 ? (
                            <Trophy className="w-24 h-24 text-yellow-500 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(234,179,8,0.6)]" />
                        ) : (
                            <Skull className="w-24 h-24 text-red-500 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]" />
                        )}
                        <h2 className="text-4xl font-black text-white tracking-widest uppercase mb-1">{lives > 0 ? "VICTORY" : "SYSTEM FAILURE"}</h2>
                        <p className={clsx("font-mono text-sm tracking-wider", lives > 0 ? "text-yellow-400" : "text-red-400")}>
                            {lives > 0 ? "GRID SECURED" : "CONNECTION LOST"}
                        </p>
                     </div>

                     <div className="grid grid-cols-4 gap-2 mb-8 text-center">
                         <div className="bg-black/50 p-2 border border-white/10">
                             <div className="text-[9px] text-gray-400 uppercase">Score</div>
                             <div className="text-lg text-white font-mono">{score}</div>
                         </div>
                         <div className="bg-black/50 p-2 border border-white/10">
                             <div className="text-[9px] text-gray-400 uppercase">Max Combo</div>
                             <div className="text-lg text-[#d946ef] font-mono">{combo}x</div>
                         </div>
                         <div className="bg-black/50 p-2 border border-white/10">
                             <div className="text-[9px] text-gray-400 uppercase">Acc</div>
                             <div className="text-lg text-[#22d3ee] font-mono">{accuracy}%</div>
                         </div>
                         <div className="bg-black/50 p-2 border border-white/10">
                             <div className="text-[9px] text-gray-400 uppercase">WPM</div>
                             <div className="text-lg text-emerald-400 font-mono">{wpm}</div>
                         </div>
                     </div>

                     <div className="flex gap-4 justify-center">
                         <button onClick={onClose} className="px-6 py-3 border border-white/20 text-gray-300 hover:bg-white/10 rounded uppercase font-bold text-sm flex items-center gap-2">
                             <ArrowLeft size={16} /> Exit
                         </button>
                         <button onClick={startGame} className="px-8 py-3 bg-[#22d3ee] hover:bg-[#06b6d4] text-black rounded uppercase font-bold text-sm shadow-[0_0_15px_rgba(34,211,238,0.5)] flex items-center gap-2">
                             <RefreshCw size={16} /> Restart
                         </button>
                     </div>
                 </div>
             </div>
         )}

         {/* --- LASER LAYER (SVG) --- */}
         <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
             <defs>
                 <filter id="glow">
                     <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                     <feMerge>
                         <feMergeNode in="coloredBlur"/>
                         <feMergeNode in="SourceGraphic"/>
                     </feMerge>
                 </filter>
             </defs>
             {lasers.map(laser => (
                 <line 
                    key={laser.id}
                    x1={laser.side === 'left' ? "45%" : "55%"} 
                    y1="90%" 
                    x2={`${laser.targetX}%`} 
                    y2={`${laser.targetY}%`} 
                    stroke={laser.color} 
                    strokeWidth={laser.width} 
                    strokeLinecap="round"
                    filter="url(#glow)"
                    className="opacity-80"
                 />
             ))}
         </svg>

         {/* Particle Debris System */}
         {particles.map(p => (
             <div
                key={p.id}
                className="particle"
                style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    backgroundColor: p.color,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    opacity: p.life
                }}
             />
         ))}

         {/* --- ENEMIES (WORDS) --- */}
         {fallingWords.map(word => {
             const typedPart = word.text.substring(0, word.typedIndex);
             const untypedPart = word.text.substring(word.typedIndex);
             
             let containerClass = "border-[#22d3ee] shadow-[0_0_10px_rgba(34,211,238,0.3)]";
             let textColor = "text-gray-400";
             
             if (word.isLocked) {
                 containerClass = "border-[#d946ef] shadow-[0_0_20px_rgba(217,70,239,0.6)] bg-[#d946ef]/10";
                 textColor = "text-white";
             }

             return (
                 <div
                    key={word.id}
                    className={clsx(
                        "absolute transform -translate-x-1/2 flex flex-col items-center transition-all duration-100",
                        word.shake && "translate-x-[-5px] rotate-3 transition-none"
                    )}
                    style={{ left: `${word.x}%`, top: `${word.y}%` }}
                 >
                     <div className={clsx("relative flex items-center justify-center px-4 py-2 transition-all duration-200")}>
                         
                         {/* Neon Box Container */}
                         <div className={clsx(
                             "relative z-10 bg-black/80 border-2 rounded-sm px-4 py-2 flex items-center justify-center min-w-[80px]",
                             containerClass
                         )}>
                             {/* Targeting Reticle */}
                             {word.isLocked && (
                                 <>
                                    <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#d946ef]"></div>
                                    <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#d946ef]"></div>
                                    <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#d946ef]"></div>
                                    <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#d946ef]"></div>
                                 </>
                             )}

                             {/* The Word */}
                             <span className={clsx("font-bangla font-bold text-xl sm:text-2xl leading-none whitespace-nowrap")}>
                                 <span className="text-[#22d3ee] drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">{typedPart}</span>
                                 <span className={textColor}>
                                     {word.isLocked ? <span className="text-white underline decoration-[#d946ef] decoration-2 underline-offset-4">{untypedPart[0]}</span> : untypedPart[0]}
                                     {untypedPart.slice(1)}
                                 </span>
                             </span>
                         </div>
                     </div>
                 </div>
             );
         })}

         {/* --- COCKPIT HUD (Bottom) --- */}
         <div className="absolute bottom-0 left-0 w-full h-32 pointer-events-none z-30">
             <div className="w-full h-full relative">
                 {/* Left Panel - Shields */}
                 <div className="absolute bottom-0 left-0 w-1/3 h-20 bg-slate-900/80 border-t-2 border-r-2 border-[#22d3ee]/50 rounded-tr-[2rem] flex items-center justify-center px-8 backdrop-blur-md">
                     <div className="w-full">
                         <div className="text-[10px] text-[#22d3ee] font-mono uppercase tracking-widest mb-1 flex items-center gap-2">
                             <Shield size={12} /> Integrity
                         </div>
                         <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                             <div 
                                className={clsx("h-full transition-all duration-300", lives > 50 ? "bg-[#22d3ee]" : "bg-red-500")} 
                                style={{ width: `${lives}%` }}
                             ></div>
                         </div>
                         <div className="text-right text-xs font-mono text-[#22d3ee] mt-1">{lives}%</div>
                     </div>
                 </div>

                 {/* Right Panel - Time & Score */}
                 <div className="absolute bottom-0 right-0 w-1/3 h-20 bg-slate-900/80 border-t-2 border-l-2 border-[#d946ef]/50 rounded-tl-[2rem] flex items-center justify-center px-8 backdrop-blur-md">
                     <div className="flex justify-between w-full gap-4">
                         <div className="text-center flex-1 border-r border-slate-700 pr-4">
                             <div className="text-[10px] text-[#d946ef] font-mono uppercase">Score</div>
                             <div className="text-2xl text-white font-mono font-bold leading-none">{score}</div>
                         </div>
                         <div className="text-center flex-1">
                             <div className="text-[10px] text-slate-400 font-mono uppercase">Time</div>
                             <div className={clsx("text-2xl font-mono font-bold leading-none", timeLeft < 10 ? "text-red-500 animate-pulse" : "text-white")}>
                                 {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                             </div>
                         </div>
                     </div>
                 </div>

                 {/* Center Cannons */}
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-16 flex justify-center items-end gap-12">
                     <div className={clsx("w-3 h-20 bg-gradient-to-t from-slate-800 to-[#22d3ee]/50 border-x border-t border-[#22d3ee] relative transition-transform origin-bottom", lastFiredSide === 'left' && lasers.length > 0 && "cannon-recoil")}>
                         <div className={clsx("muzzle-flash", muzzleFlash.left && "active")}></div>
                     </div>
                     <div className={clsx("w-3 h-20 bg-gradient-to-t from-slate-800 to-[#22d3ee]/50 border-x border-t border-[#22d3ee] relative transition-transform origin-bottom", lastFiredSide === 'right' && lasers.length > 0 && "cannon-recoil")}>
                         <div className={clsx("muzzle-flash", muzzleFlash.right && "active")}></div>
                     </div>
                 </div>
                 
                 {/* Crosshair Overlay */}
                 <div className="absolute bottom-32 left-1/2 -translate-x-1/2 opacity-30 text-[#22d3ee]">
                     <Crosshair size={64} strokeWidth={1} />
                 </div>
             </div>
         </div>

      </div>
    </div>
  );
};
