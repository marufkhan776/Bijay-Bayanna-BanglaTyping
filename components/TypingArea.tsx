
import React, { useEffect, useRef, useLayoutEffect, memo } from 'react';
import clsx from 'clsx';
import { Volume2 } from 'lucide-react';
import { audioService } from '../services/audioService';

interface TypingAreaProps {
  targetText: string;
  userInput: string;
  pendingChar: string | null;
  onInputChange: (value: string) => void;
  isFocused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  isError: boolean;
  mode?: 'standard' | 'news_reporter';
  hideFutureText?: boolean;
  disabled?: boolean;
}

export const TypingArea: React.FC<TypingAreaProps> = memo(({
  targetText,
  userInput,
  pendingChar,
  onInputChange,
  isFocused,
  onFocus,
  onBlur,
  isError,
  mode = 'standard',
  hideFutureText = false,
  disabled = false
}) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const displayRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!disabled && isFocused) {
        inputRef.current?.focus();
    }
  }, [targetText, isFocused, disabled]);

  // Advanced Auto-scroll to keep cursor strictly in view
  useLayoutEffect(() => {
      if (cursorRef.current && containerRef.current) {
          const container = containerRef.current;
          const cursorTop = cursorRef.current.offsetTop;
          const cursorHeight = cursorRef.current.offsetHeight;
          const containerHeight = container.clientHeight;
          const scrollTop = container.scrollTop;

          const cursorBottom = cursorTop + cursorHeight;
          
          // Ideal scroll position: Cursor vertically centered
          const idealScroll = cursorTop - (containerHeight / 2) + (cursorHeight / 2);

          // Check if out of bounds (with a small buffer)
          const buffer = containerHeight * 0.25; // 25% buffer

          // Only scroll if the cursor moves significantly outside the "comfort zone"
          if (cursorBottom > scrollTop + containerHeight - buffer || cursorTop < scrollTop + buffer) {
              container.scrollTo({
                  top: idealScroll,
                  behavior: 'smooth'
              });
          }
      }
  }, [userInput, pendingChar]);

  const handleClick = () => {
    if (!disabled) {
        inputRef.current?.focus();
    }
  };
  
  const handleSpeak = (e: React.MouseEvent) => {
      e.stopPropagation();
      audioService.speak(targetText);
      if (!disabled) inputRef.current?.focus();
  };

  const renderContent = () => {
      const elements: React.ReactNode[] = [];
      const targetChars = [...targetText]; 
      
      let buffer = "";
      let currentState: 'correct' | 'future' | null = null;

      const flush = () => {
          if (!buffer) return;
          const key = elements.length;
          
          let className = "transition-colors duration-200 inline ";
          if (currentState === 'correct') {
              className += "text-slate-800 dark:text-slate-200"; // High contrast
          } else {
              // Future text
              className += hideFutureText ? "text-transparent select-none" : "text-slate-400 dark:text-slate-500 opacity-60";
          }

          elements.push(<span key={key} className={className}>{buffer}</span>);
          buffer = "";
          currentState = null;
      };

      for (let i = 0; i < targetChars.length; i++) {
          const char = targetChars[i];
          const isCursor = i === userInput.length;
          const isInputIndex = i < userInput.length;

          // 1. Render Cursor (Yellow Block)
          if (isCursor) {
              flush(); // Output previous text
              
              const showPending = pendingChar !== null && !isError;
              const displayChar = showPending ? pendingChar : char;
              const isNewline = displayChar === '\n';
              
              elements.push(
                  <span 
                      key="cursor" 
                      ref={cursorRef}
                      className={clsx(
                          "inline-block rounded-sm px-[1px] leading-tight transition-all duration-75",
                          "font-bold border-b-2",
                          isNewline ? "min-w-[10px] whitespace-pre" : "",
                          isError 
                              ? "bg-rose-500 text-white border-rose-600 animate-shake" 
                              : "bg-yellow-400 text-black border-yellow-600 scale-110 shadow-sm z-10"
                      )}
                  >
                      {isNewline ? '⏎' : displayChar}
                  </span>
              );
              
              if (isNewline) elements.push(<br key="br_cursor" />);
              continue;
          }

          // 2. Render Past Text (Correct / Error)
          if (isInputIndex) {
              const isCorrect = userInput[i] === char;
              
              if (isCorrect) {
                  // Buffer consecutive correct characters for ligature shaping
                  if (currentState !== 'correct') flush();
                  currentState = 'correct';
                  buffer += char;
              } else {
                  // Errors break the buffer (red background)
                  flush();
                  const isNewline = char === '\n';
                  elements.push(
                      <span key={`err_${i}`} className="bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-300 rounded-[1px] inline-block border border-rose-200 dark:border-rose-700">
                          {isNewline ? '⏎' : char}
                      </span>
                  );
                  if (isNewline) elements.push(<br key={`br_err_${i}`} />);
              }
          } 
          // 3. Render Future Text
          else {
              if (currentState !== 'future') flush();
              currentState = 'future';
              buffer += char;
          }
      }
      flush(); // Final flush

      return elements;
  };

  return (
    <div 
        className={clsx(
            // Use flex-1 min-h-0 to properly participate in flex columns without overflowing
            "relative w-full flex-1 min-h-0 flex flex-col transform transition-all duration-300",
            // 3D Box / Paper Style
            "rounded-[1rem] sm:rounded-[1.5rem]",
            // Light Mode: Clean Paper
            "bg-white border-slate-200 shadow-xl",
            // Dark Mode: Glassmorphism with Blue Glow
            "dark:bg-slate-950/60 dark:backdrop-blur-xl dark:border-white/10 dark:shadow-[0_0_30px_rgba(59,130,246,0.1)] dark:border",
            isFocused && !disabled 
                ? (isError ? "ring-2 ring-rose-500/30" : "ring-2 ring-blue-500/30") 
                : "opacity-95 grayscale-[0.1]",
            disabled && "opacity-75 cursor-not-allowed grayscale"
        )}
        onClick={handleClick}
    >
      <textarea
        ref={inputRef}
        value={userInput + (pendingChar || '')} 
        onChange={(e) => onInputChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled}
        className="absolute opacity-0 w-full h-full cursor-default resize-none -z-10"
        autoFocus={!disabled}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />
      
      <div className="absolute top-2 right-2 z-20 flex gap-2">
        <button 
            onClick={handleSpeak}
            className="p-1.5 sm:p-2 bg-slate-100 dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-white/10 text-slate-400 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-all shadow-sm"
            title="Listen to Text"
        >
            <Volume2 size={16} className="sm:w-[18px] sm:h-[18px]" />
        </button>
      </div>

      {!isFocused && !disabled && userInput.length === 0 && (
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 bg-white/40 dark:bg-black/20 backdrop-blur-[1px] rounded-[1.5rem]">
            <div className="bg-white dark:bg-slate-800/80 px-6 py-3 rounded-xl shadow-lg border border-slate-200 dark:border-white/10 animate-pulse">
                <span className="text-slate-700 dark:text-white font-bold text-sm flex items-center gap-2">
                    Click to Start Typing
                </span>
            </div>
         </div>
      )}

      {/* Text Container with Dynamic Font Size and Scroll */}
      <div 
        ref={containerRef}
        className={clsx(
            "flex-grow overflow-y-auto custom-scrollbar rounded-[1.5rem]",
            // Dynamic padding: smaller on small screens
            "p-[clamp(0.75rem,2vh,2rem)]"
        )}
      >
          <div 
            ref={displayRef}
            className={clsx(
                "font-bangla outline-none",
                "whitespace-pre-wrap", 
                // Enhanced Dynamic Text Size for better small screen fit
                mode === 'news_reporter' 
                    ? "text-[clamp(0.85rem,1.4vh,1.25rem)] leading-relaxed" 
                    : "text-[clamp(1rem,2.2vh,2rem)] leading-[clamp(1.5,1.8,2.2)]"
            )}
            style={{ 
                direction: 'ltr', 
                fontVariantLigatures: 'normal',
                wordBreak: 'break-word'
            }} 
          >
            {renderContent()}
          </div>
          
          {/* Bottom Padding for scroll comfort */}
          <div className="h-[30vh]"></div>
      </div>
    </div>
  );
});
