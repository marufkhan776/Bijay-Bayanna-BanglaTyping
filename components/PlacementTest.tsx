
import React, { useState, useEffect } from 'react';
import { TypingArea } from './TypingArea';
import { PLACEMENT_TEXT } from '../data/curriculum';
import { GameState } from '../types';
import { progressManager } from '../services/progressManager';
import { audioService } from '../services/audioService';
import { LAYOUT_MAPS } from '../constants';
import { Clock, Pause, Play, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

interface PlacementTestProps {
    onComplete: (unlockedCount: number) => void;
    onCancel: () => void;
}

export const PlacementTest: React.FC<PlacementTestProps> = ({ onComplete, onCancel }) => {
    const [input, setInput] = useState('');
    const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Timer Effect
    useEffect(() => {
        let interval: any;
        if (gameState === GameState.PLAYING && !isPaused) {
            interval = setInterval(() => {
                setElapsedSeconds((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [gameState, isPaused]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const togglePause = () => {
        if (gameState === GameState.IDLE) return;
        setIsPaused(!isPaused);
    };

    // Helper: Map English keys to Bijay Layout
    const mapKeyToBangla = (char: string): string => {
        const layout = LAYOUT_MAPS['bijay'];
        const lower = char.toLowerCase();
        const entry = layout[lower];

        if (entry) {
            // Check shift case
            if (char !== lower && char === char.toUpperCase()) return entry.shiftChar; // Shift + Key
            if (char === lower) return entry.char; // Normal Key
        }
        
        // Reverse symbol lookup (Shift chars on number row etc)
        for (const key in layout) {
             const m = layout[key];
             const qwertyShiftMap: {[key:string]: string} = {
                 '1':'!', '2':'@', '3':'#', '4':'$', '5':'%', '6':'^', '7':'&', '8':'*', '9':'(', '0':')',
                 '-':'_', '=':'+', '[':'{', ']':'}', '\\':'|', ';':':', "'":'"', ',':'<', '.':'>', '/':'?'
             };
             if (qwertyShiftMap[key] === char) return m.shiftChar;
        }

        return entry ? entry.char : char;
    };

    const handleChange = (rawVal: string) => {
        // Prevent typing if paused
        if (isPaused) return;

        // Start Timer on first input
        if (gameState === GameState.IDLE) {
            setGameState(GameState.PLAYING);
        }

        const currentLen = input.length;
        const newLen = rawVal.length;

        // Handle Backspace (rawVal is shorter than current input)
        if (newLen < currentLen) {
            setInput(rawVal);
            return;
        }

        // Handle New Character
        // TypingArea sends 'PreviousInput' + 'NewRawChar'
        // We need to map only the 'NewRawChar'
        const rawChar = rawVal.slice(currentLen);
        if (!rawChar) return;

        // Apply Bijay Mapping
        // Note: In Placement Test, we allow ANY character to be appended (Non-blocking)
        // We map it to Bangla so the user sees the correct script, but if it's wrong, it stays wrong.
        let mapped = "";
        for (let i = 0; i < rawChar.length; i++) {
             mapped += mapKeyToBangla(rawChar[i]);
        }
        
        const nextInput = input + mapped;
        setInput(nextInput);

        // Check Completion
        if (nextInput.length >= PLACEMENT_TEXT.length) {
            audioService.playSuccess();
            finishTest(nextInput);
        }
    };

    const finishTest = (finalInput: string) => {
        // Calculate WPM based on ACTUAL elapsed time
        // Min duration safeguard (avoid div by zero)
        const durationMin = Math.max(elapsedSeconds, 1) / 60; 
        
        let correct = 0;
        // Strict index comparison
        for(let i=0; i < finalInput.length; i++) {
            if (i < PLACEMENT_TEXT.length && finalInput[i] === PLACEMENT_TEXT[i]) {
                correct++;
            }
        }
        
        const wpm = (correct / 5) / durationMin;
        
        // Save results
        const result = progressManager.handlePlacementResult(wpm);
        onComplete(result.unlockedCount);
    };

    const handleRestart = () => {
        setInput('');
        setGameState(GameState.IDLE);
        setElapsedSeconds(0);
        setIsPaused(false);
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur flex flex-col items-center justify-center p-4">
             <div className="w-full max-w-4xl bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col h-[85vh]">
                 
                 {/* Header Bar */}
                 <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900">
                     <div>
                         <h2 className="text-xl font-bold text-slate-800 dark:text-white">Skill Assessment</h2>
                         <p className="text-slate-500 text-xs">Type the text accurately. Errors will not block you.</p>
                     </div>
                     
                     <div className="flex items-center gap-4">
                         {/* Timer Display */}
                         <div className={clsx(
                             "flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-bold text-lg border transition-colors",
                             isPaused 
                                ? "bg-amber-100 text-amber-600 border-amber-200" 
                                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                         )}>
                             <Clock size={20} />
                             {formatTime(elapsedSeconds)}
                         </div>

                         {/* Controls */}
                         <button 
                             onClick={togglePause}
                             disabled={gameState === GameState.IDLE}
                             className={clsx(
                                 "p-2 rounded-full transition-colors",
                                 gameState === GameState.IDLE 
                                    ? "text-slate-300 cursor-not-allowed" 
                                    : "hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                             )}
                             title={isPaused ? "Resume" : "Pause"}
                         >
                             {isPaused ? <Play size={24} fill="currentColor" /> : <Pause size={24} fill="currentColor" />}
                         </button>

                         <button 
                            onClick={handleRestart}
                            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 transition-colors"
                            title="Restart Test"
                         >
                             <RotateCcw size={24} />
                         </button>
                         
                         <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 mx-2"></div>
                         
                         <button onClick={onCancel} className="text-sm font-bold text-slate-500 hover:text-red-500 transition-colors">
                             Exit
                         </button>
                     </div>
                 </div>
                 
                 {/* Typing Content */}
                 <div className="flex-grow relative bg-slate-100 dark:bg-slate-950/50">
                     <div className="absolute inset-0 p-6">
                        <TypingArea 
                            targetText={PLACEMENT_TEXT}
                            userInput={input}
                            pendingChar={null}
                            onInputChange={handleChange}
                            isFocused={!isPaused}
                            onFocus={()=>{}}
                            onBlur={()=>{}}
                            isError={false} // Always false (Non-blocking mode)
                            mode="standard"
                            disabled={isPaused}
                        />
                     </div>

                     {/* Paused Overlay */}
                     {isPaused && (
                         <div className="absolute inset-0 z-30 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-200">
                             <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-2xl text-center border border-slate-700">
                                 <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                     <Pause size={32} fill="currentColor" />
                                 </div>
                                 <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Test Paused</h3>
                                 <p className="text-slate-500 mb-6">Timer is stopped. Take a breath.</p>
                                 <button 
                                     onClick={togglePause}
                                     className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto"
                                 >
                                     <Play size={20} fill="currentColor" /> Resume
                                 </button>
                             </div>
                         </div>
                     )}
                 </div>
             </div>
        </div>
    );
};
