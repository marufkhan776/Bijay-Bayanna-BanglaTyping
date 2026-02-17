
import React, { useMemo, useState, useEffect } from 'react';
import { Activity, Target, Flame, Type, AlertCircle, Keyboard, Clock, PieChart } from 'lucide-react';
import { TypingStats, GameState } from '../types';
import clsx from 'clsx';

interface StatsProps {
  stats: TypingStats;
  variant?: 'grid' | 'sidebar';
  totalTargetChars?: number;
  gameState?: GameState;
  customDuration?: number;
}

export const Stats: React.FC<StatsProps> = ({ stats, variant = 'grid', totalTargetChars = 0, gameState, customDuration }) => {
  // Force re-render every second to update timer
  const [, setTick] = useState(0);

  useEffect(() => {
    if (gameState === GameState.PLAYING && stats.startTime) {
      const interval = setInterval(() => setTick(t => t + 1), 1000);
      return () => clearInterval(interval);
    }
  }, [gameState, stats.startTime]);

  // Calculate duration directly on every render to ensure it updates with the tick
  const durationSeconds = (() => {
      if (customDuration !== undefined && (!stats.startTime || gameState === GameState.IDLE)) {
          return customDuration;
      }
      if (stats.startTime && gameState === GameState.PLAYING) {
          const currentElapsed = Math.floor((Date.now() - stats.startTime) / 1000);
          return (customDuration || 0) + currentElapsed;
      }
      return customDuration || 0;
  })();
  
  const formatTime = (secs: number) => {
      const m = Math.floor(secs / 60);
      const s = secs % 60;
      return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const cpm = useMemo(() => {
    if (durationSeconds > 0) {
        return Math.round((stats.totalChars / durationSeconds) * 60);
    }
    return 0;
  }, [stats.totalChars, durationSeconds]);

  const errorRate = useMemo(() => {
     if (stats.totalChars === 0) return 0;
     return ((stats.incorrectChars / stats.totalChars) * 100).toFixed(1);
  }, [stats.incorrectChars, stats.totalChars]);

  const progressPercent = useMemo(() => {
      if (!totalTargetChars) return 0;
      return Math.min(100, Math.round((stats.correctChars / totalTargetChars) * 100));
  }, [stats.correctChars, totalTargetChars]);

  const StatCard = ({ 
      title, 
      value, 
      subtitle, 
      icon: Icon, 
      colorClass, 
      bgClass, 
      shadowColor
  }: any) => (
    <div className={clsx(
        "relative rounded-xl p-2 sm:p-3 flex flex-col justify-between transition-all duration-300 transform preserve-3d group perspective-1000 shrink-0",
        variant === 'sidebar' ? "flex-row items-center gap-3 w-full" : "h-14 sm:h-16 md:h-20 min-w-[90px] sm:min-w-[110px]", 
        "bg-white border-slate-200",
        "dark:bg-slate-900/40 dark:backdrop-blur-md dark:border-white/5",
        "shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md",
        "hover:-translate-y-0.5"
    )}>
       <div className={clsx(
           "absolute inset-0 rounded-xl border-b-[3px] transition-all duration-300 pointer-events-none",
           shadowColor || "border-slate-200 dark:border-slate-800",
           "group-hover:border-b-[4px]"
       )}></div>

       <div className={clsx("relative z-10 flex items-center", variant === 'sidebar' ? "" : "justify-between mb-1 w-full")}>
           {variant === 'grid' && <span className="text-[8px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest truncate">{title}</span>}
           <div className={clsx("p-1 rounded-lg shadow-inner", bgClass)}>
               <Icon size={12} className={clsx(colorClass)} />
           </div>
       </div>
       <div className={clsx("relative z-10 flex flex-col", variant === 'sidebar' ? "flex-grow" : "items-start gap-0.5 w-full")}>
           {variant === 'sidebar' && <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{title}</span>}
           <div className={clsx("flex items-baseline", variant === 'sidebar' ? "justify-between w-full" : "items-end gap-1")}>
             <span className={clsx("font-mono font-bold leading-none tracking-tight", variant === 'sidebar' ? "text-base text-slate-800 dark:text-slate-200" : "text-lg sm:text-xl md:text-2xl text-slate-800 dark:text-white")}>{value}</span>
             {subtitle && <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold hidden lg:inline">{subtitle}</span>}
           </div>
       </div>
    </div>
  );

  return (
    <div className={clsx(
        "w-full mx-auto transition-all duration-500",
        variant === 'sidebar' ? "w-full max-w-none" : "max-w-5xl mb-2 sm:mb-4"
    )}>
        <div className={clsx(
            variant === 'sidebar' 
                ? "grid grid-cols-2 gap-2" 
                : "flex gap-2 sm:gap-4 overflow-x-auto pb-2 sm:pb-0 custom-scrollbar sm:grid sm:grid-cols-4 lg:grid-cols-8"
        )}>
            <StatCard 
                title="Speed" 
                value={Math.round(stats.wpm)} 
                subtitle="WPM"
                icon={Activity} 
                colorClass="text-emerald-600 dark:text-emerald-400" 
                bgClass="bg-emerald-50 dark:bg-emerald-900/30"
                shadowColor="border-emerald-100 dark:border-emerald-900/30"
            />
            <StatCard 
                title="Accuracy" 
                value={`${Math.round(stats.accuracy)}%`}
                icon={Target} 
                colorClass={stats.accuracy > 90 ? "text-teal-600 dark:text-teal-400" : "text-rose-500"} 
                bgClass={stats.accuracy > 90 ? "bg-teal-50 dark:bg-teal-900/30" : "bg-rose-50 dark:bg-rose-900/30"}
                shadowColor={stats.accuracy > 90 ? "border-teal-100 dark:border-teal-900/30" : "border-rose-100 dark:border-rose-900/30"}
            />
            <StatCard 
                title="Streak" 
                value={stats.longestStreak} 
                subtitle="Max"
                icon={Flame} 
                colorClass="text-orange-500 dark:text-orange-400" 
                bgClass="bg-orange-50 dark:bg-orange-900/30"
                shadowColor="border-orange-100 dark:border-orange-900/30"
            />
            <StatCard 
                title="Output" 
                value={cpm} 
                subtitle="CPM"
                icon={Keyboard} 
                colorClass="text-purple-600 dark:text-purple-400" 
                bgClass="bg-purple-50 dark:bg-purple-900/30"
                shadowColor="border-purple-100 dark:border-purple-900/30"
            />
            <StatCard 
                title="Errors" 
                value={`${errorRate}%`} 
                subtitle="Rate"
                icon={AlertCircle} 
                colorClass={stats.incorrectChars === 0 ? "text-slate-400 dark:text-slate-400" : "text-rose-500"} 
                bgClass={stats.incorrectChars === 0 ? "bg-slate-50 dark:bg-slate-800/50" : "bg-rose-50 dark:bg-rose-900/30"}
            />
            <StatCard 
                title="Typed" 
                value={stats.totalChars} 
                subtitle="Chars"
                icon={Type} 
                colorClass="text-blue-600 dark:text-blue-400" 
                bgClass="bg-blue-50 dark:bg-blue-900/30"
                shadowColor="border-blue-100 dark:border-blue-900/30"
            />
            <StatCard 
                title="Time" 
                value={formatTime(durationSeconds)}
                subtitle="Total"
                icon={Clock} 
                colorClass="text-cyan-600 dark:text-cyan-400" 
                bgClass="bg-cyan-50 dark:bg-cyan-900/30"
                shadowColor="border-cyan-100 dark:border-cyan-900/30"
            />
            <StatCard 
                title="Progress" 
                value={`${progressPercent}%`}
                subtitle="Done"
                icon={PieChart} 
                colorClass="text-emerald-600 dark:text-emerald-400" 
                bgClass="bg-emerald-50 dark:bg-emerald-900/30"
                shadowColor="border-emerald-100 dark:border-emerald-900/30"
            />
        </div>
    </div>
  );
};
