
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { CURRICULUM } from '../data/curriculum';
import { UserProgress } from '../types';
import { Lock, Star, Play, CheckCircle, X, ChevronRight, Map, Check, Unlock, Gamepad2, Layers, Hand, Award, ArrowRight } from 'lucide-react';
import { FingerGuide } from './FingerGuide';
import clsx from 'clsx';

interface LessonPathProps {
  progress: UserProgress;
  onSelectLesson: (lessonId: string) => void;
  onUnlockLesson: (lessonId: string) => void;
  onStartGame: (sectionId: string) => void;
  activeSectionId: string;
  onSectionChange: (sectionId: string) => void;
  onOpenCertificate: () => void;
}

export const LessonPath: React.FC<LessonPathProps> = ({ 
    progress, 
    onSelectLesson, 
    onUnlockLesson, 
    onStartGame,
    activeSectionId,
    onSectionChange,
    onOpenCertificate
}) => {
  const [unlockModalLesson, setUnlockModalLesson] = useState<string | null>(null);
  const [showFingerGuide, setShowFingerGuide] = useState(false);
  
  const activeTabRef = useRef<HTMLButtonElement>(null);

  // Scroll active tab into view when section changes
  useEffect(() => {
    if (activeTabRef.current) {
        activeTabRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeSectionId]);

  const handleLessonInteraction = (lessonId: string, isUnlocked: boolean) => {
      if (isUnlocked) {
          onSelectLesson(lessonId);
      } else {
          setUnlockModalLesson(lessonId);
      }
  };

  const confirmUnlock = () => {
      if (unlockModalLesson) {
          onUnlockLesson(unlockModalLesson);
          setUnlockModalLesson(null);
      }
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex gap-1 items-center bg-white/70 dark:bg-black/40 px-3 py-1.5 rounded-full border border-white/40 dark:border-white/10 backdrop-blur-sm shadow-sm">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={12} 
            className={clsx(
                "transition-all drop-shadow-sm",
                i < count ? "fill-amber-400 text-amber-500 scale-110" : "text-slate-300 dark:text-slate-600"
            )} 
          />
        ))}
      </div>
    );
  };

  const activeSectionData = useMemo(() => 
    CURRICULUM.find(s => s.id === activeSectionId) || CURRICULUM[0], 
  [activeSectionId]);

  const lessonNumberOffset = useMemo(() => {
      let count = 0;
      for (const sec of CURRICULUM) {
          if (sec.id === activeSectionId) break;
          count += sec.lessons.length;
      }
      return count;
  }, [activeSectionId]);

  const isSectionComplete = useMemo(() => {
      // FOR TESTING: Always unlock the game
      return true;
      // return activeSectionData.lessons.every(l => progress.completedLessons[l.id]);
  }, [activeSectionData, progress.completedLessons]);

  // Certificate logic: Temporarily unlocked for evaluation (originally: progress.lessonsCompleted >= 40)
  const canClaimCertificate = true; 
  const isLastSection = activeSectionId === CURRICULUM[CURRICULUM.length - 1].id;

  return (
    <div className="w-full min-h-full pb-24">
      <FingerGuide isOpen={showFingerGuide} onClose={() => setShowFingerGuide(false)} />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
       
       <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
           
           {/* Sidebar Navigation - Static on Mobile, Sticky on Desktop */}
           <div className="w-full lg:w-80 lg:shrink-0 relative lg:sticky lg:top-28 z-30">
               <div className="flex flex-col bg-white/60 dark:bg-slate-950/80 backdrop-blur-xl rounded-2xl sm:rounded-[2rem] border border-white/50 dark:border-slate-700 shadow-xl overflow-hidden p-2">
                   <div className="p-4 hidden lg:block">
                       <h3 className="font-bold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-widest flex items-center gap-2">
                           <Map size={14} /> World Map
                       </h3>
                   </div>
                   
                   <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible custom-scrollbar p-2 lg:max-h-[65vh] lg:overflow-y-auto gap-2 sm:gap-3">
                       {CURRICULUM.map((section, idx) => {
                           const isActive = section.id === activeSectionId;
                           const completedCount = section.lessons.filter(l => progress.completedLessons[l.id]).length;
                           const totalCount = section.lessons.length;
                           const percent = Math.round((completedCount / totalCount) * 100);
                           const isFullyComplete = completedCount === totalCount;
                           const isLocked = !section.lessons.some(l => progress.unlockedLessons.includes(l.id));

                           return (
                               <button
                                   key={section.id}
                                   ref={isActive ? activeTabRef : null}
                                   onClick={() => onSectionChange(section.id)}
                                   className={clsx(
                                       "relative flex flex-col lg:flex-row items-start lg:items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl text-left transition-all min-w-[200px] lg:min-w-0 border-b-4 active:border-b-0 active:translate-y-1",
                                       isActive 
                                           ? "bg-emerald-500 text-white border-emerald-700 shadow-lg shadow-emerald-500/20" 
                                           : isLocked
                                                ? "bg-slate-100 dark:bg-slate-900 border-transparent opacity-50 grayscale"
                                                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-900 hover:bg-slate-50 dark:hover:bg-slate-700"
                                   )}
                               >
                                   <div className={clsx(
                                       "w-6 h-6 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 text-[10px] sm:text-xs font-bold shadow-sm",
                                       isActive 
                                           ? "bg-white/20 text-white border border-white/20" 
                                           : isFullyComplete
                                                ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400"
                                                : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                                   )}>
                                       {isFullyComplete ? <Check size={14} strokeWidth={3} /> : (idx + 1)}
                                   </div>

                                   <div className="flex-grow min-w-0 w-full">
                                       <div className={clsx(
                                           "font-bold text-xs sm:text-sm truncate mb-1",
                                           isActive ? "text-white" : "text-slate-700 dark:text-slate-200"
                                       )}>
                                           {section.title}
                                       </div>
                                       <div className="flex items-center gap-2">
                                           <div className="flex-grow h-1 sm:h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                                               <div 
                                                    className={clsx("h-full rounded-full transition-all duration-700", isActive ? "bg-white" : "bg-emerald-500")} 
                                                    style={{ width: `${percent}%` }}
                                               ></div>
                                           </div>
                                       </div>
                                   </div>
                               </button>
                           );
                       })}
                   </div>
               </div>
           </div>

           {/* Content Grid */}
           <div className="flex-grow w-full min-w-0">
               
               {/* FINGER GUIDE HERO - REDESIGNED COMPACT */}
               <div className="mb-6 sm:mb-8">
                   <button 
                        onClick={() => setShowFingerGuide(true)}
                        className="group w-full relative overflow-hidden rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg sm:shadow-xl shadow-indigo-500/30 border-b-4 sm:border-b-[6px] border-indigo-800 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-4"
                   >
                       <div className="absolute right-0 top-0 p-10 opacity-10 transform translate-x-4 -translate-y-4 hidden sm:block">
                           <Hand size={150} />
                       </div>
                       
                       <div className="relative z-10 flex items-center gap-3 sm:gap-4 flex-1">
                           <div className="bg-white/20 p-2 sm:p-3 rounded-xl sm:rounded-2xl backdrop-blur-md shrink-0">
                               <Hand size={24} className="sm:w-8 sm:h-8" />
                           </div>
                           <div className="text-left">
                                <h3 className="text-lg sm:text-2xl font-black mb-0.5 sm:mb-1 leading-none">Finger Guide</h3>
                                <p className="text-indigo-100 text-xs sm:text-sm font-medium leading-tight">Learn proper hand placement for Bijay layout.</p>
                           </div>
                       </div>
                       
                       <div className="bg-white/10 p-1.5 sm:p-2 rounded-full shrink-0">
                           <ArrowRight size={16} className="sm:w-6 sm:h-6" />
                       </div>
                   </button>
               </div>

               {/* Section Header */}
               <div className="mb-6 sm:mb-10 p-6 sm:p-10 rounded-[2rem] bg-gradient-to-br from-white to-slate-100 dark:from-slate-900 dark:to-slate-950 border-b-[6px] sm:border-b-[8px] border-slate-200 dark:border-black shadow-xl sm:shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-32 bg-gradient-to-bl from-blue-500/10 to-purple-500/10 rounded-full blur-[80px]"></div>
                   <h2 className="text-2xl sm:text-5xl font-black text-slate-900 dark:text-white mb-2 sm:mb-4 relative z-10 tracking-tight leading-tight">
                       {activeSectionData.title}
                   </h2>
                   <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-lg leading-relaxed relative z-10 max-w-3xl">
                       {activeSectionData.description}
                   </p>
               </div>

               <div className="grid gap-4 sm:gap-6">
                    {activeSectionData.lessons.map((lesson, idx) => {
                        const globalIndex = lessonNumberOffset + idx + 1;
                        const isUnlocked = progress.unlockedLessons.includes(lesson.id);
                        const result = progress.completedLessons[lesson.id];
                        const isCompleted = !!result;
                        const isActive = isUnlocked && !isCompleted;

                        return (
                            <button 
                                key={lesson.id}
                                onClick={() => handleLessonInteraction(lesson.id, isUnlocked)}
                                className={clsx(
                                    "group relative w-full text-left rounded-2xl sm:rounded-[2rem] transition-all duration-300 ease-out overflow-hidden transform perspective-1000",
                                    // 3D Card Style
                                    "border-b-4 sm:border-b-[8px] active:border-b-0 active:translate-y-1 sm:active:translate-y-2",
                                    isActive 
                                        ? "bg-white dark:bg-slate-800 border-emerald-500 shadow-[0_15px_30px_rgba(16,185,129,0.15)] z-10 scale-[1.02]" 
                                        : isUnlocked 
                                            ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-black hover:border-blue-400 dark:hover:border-blue-700 shadow-md sm:shadow-lg" 
                                            : "bg-slate-100 dark:bg-slate-950 border-transparent opacity-60 grayscale cursor-not-allowed"
                                )}
                            >
                                {isActive && <div className="absolute top-0 left-0 w-2 sm:w-3 h-full bg-emerald-500"></div>}
                                
                                <div className="relative p-4 sm:p-8 flex items-center gap-4 sm:gap-6">
                                    <div className={clsx(
                                        "w-12 h-12 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 border-2 border-white/20",
                                        isCompleted 
                                            ? "bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-emerald-500/30" 
                                            : isActive 
                                                ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/30" 
                                                : isUnlocked 
                                                    ? "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                                                    : "bg-slate-200 dark:bg-slate-900 text-slate-400"
                                    )}>
                                        {isCompleted ? <CheckCircle size={20} className="sm:w-8 sm:h-8" strokeWidth={3} /> : isActive ? <Play size={20} className="sm:w-8 sm:h-8" fill="currentColor" /> : isUnlocked ? <Layers size={20} className="sm:w-7 sm:h-7" /> : <Lock size={20} className="sm:w-7 sm:h-7" />}
                                    </div>

                                    <div className="flex-grow min-w-0">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 mb-1 sm:mb-2">
                                            <div className="flex items-center gap-2 sm:gap-3">
                                                <span className={clsx(
                                                    "text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border shrink-0",
                                                    isActive ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-100 dark:border-blue-800" : "bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800"
                                                )}>
                                                    Lvl {globalIndex}
                                                </span>
                                                <h4 className={clsx(
                                                    "font-bold text-base sm:text-2xl truncate transition-colors",
                                                    isUnlocked ? "text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400" : "text-slate-400 dark:text-slate-600"
                                                )}>
                                                    {lesson.title}
                                                </h4>
                                            </div>
                                            
                                            {isCompleted && (
                                                <div className="flex items-center gap-2 sm:gap-3 animate-in fade-in slide-in-from-right-4">
                                                     <div className="text-[10px] sm:text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-500/20">
                                                         {Math.round(result.wpm)} WPM
                                                     </div>
                                                     <div className="hidden sm:block">{renderStars(result.stars)}</div>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 line-clamp-1 font-medium">
                                            {lesson.description}
                                        </p>
                                    </div>
                                    
                                    {isUnlocked && (
                                        <div className={clsx(
                                            "hidden sm:flex items-center justify-center w-12 h-12 rounded-full border transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-[-20px] group-hover:translate-x-0 shadow-lg",
                                            isActive 
                                                ? "bg-blue-600 text-white border-blue-600"
                                                : "border-slate-200 dark:border-slate-700 text-slate-400 bg-white dark:bg-slate-800"
                                        )}>
                                            <ChevronRight size={24} />
                                        </div>
                                    )}
                                </div>
                            </button>
                        );
                    })}

                    {/* 3D Game Card */}
                    <button 
                         onClick={() => onStartGame(activeSectionId)}
                         disabled={!isSectionComplete}
                         className={clsx(
                             "group relative w-full text-left rounded-2xl sm:rounded-[2rem] transition-all duration-500 ease-out overflow-hidden mt-4 sm:mt-8 h-32 sm:h-40 transform perspective-1000",
                             // 3D Press Effect
                             "border-b-4 sm:border-b-[8px] active:border-b-0 active:translate-y-1 sm:active:translate-y-2",
                             isSectionComplete 
                                 ? "border-rose-700 hover:scale-[1.02] shadow-2xl shadow-rose-900/30 cursor-pointer" 
                                 : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-70 cursor-not-allowed"
                         )}
                    >
                         {isSectionComplete ? (
                             <>
                                <div className="absolute inset-0 bg-slate-900 dark:bg-black"></div>
                                <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 via-orange-600/20 to-rose-600/20 animate-gradient-x"></div>
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                             </>
                         ) : null}
                         
                         <div className="relative h-full px-6 sm:px-10 flex items-center gap-4 sm:gap-10">
                              <div className={clsx(
                                  "w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl flex items-center justify-center shrink-0 shadow-2xl transform group-hover:rotate-12 transition-transform duration-500 border-4 border-white/10",
                                  isSectionComplete 
                                     ? "bg-gradient-to-br from-rose-500 to-orange-600 text-white shadow-rose-500/40" 
                                     : "bg-slate-200 dark:bg-slate-800 text-slate-400"
                              )}>
                                   <Gamepad2 size={32} className="sm:w-12 sm:h-12" fill={isSectionComplete ? "currentColor" : "none"} />
                              </div>

                              <div className="flex-grow min-w-0">
                                   <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                                       <span className={clsx(
                                            "text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border truncate",
                                            isSectionComplete 
                                                ? "bg-rose-500 text-white border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.6)] animate-pulse" 
                                                : "bg-slate-200 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700"
                                       )}>
                                           Bonus Level
                                       </span>
                                       {!isSectionComplete && <span className="text-xs text-slate-500 font-bold flex items-center gap-1"><Lock size={12}/> Locked</span>}
                                   </div>
                                   <h4 className={clsx(
                                       "text-xl sm:text-3xl font-black mb-0.5 sm:mb-1 tracking-tight drop-shadow-md truncate",
                                       isSectionComplete ? "text-white" : "text-slate-500"
                                   )}>
                                       Word Defense
                                   </h4>
                                   <p className={clsx("text-xs sm:text-base font-medium line-clamp-1", isSectionComplete ? "text-slate-300" : "text-slate-500")}>
                                       Test your reflexes! Destroy falling words from this section.
                                   </p>
                              </div>

                              {isSectionComplete && (
                                   <div className="hidden sm:flex w-16 h-16 rounded-full bg-white/10 items-center justify-center group-hover:bg-white/20 transition-all border border-white/20 group-hover:scale-110 shadow-lg">
                                       <Play size={32} className="text-white fill-white" />
                                   </div>
                              )}
                         </div>
                    </button>

                    {/* CERTIFICATE UNLOCK CARD (Only visible on last section) */}
                    {isLastSection && (
                        <button 
                            onClick={canClaimCertificate ? onOpenCertificate : undefined}
                            disabled={!canClaimCertificate}
                            className={clsx(
                                "group relative w-full text-left rounded-2xl sm:rounded-[2rem] transition-all duration-500 ease-out overflow-hidden mt-4 sm:mt-8 h-40 sm:h-48 transform perspective-1000 border-b-4 sm:border-b-[8px] active:border-b-0 active:translate-y-1 sm:active:translate-y-2",
                                canClaimCertificate 
                                    ? "bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d] border-[#C5A059] shadow-2xl shadow-[#C5A059]/20 hover:scale-[1.02] cursor-pointer" 
                                    : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-80 cursor-not-allowed"
                            )}
                        >
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20"></div>
                            {canClaimCertificate && <div className="absolute inset-0 bg-gradient-to-r from-[#C5A059]/10 via-transparent to-[#C5A059]/10 animate-pulse"></div>}

                            <div className="relative h-full px-6 sm:px-10 flex items-center gap-6 sm:gap-10">
                                <div className={clsx(
                                    "w-20 h-20 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shrink-0 shadow-2xl border-4 transform transition-transform duration-700",
                                    canClaimCertificate 
                                        ? "bg-[#C5A059] border-[#FFFDF5] text-slate-900 group-hover:rotate-[360deg]" 
                                        : "bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400"
                                )}>
                                    <Award size={40} className="sm:w-14 sm:h-14" strokeWidth={1.5} />
                                </div>

                                <div className="flex-grow min-w-0">
                                    <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                                        <span className={clsx(
                                            "text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border",
                                            canClaimCertificate 
                                                ? "bg-[#C5A059] text-slate-900 border-[#FFFDF5]" 
                                                : "bg-slate-200 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700"
                                        )}>
                                            Grand Prize
                                        </span>
                                        {!canClaimCertificate && (
                                            <span className="text-xs text-slate-500 font-bold flex items-center gap-1 truncate">
                                                <Lock size={12}/> Complete all lessons
                                            </span>
                                        )}
                                    </div>
                                    <h4 className={clsx(
                                        "text-2xl sm:text-4xl font-serif font-black mb-1 sm:mb-2 tracking-tight truncate",
                                        canClaimCertificate ? "text-[#C5A059]" : "text-slate-500"
                                    )}>
                                        Certificate
                                    </h4>
                                    <p className={clsx("text-xs sm:text-base font-medium line-clamp-1 sm:line-clamp-2", canClaimCertificate ? "text-slate-300" : "text-slate-500")}>
                                        Download your official professional certification.
                                    </p>
                                </div>

                                {canClaimCertificate && (
                                    <div className="hidden sm:flex w-16 h-16 rounded-full bg-[#C5A059]/20 items-center justify-center border border-[#C5A059]/50 shadow-[0_0_30px_#C5A059_inset]">
                                        <ChevronRight size={32} className="text-[#C5A059]" />
                                    </div>
                                )}
                            </div>
                        </button>
                    )}
               </div>
           </div>
       </div>

       {/* 3D Unlock Modal */}
       {unlockModalLesson && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
               <div className="bg-white dark:bg-slate-900 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 max-w-md w-full relative animate-in zoom-in-95 shadow-[0_25px_50px_rgba(0,0,0,0.5)] border-t border-white/50 dark:border-slate-700">
                   <button 
                        onClick={() => setUnlockModalLesson(null)}
                        className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
                   >
                       <X size={24} />
                   </button>
                   
                   <div className="flex justify-center mb-6 sm:mb-8">
                       <div className="p-4 sm:p-6 bg-rose-50 rounded-[2rem] ring-8 ring-rose-50 dark:bg-rose-500/10 dark:ring-rose-500/5 shadow-inner">
                           <Unlock size={32} className="sm:w-12 sm:h-12 text-rose-500" strokeWidth={2.5} />
                       </div>
                   </div>
                   
                   <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white text-center mb-2 sm:mb-3">Unlock Manually?</h3>
                   <p className="text-slate-600 dark:text-slate-400 text-center text-sm sm:text-base mb-8 sm:mb-10 leading-relaxed px-2 sm:px-4">
                       This lesson is locked to ensure proper learning progression. Unlocking it might disrupt your curriculum flow.
                   </p>
                   
                   <div className="flex gap-3 sm:gap-4">
                       <button 
                           onClick={() => setUnlockModalLesson(null)}
                           className="flex-1 py-3 sm:py-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl sm:rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border-b-4 border-slate-200 dark:border-slate-950 active:border-b-0 active:translate-y-1 text-sm sm:text-base"
                       >
                           Go Back
                       </button>
                       <button 
                           onClick={confirmUnlock}
                           className="flex-1 py-3 sm:py-4 bg-rose-600 text-white font-bold rounded-xl sm:rounded-2xl hover:bg-rose-500 transition-colors border-b-4 border-rose-800 active:border-b-0 active:translate-y-1 shadow-lg shadow-rose-500/30 text-sm sm:text-base"
                       >
                           Unlock Anyway
                       </button>
                   </div>
               </div>
           </div>
       )}

      </div>
    </div>
  );
};
