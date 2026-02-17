
import React, { useState } from 'react';
import { KeyMapDictionary, KeyMapping } from '../types';
import { X, Grid, Type, Volume2, Hash, AlignLeft } from 'lucide-react';
import { audioService } from '../services/audioService';
import clsx from 'clsx';

interface MappingReferenceProps {
  isOpen: boolean;
  onClose: () => void;
  layoutMap: KeyMapDictionary;
  layoutName: string;
}

interface VowelDefinition {
  char: string;
  name: string;
  sign?: string;
  signName?: string;
}

const VOWELS: VowelDefinition[] = [
  { char: 'অ', name: 'Swaro O' }, // No sign
  { char: 'আ', name: 'Swaro Aa', sign: 'া', signName: 'Aa-Kar' },
  { char: 'ই', name: 'Hrosho I', sign: 'ি', signName: 'I-Kar' },
  { char: 'ঈ', name: 'Dirgho I', sign: 'ী', signName: 'Ii-Kar' },
  { char: 'উ', name: 'Hrosho U', sign: 'ু', signName: 'U-Kar' },
  { char: 'ঊ', name: 'Dirgho U', sign: 'ূ', signName: 'Uu-Kar' },
  { char: 'ঋ', name: 'Ri', sign: 'ৃ', signName: 'Ri-Kar' },
  { char: 'এ', name: 'E', sign: 'ে', signName: 'E-Kar' },
  { char: 'ঐ', name: 'Oi', sign: 'ৈ', signName: 'Oi-Kar' },
  { char: 'ও', name: 'O', sign: 'ো', signName: 'O-Kar' },
  { char: 'ঔ', name: 'Ou', sign: 'ৌ', signName: 'Ou-Kar' },
];

interface ConsonantDefinition {
  char: string;
  name: string;
}

const CONSONANTS: ConsonantDefinition[] = [
  { char: 'ক', name: 'Kaw' }, { char: 'খ', name: 'Khaw' }, { char: 'গ', name: 'Gaw' }, { char: 'ঘ', name: 'Ghaw' }, { char: 'ঙ', name: 'Umo' },
  { char: 'চ', name: 'Chaw' }, { char: 'ছ', name: 'Chhaw' }, { char: 'জ', name: 'Borgio Ja' }, { char: 'ঝ', name: 'Jhaw' }, { char: 'ঞ', name: 'Iyo' },
  { char: 'ট', name: 'Taw' }, { char: 'ঠ', name: 'Thaw' }, { char: 'ড', name: 'Daw' }, { char: 'ঢ', name: 'Dhaw' }, { char: 'ণ', name: 'Murdhonno Na' },
  { char: 'ত', name: 'Taw' }, { char: 'থ', name: 'Thaw' }, { char: 'দ', name: 'Daw' }, { char: 'ধ', name: 'Dhaw' }, { char: 'ন', name: 'Donto Na' },
  { char: 'প', name: 'Paw' }, { char: 'ফ', name: 'Phaw' }, { char: 'ব', name: 'Baw' }, { char: 'ভ', name: 'Bhaw' }, { char: 'ম', name: 'Maw' },
  { char: 'য', name: 'Ontostho Ja' }, { char: 'র', name: 'Boishunno Ra' }, { char: 'ল', name: 'Law' }, { char: 'শ', name: 'Talobbo Sha' }, { char: 'ষ', name: 'Murdhonno Sha' }, { char: 'স', name: 'Donto Sha' }, { char: 'হ', name: 'Haw' },
  { char: 'ড়', name: 'Doye-bindu Ra' }, { char: 'ঢ়', name: 'Dhoye-bindu Ra' }, { char: 'য়', name: 'Ontostho A' }, { char: 'ৎ', name: 'Khondo Ta' }, { char: 'ং', name: 'Anusvar' }, { char: 'ঃ', name: 'Bisarga' }, { char: 'ঁ', name: 'Chandrabindu' }
];

const NUMBERS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

// Common symbols to look for
const SYMBOLS = ['৳', '.', ',', ';', '?', '!', '-', '|', '"', "'", '%', '(', ')', '+', '='];

export const MappingReference: React.FC<MappingReferenceProps> = ({ isOpen, onClose, layoutMap, layoutName }) => {
  const [activeTab, setActiveTab] = useState<'vowels' | 'consonants' | 'others'>('vowels');

  if (!isOpen) return null;

  const playSound = (text: string) => {
      audioService.speak(text);
  };

  // Helper to find key for a character
  const findKeyForChar = (target: string): string | null => {
    for (const [key, mapping] of Object.entries(layoutMap)) {
      const m = mapping as KeyMapping;
      if (m.char === target) return key.toUpperCase();
      if (m.shiftChar === target) return `SHIFT + ${key.toUpperCase()}`;
    }
    return null;
  };

  // Helper to get display string for a vowel/sign including composition logic
  const getKeyDisplay = (target: string | undefined): React.ReactNode => {
    if (!target) return <span className="text-slate-300 dark:text-slate-600">-</span>;

    // 1. Try direct mapping
    const directKey = findKeyForChar(target);
    if (directKey) {
      const isShift = directKey.startsWith('SHIFT');
      const keyVal = isShift ? directKey.replace('SHIFT + ', '') : directKey;
      
      return (
        <div className="flex items-center gap-1.5">
             {isShift && <span className="text-[10px] font-bold bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400 px-1.5 py-0.5 rounded border border-yellow-200 dark:border-yellow-800">SHIFT</span>}
             <span className="font-mono font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded border border-slate-200 dark:border-slate-600 text-xs min-w-[24px] text-center inline-block">
                {keyVal}
             </span>
        </div>
      );
    }

    // 2. Bijay Specific Composition Rules
    if (layoutName === 'bijay') {
      
      // Special Case: O-Kar (ো) = E-Kar + Aa-Kar
      if (target === 'ো') {
         const eKey = findKeyForChar('ে');
         const aKey = findKeyForChar('া');
         if (eKey && aKey) return renderCompositeKey(eKey, aKey);
      }

      // Special Case: Ou-Kar (ৌ) = E-Kar + Ou
      if (target === 'ৌ') {
         const eKey = findKeyForChar('ে');
         const ouKey = findKeyForChar('ঔ');
         if (eKey && ouKey) return renderCompositeKey(eKey, ouKey);
      }

      // General Independent Vowel Composition: Hasanta (g) + Sign
      const matchingVowelDef = VOWELS.find(v => v.char === target);
      if (matchingVowelDef && matchingVowelDef.sign) {
          const linkKey = findKeyForChar('্'); // Hasanta
          const signKey = findKeyForChar(matchingVowelDef.sign);
          if (linkKey && signKey) return renderCompositeKey(linkKey, signKey);
      }
    }

    return <span className="text-slate-400 italic text-xs">Composite</span>;
  };

  const renderCompositeKey = (key1: string, key2: string) => (
      <div className="flex gap-1 items-center">
        <span className="font-mono font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded border border-slate-200 dark:border-slate-600 text-xs">{key1}</span>
        <span className="text-slate-400 dark:text-slate-500 text-xs">+</span>
        <span className="font-mono font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded border border-slate-200 dark:border-slate-600 text-xs">{key2}</span>
      </div>
  );

  const CharacterCard: React.FC<{ char: string; label?: string; subLabel?: string }> = ({ char, label, subLabel }) => (
    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all group">
        <div 
            className="flex items-center justify-between mb-2 cursor-pointer"
            onClick={() => playSound(char)}
        >
            <div className="w-10 h-10 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 rounded-lg text-2xl font-bangla font-bold text-slate-800 dark:text-slate-100 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                {char}
            </div>
            <div className="flex flex-col items-end">
                {label && <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{label}</span>}
                {subLabel && <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{subLabel}</span>}
            </div>
        </div>
        <div className="mt-auto pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
             {getKeyDisplay(char)}
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
       <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
          
          {/* Header */}
          <div className="flex-none p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
             <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white capitalize flex items-center gap-2">
                    {layoutName} Layout Reference
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        Interactive guide to all Bangla characters, pronunciations, and keystrokes
                    </p>
                </div>
                <button 
                    onClick={onClose} 
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 dark:hover:text-red-400 rounded-full transition-colors"
                    title="Close"
                >
                    <X size={24} className="text-slate-500 dark:text-slate-400" />
                </button>
             </div>

             {/* Tabs */}
             <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-1">
                <button
                    onClick={() => setActiveTab('vowels')}
                    className={clsx(
                        "px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap",
                        activeTab === 'vowels' 
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none" 
                            : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                    )}
                >
                    <Type size={16} />
                    <span>Vowels & Kars</span>
                </button>
                <button
                    onClick={() => setActiveTab('consonants')}
                    className={clsx(
                        "px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap",
                        activeTab === 'consonants' 
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none" 
                            : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                    )}
                >
                    <Grid size={16} />
                    <span>Consonants</span>
                </button>
                <button
                    onClick={() => setActiveTab('others')}
                    className={clsx(
                        "px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap",
                        activeTab === 'others' 
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none" 
                            : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                    )}
                >
                    <Hash size={16} />
                    <span>Numbers & Symbols</span>
                </button>
             </div>
          </div>

          {/* Content Area */}
          <div className="flex-grow overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50 custom-scrollbar p-6">
             
             {/* VOWELS VIEW */}
             {activeTab === 'vowels' && (
                 <div className="w-full max-w-4xl mx-auto space-y-6">
                     <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                         <table className="w-full text-left border-collapse">
                             <thead>
                                 <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                     <th className="p-4 font-semibold w-1/2">Independent Vowel</th>
                                     <th className="p-4 font-semibold border-l border-slate-100 dark:border-slate-800 w-1/2">Vowel Sign (Kar)</th>
                                 </tr>
                             </thead>
                             <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                 {VOWELS.map((v, idx) => (
                                     <tr key={v.char} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                                         <td className="p-4 align-top">
                                             <div className="flex items-center justify-between mb-2">
                                                <div 
                                                    className="flex items-center gap-3 cursor-pointer group" 
                                                    onClick={() => playSound(v.char)}
                                                >
                                                    <span className="w-10 h-10 flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-2xl font-bangla font-bold group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                                                        {v.char}
                                                    </span>
                                                    <div>
                                                        <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{v.name}</div>
                                                        <div className="text-[10px] text-slate-400 uppercase">Soroborno</div>
                                                    </div>
                                                </div>
                                             </div>
                                             <div className="pl-[52px]">
                                                 <span className="text-xs text-slate-400 uppercase font-bold mb-1 block">Type:</span>
                                                 {getKeyDisplay(v.char)}
                                             </div>
                                         </td>
                                         
                                         <td className="p-4 border-l border-slate-100 dark:border-slate-800 align-top">
                                             {v.sign ? (
                                                <>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div 
                                                            className="flex items-center gap-3 cursor-pointer group"
                                                            onClick={() => playSound(v.char)}
                                                        >
                                                            <span className="w-10 h-10 flex items-center justify-center bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg text-2xl font-bangla font-bold relative group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/50 transition-colors">
                                                                <span className="text-slate-300 dark:text-slate-600 absolute scale-50 opacity-50">◌</span>
                                                                {v.sign}
                                                            </span>
                                                            <div>
                                                                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{v.signName}</div>
                                                                <div className="text-[10px] text-slate-400 uppercase">Kar Sign</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="pl-[52px]">
                                                        <span className="text-xs text-slate-400 uppercase font-bold mb-1 block">Type:</span>
                                                        {getKeyDisplay(v.sign)}
                                                    </div>
                                                </>
                                             ) : (
                                                 <span className="text-slate-400 dark:text-slate-600 text-xs italic py-4 block">No sign for 'A'</span>
                                             )}
                                         </td>
                                     </tr>
                                 ))}
                             </tbody>
                         </table>
                     </div>
                     {layoutName === 'bijay' && (
                         <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-xl text-sm border border-blue-100 dark:border-blue-900/30 flex gap-3 items-start">
                             <span className="text-xl">💡</span>
                             <div>
                                <p className="font-bold mb-1">Composition Tip</p>
                                <p className="opacity-90 leading-relaxed">In Bijay layout, independent vowels like <strong className="font-bangla">আ, ই, উ</strong> are typed by combining the <strong>Hasanta / Link Key (g/্)</strong> with the corresponding <strong>Kar Sign</strong>.</p>
                             </div>
                         </div>
                     )}
                 </div>
             )}

             {/* CONSONANTS VIEW */}
             {activeTab === 'consonants' && (
                <div className="w-full max-w-5xl mx-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {CONSONANTS.map((c) => (
                            <CharacterCard 
                                key={c.char} 
                                char={c.char} 
                                label="Consonant" 
                                subLabel={c.name} 
                            />
                        ))}
                    </div>
                </div>
             )}

             {/* OTHERS VIEW */}
             {activeTab === 'others' && (
                <div className="w-full max-w-5xl mx-auto space-y-8">
                    <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                            <Hash size={16} />
                            Numbers (Sonkha)
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4">
                            {NUMBERS.map((char) => (
                                <CharacterCard key={char} char={char} />
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                            <AlignLeft size={16} />
                            Punctuation & Symbols
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {SYMBOLS.map((char) => (
                                <CharacterCard key={char} char={char} />
                            ))}
                        </div>
                    </section>
                </div>
             )}
          </div>
       </div>
    </div>
  )
}
