import React from 'react';
import { BADGES } from '../data/curriculum';
import { UserProgress } from '../types';
import { Lock } from 'lucide-react';
import clsx from 'clsx';

interface BadgesProps {
  progress: UserProgress;
}

export const Badges: React.FC<BadgesProps> = ({ progress }) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-8">
        <header className="mb-8 text-center sm:text-left">
           <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Achievements</h1>
           <p className="text-slate-500 dark:text-slate-400">Earn badges by mastering lessons and hitting milestones.</p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {BADGES.map((badge) => {
                const isEarned = progress.earnedBadges.includes(badge.id);
                const Icon = badge.icon;

                return (
                    <div 
                        key={badge.id}
                        className={clsx(
                            "flex flex-col items-center text-center p-6 rounded-2xl border transition-all",
                            isEarned 
                                ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:scale-105" 
                                : "bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 opacity-60 grayscale"
                        )}
                    >
                        <div className={clsx(
                            "w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white shadow-sm",
                            isEarned ? "bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-900" : "bg-slate-200 dark:bg-slate-800"
                        )}>
                            {isEarned 
                                ? <Icon size={32} className={badge.color} /> 
                                : <Lock size={24} className="text-slate-400" />
                            }
                        </div>
                        <h3 className={clsx("font-bold mb-1", isEarned ? "text-slate-800 dark:text-white" : "text-slate-400")}>{badge.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{badge.description}</p>
                        
                        {isEarned && (
                            <span className="mt-3 text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                                Unlocked
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    </div>
  );
};
