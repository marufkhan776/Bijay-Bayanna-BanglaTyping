
import React, { useState } from 'react';
import { X, Hand, Layout, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { LAYOUT_MAPS } from '../constants';
import clsx from 'clsx';

interface FingerGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

const FINGER_COLORS = {
  l_pinky: "bg-rose-400 border-rose-600 text-white",
  l_ring: "bg-orange-400 border-orange-600 text-white",
  l_middle: "bg-amber-400 border-amber-600 text-white",
  l_index: "bg-emerald-400 border-emerald-600 text-white",
  thumbs: "bg-slate-400 border-slate-600 text-white",
  r_index: "bg-cyan-400 border-cyan-600 text-white",
  r_middle: "bg-blue-400 border-blue-600 text-white",
  r_ring: "bg-indigo-400 border-indigo-600 text-white",
  r_pinky: "bg-purple-400 border-purple-600 text-white",
};

const FINGER_MAP: Record<string, string> = {
  // Left Hand
  '`': 'l_pinky', '1': 'l_pinky', 'q': 'l_pinky', 'a': 'l_pinky', 'z': 'l_pinky',
  '2': 'l_ring', 'w': 'l_ring', 's': 'l_ring', 'x': 'l_ring',
  '3': 'l_middle', 'e': 'l_middle', 'd': 'l_middle', 'c': 'l_middle',
  '4': 'l_index', '5': 'l_index', 'r': 'l_index', 't': 'l_index', 'f': 'l_index', 'g': 'l_index', 'v': 'l_index', 'b': 'l_index',
  
  // Thumbs
  'Space': 'thumbs',

  // Right Hand
  '6': 'r_index', '7': 'r_index', 'y': 'r_index', 'u': 'r_index', 'h': 'r_index', 'j': 'r_index', 'n': 'r_index', 'm': 'r_index',
  '8': 'r_middle', 'i': 'r_middle', 'k': 'r_middle', ',': 'r_middle',
  '9': 'r_ring', 'o': 'r_ring', 'l': 'r_ring', '.': 'r_ring',
  '0': 'r_pinky', '-': 'r_pinky', '=': 'r_pinky', 'p': 'r_pinky', '[': 'r_pinky', ']': 'r_pinky', '\\': 'r_pinky', ';': 'r_pinky', "'": 'r_pinky', '/': 'r_pinky'
};

const ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
];

type Page = 'overview' | 'home' | 'top' | 'bottom';

export const FingerGuide: React.FC<FingerGuideProps> = ({ isOpen, onClose }) => {
  const [activePage, setActivePage] = useState<Page>('overview');
  const layout = LAYOUT_MAPS['bijay'];

  if (!isOpen) return null;

  const isRowActive = (rowIndex: number) => {
      if (activePage === 'overview') return true;
      if (activePage === 'home' && rowIndex === 2) return true;
      if (activePage === 'top' && (rowIndex === 1 || rowIndex === 0)) return true; 
      if (activePage === 'bottom' && rowIndex === 3) return true;
      return false;
  };

  const isKeyDimmed = (keyVal: string, rowIndex: number) => {
      if (activePage === 'overview') return false;
      return !isRowActive(rowIndex);
  };

  const pages = [
      { id: 'overview', label: 'Full', icon: Layout },
      { id: 'home', label: 'Home', icon: Minus },
      { id: 'top', label: 'Top', icon: ArrowUp },
      { id: 'bottom', label: 'Bot', icon: ArrowDown }, // Shortened labels for mobile
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-0 sm:p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-full max-w-7xl h-full sm:h-[90vh] rounded-none sm:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-700">
        
        {/* Header */}
        <div className="flex-none p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row justify-between items-center bg-slate-50 dark:bg-slate-950 gap-4">
          <div className="w-full lg:w-auto flex justify-between items-center">
            <div>
                <h2 className="text-xl sm:text-3xl font-black text-slate-800 dark:text-white flex items-center gap-2 sm:gap-3">
                <Hand className="text-emerald-500 w-6 h-6 sm:w-8 sm:h-8" /> Finger Guide
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-base font-medium hidden sm:block">
                Interactive guide to Bijay Bayanno standard finger positioning.
                </p>
            </div>
            
            {/* Mobile Close Button */}
            <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors lg:hidden"
            >
                <X size={24} className="text-slate-500" />
            </button>
          </div>
          
          <div className="w-full lg:w-auto flex items-center justify-between gap-2 bg-slate-200 dark:bg-slate-800 p-1 rounded-xl overflow-x-auto no-scrollbar">
              {pages.map(p => {
                  const Icon = p.icon;
                  const isActive = activePage === p.id;
                  return (
                      <button
                        key={p.id}
                        onClick={() => setActivePage(p.id as Page)}
                        className={clsx(
                            "flex-1 lg:flex-none flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap",
                            isActive 
                                ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm" 
                                : "text-slate-500 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700"
                        )}
                      >
                          <Icon size={14} className="sm:w-4 sm:h-4" /> {p.label}
                      </button>
                  );
              })}
          </div>

          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors hidden lg:block"
          >
            <X size={28} className="text-slate-500" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-grow overflow-hidden flex flex-col lg:flex-row">
            
            {/* Right Panel: Interactive Keyboard (Shown First on Mobile) */}
            <div className="w-full lg:w-2/3 h-2/3 sm:h-1/2 lg:h-full p-2 sm:p-8 bg-slate-100 dark:bg-slate-900/50 flex flex-col items-center justify-center relative order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-slate-800">
                
                {/* Hand Visuals - Hidden on Mobile, Visible on Tablet/Desktop */}
                <div className="hidden md:flex gap-8 lg:gap-16 mb-4 lg:mb-8 transform scale-75 lg:scale-100 transition-all duration-500 origin-bottom">
                    {/* Left Hand */}
                    <div className={clsx("flex gap-2 transition-opacity duration-500", (activePage === 'home' || activePage === 'top' || activePage === 'bottom') ? "opacity-100" : "opacity-90")}>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-16 rounded-t-xl transition-all duration-300", FINGER_COLORS.l_pinky, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-20 rounded-t-xl -mt-4 transition-all duration-300", FINGER_COLORS.l_ring, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-24 rounded-t-xl -mt-8 transition-all duration-300", FINGER_COLORS.l_middle, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-20 rounded-t-xl -mt-4 transition-all duration-300", FINGER_COLORS.l_index, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={`w-6 h-12 rounded-t-xl mt-4 rotate-12 ${FINGER_COLORS.thumbs}`}></div>
                        </div>
                    </div>

                    {/* Right Hand */}
                    <div className={clsx("flex gap-2 transition-opacity duration-500", (activePage === 'home' || activePage === 'top' || activePage === 'bottom') ? "opacity-100" : "opacity-90")}>
                        <div className="flex flex-col items-center gap-2">
                            <div className={`w-6 h-12 rounded-t-xl mt-4 -rotate-12 ${FINGER_COLORS.thumbs}`}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-20 rounded-t-xl -mt-4 transition-all duration-300", FINGER_COLORS.r_index, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-24 rounded-t-xl -mt-8 transition-all duration-300", FINGER_COLORS.r_middle, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-20 rounded-t-xl -mt-4 transition-all duration-300", FINGER_COLORS.r_ring, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className={clsx("w-6 h-16 rounded-t-xl transition-all duration-300", FINGER_COLORS.r_pinky, activePage !== 'overview' && "translate-y-2")}></div>
                        </div>
                    </div>
                </div>

                {/* Keyboard Container */}
                <div className="relative p-2 sm:p-6 bg-slate-300 dark:bg-slate-800 rounded-xl sm:rounded-[2rem] shadow-xl border-b-[4px] sm:border-b-[8px] border-slate-400 dark:border-slate-950 w-full max-w-4xl mx-auto transform transition-transform duration-500">
                    <div className="flex flex-col gap-1 items-center">
                        {ROWS.map((row, rIdx) => (
                            <div key={rIdx} className="flex gap-1 justify-center w-full">
                                {row.map(keyVal => {
                                    const fingerColorClass = FINGER_COLORS[FINGER_MAP[keyVal] as keyof typeof FINGER_COLORS] || "bg-slate-200 text-slate-400";
                                    const mapping = layout[keyVal];
                                    const dimmed = isKeyDimmed(keyVal, rIdx);
                                    
                                    // Responsive Widths
                                    let widthClass = "w-[6.5vw] sm:w-12 md:w-14 lg:w-16"; // Dynamic for mobile
                                    if (keyVal === 'Backspace') widthClass = "w-[12vw] sm:w-24";
                                    if (keyVal === 'Tab' || keyVal === '\\') widthClass = "w-[9vw] sm:w-20";
                                    if (keyVal === 'CapsLock' || keyVal === 'Enter') widthClass = "w-[11vw] sm:w-24";
                                    if (keyVal.startsWith('Shift')) widthClass = "w-[13vw] sm:w-28";

                                    return (
                                        <div 
                                            key={keyVal} 
                                            className={clsx(
                                                "h-[8vw] sm:h-12 md:h-14 lg:h-16 flex flex-col items-center justify-center rounded-[4px] sm:rounded-lg shadow-sm border-b-[2px] sm:border-b-4 text-[8px] sm:text-sm font-bold transition-all relative group",
                                                dimmed ? "bg-slate-200 dark:bg-slate-900/50 border-slate-300 dark:border-slate-800 text-slate-300 dark:text-slate-700 opacity-60 scale-95" : fingerColorClass,
                                                !dimmed && "hover:-translate-y-0.5 sm:hover:-translate-y-1 hover:shadow-md z-10",
                                                widthClass
                                            )}
                                        >
                                            {mapping && (
                                                <>
                                                    <span className="text-[6px] sm:text-[10px] opacity-70 absolute top-0.5 left-0.5 sm:top-1 sm:left-1 font-sans">{keyVal.toUpperCase()}</span>
                                                    <span className="font-bangla text-[10px] sm:text-xl">{mapping.char}</span>
                                                    {mapping.shiftChar && <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 font-bangla text-[6px] sm:text-xs opacity-70">{mapping.shiftChar}</span>}
                                                </>
                                            )}
                                            {!mapping && <span>{keyVal === 'Backspace' ? '⌫' : keyVal}</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                        {/* Space Bar */}
                        <div className="flex justify-center w-full mt-1 sm:mt-2">
                            <div className={clsx(
                                "w-1/2 h-[8vw] sm:h-12 rounded-[4px] sm:rounded-lg flex items-center justify-center border-b-[2px] sm:border-b-4 font-bold text-[8px] sm:text-sm shadow-sm transition-all",
                                activePage === 'overview' ? FINGER_COLORS.thumbs : "bg-slate-200 dark:bg-slate-900/50 border-slate-300 dark:border-slate-800 text-slate-400"
                            )}>
                                SPACE
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Left Panel: Instructions (Shown second on Mobile) */}
            <div className="w-full lg:w-1/3 bg-slate-50 dark:bg-slate-950 p-4 sm:p-8 overflow-y-auto order-2 lg:order-1 h-1/3 sm:h-1/2 lg:h-full lg:border-r border-slate-200 dark:border-slate-800">
                
                {activePage === 'overview' && (
                    <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-left-4 duration-300">
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 sm:p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                            <h3 className="text-sm sm:text-lg font-bold text-blue-800 dark:text-blue-300 mb-1 sm:mb-2">The Golden Rule</h3>
                            <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                                Always return your fingers to the <strong>Home Row</strong> (A-S-D-F and J-K-L-;) after pressing any key.
                            </p>
                        </div>
                        
                        <div>
                            <h3 className="text-sm sm:text-xl font-bold text-slate-800 dark:text-white mb-2 sm:mb-4">Finger Key</h3>
                            <div className="grid grid-cols-2 gap-2 sm:gap-4">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded ${FINGER_COLORS.l_pinky}`}></div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">Pinky</span>
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded ${FINGER_COLORS.l_ring}`}></div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">Ring</span>
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded ${FINGER_COLORS.l_middle}`}></div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">Middle</span>
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded ${FINGER_COLORS.l_index}`}></div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">Index</span>
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3 col-span-2">
                                    <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded ${FINGER_COLORS.thumbs}`}></div>
                                    <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">Thumb (Space)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activePage === 'home' && (
                    <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-left-4 duration-300">
                        <h3 className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">Home Row</h3>
                        <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400">
                            Base position. Feel for bumps on <strong>F</strong> & <strong>J</strong>.
                        </p>

                        <div className="space-y-3 sm:space-y-4">
                            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">Left Hand</span>
                                <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <li className="flex justify-between"><span>Pinky:</span> <span className="font-mono font-bold">A (ৃ)</span></li>
                                    <li className="flex justify-between"><span>Ring:</span> <span className="font-mono font-bold">S (ু)</span></li>
                                    <li className="flex justify-between"><span>Middle:</span> <span className="font-mono font-bold">D (ি)</span></li>
                                    <li className="flex justify-between"><span>Index:</span> <span className="font-mono font-bold">F (া), G (্)</span></li>
                                </ul>
                            </div>
                            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">Right Hand</span>
                                <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <li className="flex justify-between"><span>Index:</span> <span className="font-mono font-bold">J (ক), H (ব)</span></li>
                                    <li className="flex justify-between"><span>Middle:</span> <span className="font-mono font-bold">K (ত)</span></li>
                                    <li className="flex justify-between"><span>Ring:</span> <span className="font-mono font-bold">L (দ)</span></li>
                                    <li className="flex justify-between"><span>Pinky:</span> <span className="font-mono font-bold">; (:)</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {activePage === 'top' && (
                    <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-left-4 duration-300">
                        <h3 className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400">Top Row</h3>
                        <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400">
                            Reach <strong>up and left</strong>.
                        </p>

                        <div className="space-y-3 sm:space-y-4">
                            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">Left Reaches</span>
                                <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <li className="flex justify-between"><span>Pinky:</span> <span className="font-mono font-bold">Q (ং)</span></li>
                                    <li className="flex justify-between"><span>Ring:</span> <span className="font-mono font-bold">W (য)</span></li>
                                    <li className="flex justify-between"><span>Middle:</span> <span className="font-mono font-bold">E (ড)</span></li>
                                    <li className="flex justify-between"><span>Index:</span> <span className="font-mono font-bold">R (প), T (ট)</span></li>
                                </ul>
                            </div>
                            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">Right Reaches</span>
                                <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <li className="flex justify-between"><span>Index:</span> <span className="font-mono font-bold">U (জ), Y (চ)</span></li>
                                    <li className="flex justify-between"><span>Middle:</span> <span className="font-mono font-bold">I (হ)</span></li>
                                    <li className="flex justify-between"><span>Ring:</span> <span className="font-mono font-bold">O (গ)</span></li>
                                    <li className="flex justify-between"><span>Pinky:</span> <span className="font-mono font-bold">P (ড়)</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {activePage === 'bottom' && (
                    <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-left-4 duration-300">
                        <h3 className="text-xl sm:text-2xl font-black text-purple-600 dark:text-purple-400">Bottom Row</h3>
                        <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400">
                            Reach <strong>down and right</strong>.
                        </p>

                        <div className="space-y-3 sm:space-y-4">
                            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">Left Reaches</span>
                                <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <li className="flex justify-between"><span>Pinky:</span> <span className="font-mono font-bold">Z (্র)</span></li>
                                    <li className="flex justify-between"><span>Ring:</span> <span className="font-mono font-bold">X (ও)</span></li>
                                    <li className="flex justify-between"><span>Middle:</span> <span className="font-mono font-bold">C (ে)</span></li>
                                    <li className="flex justify-between"><span>Index:</span> <span className="font-mono font-bold">V (র), B (ন)</span></li>
                                </ul>
                            </div>
                            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">Right Reaches</span>
                                <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                                    <li className="flex justify-between"><span>Index:</span> <span className="font-mono font-bold">N (স), M (ম)</span></li>
                                    <li className="flex justify-between"><span>Middle:</span> <span className="font-mono font-bold">, (,)</span></li>
                                    <li className="flex justify-between"><span>Ring:</span> <span className="font-mono font-bold">. (.)</span></li>
                                    <li className="flex justify-between"><span>Pinky:</span> <span className="font-mono font-bold">/ (/)</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
      </div>
    </div>
  );
};
