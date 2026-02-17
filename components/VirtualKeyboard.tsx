
import React, { useMemo, useEffect } from 'react';
import { KEYBOARD_ROWS } from '../constants';
import { KeyMapDictionary, KeyMapping } from '../types';
import clsx from 'clsx';
import { CornerDownLeft, CheckCircle, ArrowUp } from 'lucide-react';
import { audioService } from '../services/audioService';

interface VirtualKeyboardProps {
  activeKeyCode: string | null;
  isShiftPressed: boolean;
  nextCharToType: string;
  layoutMap: KeyMapDictionary;
}

const LEFT_HAND_KEYS = new Set([
  '`', '1', '2', '3', '4', '5',
  'q', 'w', 'e', 'r', 't',
  'a', 's', 'd', 'f', 'g',
  'z', 'x', 'c', 'v', 'b'
]);

const formatKeyLabel = (char: string) => {
  if (!char) return char;
  const firstCode = char.charCodeAt(0);
  const isCombiningStart = (firstCode >= 0x0981 && firstCode <= 0x0983) || 
                           (firstCode === 0x09BC) || 
                           (firstCode >= 0x09BE && firstCode <= 0x09CD) || 
                           (firstCode >= 0x09D7) || 
                           (firstCode >= 0x09E2 && firstCode <= 0x09E3);
                           
  if (isCombiningStart) {
    return ` ${char}`;
  }
  return char;
};

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ 
  activeKeyCode, 
  isShiftPressed, 
  nextCharToType,
  layoutMap
}) => {
  
  const keyToHighlight = useMemo(() => {
    if (!nextCharToType) return null;
    if (nextCharToType === '\n') return { key: 'Enter', shift: false, code: 'Enter', recommendedShift: null };

    let targetKey: string | null = null;
    let requiresShift = false;
    let code = '';

    if (nextCharToType === ' ') {
        targetKey = 'Space';
        code = 'Space';
    } else {
        for (const key in layoutMap) {
            const mapping = layoutMap[key];
            if (mapping.char === nextCharToType) {
                targetKey = key;
                code = mapping.code;
                requiresShift = false;
                break;
            }
            if (mapping.shiftChar === nextCharToType) {
                targetKey = key;
                code = mapping.code;
                requiresShift = true;
                break;
            }
        }
    }

    if (!targetKey) return null;

    let recommendedShift: 'ShiftLeft' | 'ShiftRight' | null = null;
    if (requiresShift) {
        if (LEFT_HAND_KEYS.has(targetKey)) {
            recommendedShift = 'ShiftRight';
        } else {
            recommendedShift = 'ShiftLeft';
        }
    }

    return { key: targetKey, shift: requiresShift, code, recommendedShift };
  }, [nextCharToType, layoutMap]);

  useEffect(() => {
    if (!activeKeyCode) return;

    let typedChar: string | null = null;

    if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'Backspace', 'Tab'].includes(activeKeyCode)) {
        audioService.playClick();
        return;
    }

    if (activeKeyCode === 'Space') {
        typedChar = ' ';
    } else if (activeKeyCode === 'Enter') {
        typedChar = '\n';
    } else {
        const entry = (Object.values(layoutMap) as KeyMapping[]).find((m) => m.code === activeKeyCode);
        if (entry) {
            typedChar = isShiftPressed ? entry.shiftChar : entry.char;
        }
    }

    if (typedChar) {
        if (nextCharToType) {
            if (typedChar === nextCharToType) {
                audioService.playCorrect();
            } else {
                audioService.playIncorrect();
            }
        } else {
            audioService.playClick();
        }
    } else {
        audioService.playClick();
    }

  }, [activeKeyCode, nextCharToType, isShiftPressed, layoutMap]);

  // 3D Key Rendering
  const renderKey = (keyVal: string) => {
    const mapping = layoutMap[keyVal];
    if (!mapping) return null;

    const isActive = activeKeyCode === mapping.code;
    const isTarget = keyToHighlight?.key === keyVal;
    const showShiftChar = isShiftPressed || (isTarget && keyToHighlight?.shift);

    // Height based on VH for responsiveness
    const baseClasses = "relative flex flex-col items-center justify-center m-[1px] sm:m-[2px] rounded-[0.4rem] sm:rounded-[0.6rem] transition-all duration-75 select-none w-7 sm:w-10 md:w-12 h-[3.5vh] sm:h-[4.5vh] md:h-[5.5vh]";
    
    // Default 3D Appearance
    let lookClasses = "bg-slate-100 border-b-[3px] sm:border-b-[4px] border-slate-300 shadow-sm text-slate-700 dark:bg-slate-800/80 dark:border-slate-900 dark:text-slate-100 dark:shadow-[0_2px_4px_rgba(0,0,0,0.3)] dark:border-b-[3px] sm:dark:border-b-[4px] dark:border-slate-950/50 active:border-b-0 active:translate-y-[3px] sm:active:translate-y-[4px]";
    
    if (isActive) {
        // Pressed State
        lookClasses = "bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner ring-1 ring-slate-400 dark:ring-slate-500";
        
        if (nextCharToType) {
             const producedChar = isShiftPressed ? mapping.shiftChar : mapping.char;
             if (producedChar === nextCharToType) {
                 lookClasses = "bg-emerald-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner ring-2 ring-emerald-300";
             } else {
                 lookClasses = "bg-rose-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner ring-2 ring-rose-300";
             }
        }
    } else if (isTarget) {
        // Target Guide (Yellow)
        lookClasses = "bg-yellow-100 dark:bg-yellow-900/60 text-yellow-800 dark:text-yellow-100 border-b-[3px] sm:border-b-[4px] border-yellow-300 dark:border-yellow-700 active:border-b-0 active:translate-y-[3px] sm:active:translate-y-[4px] shadow-[0_0_15px_rgba(250,204,21,0.4)] z-10 animate-pulse-slow border border-yellow-200 dark:border-yellow-500/50";
    }

    return (
      <div
        key={keyVal}
        className={clsx(baseClasses, lookClasses)}
      >
        {/* Top Highlight Shine */}
        <div className="absolute top-1 left-1 right-1 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-50 rounded-full pointer-events-none"></div>

        {/* Top Right: Shift Layer */}
        <span className={clsx(
          "absolute top-0.5 right-1 font-bangla leading-none transition-colors whitespace-pre",
          showShiftChar ? "font-bold text-[10px] sm:text-xs opacity-100" : "text-[6px] sm:text-[8px] opacity-40"
        )}>
          {formatKeyLabel(mapping.shiftChar)}
        </span>
        
        {/* Center/Bottom: Normal Layer */}
        <span className={clsx(
          "absolute bottom-0.5 right-1 font-bangla leading-none transition-colors whitespace-pre",
           !showShiftChar ? "font-bold text-[10px] sm:text-xs opacity-100" : "text-[6px] sm:text-[8px] opacity-40"
        )}>
          {formatKeyLabel(mapping.char)}
        </span>

         {/* Top Left: English Key */}
        <span className="absolute top-1 left-1 font-sans font-bold uppercase leading-none text-[6px] sm:text-[8px] opacity-40">
            {keyVal}
        </span>
      </div>
    );
  };

  const renderSpecialKey = (label: React.ReactNode, code: string, isActive: boolean, isRecommended: boolean, widthClass: string) => {
      // Base
      const baseClasses = "relative h-[3.5vh] sm:h-[4.5vh] md:h-[5.5vh] m-[1px] sm:m-[2px] px-1 sm:px-2 rounded-[0.4rem] sm:rounded-[0.6rem] flex items-center justify-center text-[8px] sm:text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-75 active:border-b-0 active:translate-y-[3px] sm:active:translate-y-[4px]";
      
      // Default
      let lookClasses = "bg-slate-200 border-b-[3px] sm:border-b-[4px] border-slate-300 shadow-sm text-slate-500 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-950 dark:border-b-[3px] sm:dark:border-b-[4px]";
      
      if (isActive) {
           lookClasses = "bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner";

           if (code === 'Enter') {
                if (nextCharToType === '\n') {
                    lookClasses = "bg-emerald-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner";
                } else {
                    lookClasses = "bg-rose-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner";
                }
           } else if (code.startsWith('Shift')) {
                lookClasses = "bg-purple-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner";
           }
      } else if (isRecommended) {
           if (code.startsWith('Shift')) {
                lookClasses = "bg-purple-500 text-white border-b-[3px] sm:border-b-[4px] border-purple-700 shadow-[0_0_20px_rgba(168,85,247,0.4)] animate-pulse";
           } else if (code === 'Enter') {
                lookClasses = "bg-emerald-500 text-white border-b-[3px] sm:border-b-[4px] border-emerald-700 shadow-[0_0_20px_rgba(16,185,129,0.4)]";
           }
      }

      return (
        <div className={clsx(baseClasses, widthClass, lookClasses)}>
             {/* Top Highlight Shine */}
             <div className="absolute top-1 left-1 right-1 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50 rounded-full pointer-events-none"></div>
            {label}
        </div>
      );
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-auto px-1 sm:px-4 pb-2 preserve-3d flex flex-col items-center transition-transform origin-bottom duration-300">
      
      {/* 3D Next Key Indicator - SCALED DOWN */}
      <div className="flex justify-center mb-1 sm:mb-2 relative z-20 perspective-container w-full">
        <div className={clsx(
            "backdrop-blur-xl px-4 py-1.5 rounded-full flex items-center gap-2 transform rotate-x-12 ring-1 ring-black/5 transition-all duration-300",
            // Light
            "bg-white/90 shadow-lg border border-white/50",
            // Dark
            "dark:bg-slate-900/60 dark:border dark:border-white/10"
        )}>
            <span className="text-slate-400 dark:text-slate-400 text-[8px] font-bold uppercase tracking-widest hidden sm:inline">Next</span>
            {keyToHighlight ? (
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded border border-slate-200 dark:border-white/10 shadow-inner">
                        {keyToHighlight.recommendedShift === 'ShiftLeft' && <span className="text-purple-500 flex items-center gap-1">L-SHIFT <span className="text-slate-300">+</span></span>}
                        {keyToHighlight.recommendedShift === 'ShiftRight' && <span className="text-purple-500 flex items-center gap-1">R-SHIFT <span className="text-slate-300">+</span></span>}
                        <span className="uppercase whitespace-nowrap text-yellow-600 dark:text-yellow-400">{keyToHighlight.key === 'Enter' ? 'ENTER' : keyToHighlight.key === 'Space' ? 'SPACE' : keyToHighlight.key}</span>
                    </div>
                    <span className="text-slate-300 dark:text-slate-500">→</span>
                    <div className="w-6 h-6 flex items-center justify-center bg-yellow-400 text-black rounded shadow-lg shadow-yellow-500/30 font-bangla text-lg font-bold pb-0.5 ring-1 ring-white/30">
                        {nextCharToType === ' ' ? '␣' : (nextCharToType === '\n' ? '⏎' : nextCharToType)}
                    </div>
                </div>
            ) : (
                <span className="text-emerald-500 font-bold flex items-center gap-2 text-xs"><CheckCircle size={14}/> Complete!</span>
            )}
        </div>
      </div>

      {/* 3D Keyboard Base Slab - GLASSMORPHISM APPLIED */}
      <div className={clsx(
          "relative p-1.5 sm:p-3 rounded-[1rem] sm:rounded-[1.5rem] transform transition-transform duration-500 perspective-container w-full",
          // Light: Solid
          "bg-slate-300 border-b-[6px] sm:border-b-[8px] border-slate-400 shadow-[0_10px_25px_rgba(0,0,0,0.2),inset_0_2px_2px_rgba(255,255,255,0.2)]",
          // Dark: Glass with Glow
          "dark:bg-slate-900/50 dark:backdrop-blur-xl dark:border dark:border-white/10 dark:border-b-[6px] sm:dark:border-b-[8px] dark:border-b-slate-950/80 dark:shadow-[0_0_30px_rgba(0,0,0,0.5)]"
      )}>
        
        {/* Inner Surface */}
        <div className="bg-slate-200 dark:bg-slate-800/40 p-1 sm:p-1.5 rounded-[0.8rem] sm:rounded-[1rem] shadow-inner border border-white/50 dark:border-white/5">
            
            {/* Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-emerald-500/5 blur-[80px] pointer-events-none rounded-full"></div>

            <div className="flex flex-col items-center w-full relative z-10">
                {KEYBOARD_ROWS.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center w-full items-center">
                    {rowIndex === 1 && <div className="w-3 sm:w-6 md:w-8" />} 
                    {rowIndex === 2 && <div className="w-5 sm:w-8 md:w-10" />} 

                    {rowIndex === 3 && renderSpecialKey(
                        <ArrowUp size={14} className={clsx(activeKeyCode === "ShiftLeft" || keyToHighlight?.recommendedShift === 'ShiftLeft' ? "text-white" : "")} />, 
                        "ShiftLeft", 
                        activeKeyCode === "ShiftLeft", 
                        keyToHighlight?.recommendedShift === 'ShiftLeft', 
                        "min-w-[2.5rem] sm:min-w-[4.5rem] w-[15%]"
                    )}
                    
                    {row.map((keyVal) => renderKey(keyVal))}

                    {rowIndex === 0 && renderSpecialKey("⌫", "Backspace", activeKeyCode === "Backspace", false, "min-w-[2rem] sm:min-w-[3.5rem] w-auto px-1 sm:px-2")}
                    {rowIndex === 2 && renderSpecialKey(<CornerDownLeft size={14} />, "Enter", activeKeyCode === "Enter", keyToHighlight?.key === 'Enter', "min-w-[2.5rem] sm:min-w-[5rem] flex-grow")}
                    {rowIndex === 3 && renderSpecialKey(
                        <ArrowUp size={14} className={clsx(activeKeyCode === "ShiftRight" || keyToHighlight?.recommendedShift === 'ShiftRight' ? "text-white" : "")} />, 
                        "ShiftRight", 
                        activeKeyCode === "ShiftRight", 
                        keyToHighlight?.recommendedShift === 'ShiftRight', 
                        "min-w-[2.5rem] sm:min-w-[5rem] w-[15%]"
                    )}
                </div>
                ))}
                
                {/* Space Bar Row */}
                <div className="flex justify-center w-full mt-0.5 sm:mt-1 pb-0.5">
                    <div className={clsx(
                        "w-[45%] max-w-lg h-[3.5vh] sm:h-[4.5vh] md:h-[5.5vh] rounded-[0.4rem] sm:rounded-[0.6rem] flex items-center justify-center m-[1px] transition-all duration-75 select-none active:border-b-0 active:translate-y-[3px] sm:active:translate-y-[4px]",
                        activeKeyCode === 'Space' 
                        ? (nextCharToType === ' ' 
                                ? "bg-emerald-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner" 
                                : (nextCharToType 
                                    ? "bg-rose-500 text-white border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner" 
                                    : "bg-slate-300 dark:bg-slate-600 text-slate-600 border-b-0 translate-y-[3px] sm:translate-y-[4px] shadow-inner"))
                        : (keyToHighlight?.key === 'Space' 
                                ? "bg-yellow-100 dark:bg-yellow-900/60 text-yellow-800 dark:text-yellow-100 border-b-[3px] sm:border-b-[4px] border-yellow-300 dark:border-yellow-700 z-10 animate-pulse-slow shadow-[0_0_20px_rgba(250,204,21,0.3)]" 
                                : "bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-400 border-b-[3px] sm:border-b-[4px] border-slate-300 dark:border-slate-950 shadow-sm"),
                    )}>
                        <span className="text-[8px] sm:text-[10px] font-sans tracking-[0.2em] font-bold opacity-70">SPACE</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
