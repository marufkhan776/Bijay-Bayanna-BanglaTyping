import React, { useMemo } from 'react';
import { UserProgress, LessonResult } from '../types';
import { Activity, Target, Zap, Clock, Calendar, TrendingUp, Timer, Star, Award, BarChart2, Shield } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import clsx from 'clsx';

interface DashboardProps {
  progress: UserProgress;
  onNavigate: (view: 'lessons') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ progress, onNavigate }) => {
  
  // Calculate Avg Accuracy & WPM
  const completedLessonsList = Object.values(progress.completedLessons) as LessonResult[];
  const avgAccuracy = completedLessonsList.length > 0
    ? Math.round(completedLessonsList.reduce((acc, l) => acc + l.accuracy, 0) / completedLessonsList.length)
    : 0;

  const avgWpm = completedLessonsList.length > 0
    ? Math.round(completedLessonsList.reduce((acc, l) => acc + l.wpm, 0) / completedLessonsList.length)
    : 0;

  const totalStars = completedLessonsList.reduce((acc, l) => acc + l.stars, 0);
  const badgesCount = progress.earnedBadges.length;

  // Recent Activity - Sorted Robustly
  const recentLessons = useMemo(() => {
      return Object.keys(progress.completedLessons)
        .map(k => ({ id: k, ...progress.completedLessons[k] }))
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
        .slice(0, 5);
  }, [progress.completedLessons]);

  // Dynamic Chart Scaling
  const maxChartWpm = useMemo(() => {
      if (recentLessons.length === 0) return 60; // Default scale
      const maxInSet = Math.max(...recentLessons.map(l => l.wpm));
      return Math.max(40, Math.ceil(maxInSet / 10) * 10); // Round up to nearest 10, min 40
  }, [recentLessons]);
  
  // Calculate Difficulty Stats
  const difficultyStats = useMemo(() => {
    const stats = {
      beginner: { total: 0, completed: 0, earnedStars: 0 },
      intermediate: { total: 0, completed: 0, earnedStars: 0 },
      advanced: { total: 0, completed: 0, earnedStars: 0 }
    };

    CURRICULUM.forEach(section => {
      section.lessons.forEach(lesson => {
         const diff = lesson.difficulty;
         if (stats[diff]) {
           stats[diff].total++;
           if (progress.completedLessons[lesson.id]) {
             stats[diff].completed++;
             stats[diff].earnedStars += progress.completedLessons[lesson.id].stars;
           }
         }
      });
    });
    return stats;
  }, [progress.completedLessons]);

  // Accuracy Distribution
  const accDistribution = useMemo(() => {
    const dist = { perfect: 0, excellent: 0, good: 0, fair: 0 };
    completedLessonsList.forEach(l => {
      if (l.accuracy === 100) dist.perfect++;
      else if (l.accuracy >= 98) dist.excellent++;
      else if (l.accuracy >= 90) dist.good++;
      else dist.fair++;
    });
    return dist;
  }, [completedLessonsList]);
  
  const formatTotalTime = (seconds: number) => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      if (hours > 0) return `${hours}h ${minutes}m`;
      return `${minutes}m`;
  };

  const StatBox = ({ title, value, icon: Icon, gradient, delay, subValue }: any) => (
      <div 
        className={clsx(
            "relative overflow-hidden rounded-3xl p-6 shadow-lg border border-white/10 group transition-all duration-300 hover:scale-[1.02]",
            gradient
        )}
        style={{ animationDelay: `${delay}ms` }}
      >
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-2 -translate-y-2 group-hover:scale-110 transition-transform">
              <Icon size={80} />
          </div>
          
          <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 text-white shadow-inner border border-white/20">
                  <Icon size={24} />
              </div>
              <p className="text-white/70 font-medium mb-1 text-sm uppercase tracking-wide">{title}</p>
              <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{value}</h3>
              {subValue && <p className="text-white/60 text-xs mt-1 font-medium">{subValue}</p>}
          </div>
      </div>
  );

  const ProgressItem = ({ label, current, total, color }: any) => {
    const percent = total > 0 ? Math.round((current / total) * 100) : 0;
    return (
      <div className="mb-4">
        <div className="flex justify-between items-end mb-1">
          <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">{label}</span>
          <span className="text-xs font-bold text-slate-400">{current}/{total}</span>
        </div>
        <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
           <div className={clsx("h-full rounded-full transition-all duration-700", color)} style={{ width: `${percent}%` }}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-8 space-y-8 pb-20">
       <header className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
           <div>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-2 tracking-tight">Dashboard</h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg">Your comprehensive training analytics.</p>
           </div>
           <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 shadow-sm flex items-center gap-2">
               <Calendar size={16} className="text-blue-500" />
               Today: {new Date().toLocaleDateString()}
           </div>
       </header>

       {/* Top Row Stats */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
           <StatBox 
              title="Best Speed" 
              value={`${Math.round(progress.bestWpm)}`} 
              subValue="WPM (Words Per Minute)"
              icon={Zap} 
              gradient="bg-gradient-to-br from-blue-500 to-blue-600" 
              delay="0"
            />
            <StatBox 
              title="Avg Speed" 
              value={`${avgWpm}`} 
              subValue="All time average"
              icon={Activity} 
              gradient="bg-gradient-to-br from-indigo-500 to-indigo-600" 
              delay="50"
            />
            <StatBox 
              title="Avg Accuracy" 
              value={`${avgAccuracy}%`} 
              subValue="Precision rate"
              icon={Target} 
              gradient="bg-gradient-to-br from-rose-500 to-rose-600" 
              delay="75"
            />
             <StatBox 
              title="Total Stars" 
              value={totalStars} 
              subValue="Mastery Points"
              icon={Star} 
              gradient="bg-gradient-to-br from-amber-400 to-orange-500" 
              delay="100"
            />
            <StatBox 
              title="Active Time" 
              value={formatTotalTime(progress.totalPlayTime || 0)} 
              subValue="Time spent practicing"
              icon={Timer} 
              gradient="bg-gradient-to-br from-emerald-500 to-teal-600" 
              delay="150"
            />
       </div>
       
       {/* Secondary Row Stats */}
       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/20 text-purple-600 rounded-2xl">
                    <Award size={24} />
                </div>
                <div>
                    <div className="text-3xl font-bold text-slate-800 dark:text-white">{badgesCount}</div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Badges Earned</div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="p-4 bg-rose-100 dark:bg-rose-900/20 text-rose-600 rounded-2xl">
                    <TrendingUp size={24} />
                </div>
                <div>
                    <div className="text-3xl font-bold text-slate-800 dark:text-white">{progress.currentStreak}</div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Day Streak</div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/20 text-sky-600 rounded-2xl">
                    <Shield size={24} />
                </div>
                <div>
                    <div className="text-3xl font-bold text-slate-800 dark:text-white">{progress.lessonsCompleted}</div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Lessons Finished</div>
                </div>
            </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Level Progress */}
          <div className="glass-card rounded-3xl p-8 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
               <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                  <BarChart2 size={22} className="text-blue-500" />
                  Level Progress
              </h3>
              <div className="space-y-6">
                  <ProgressItem 
                    label="Beginner" 
                    current={difficultyStats.beginner.completed} 
                    total={difficultyStats.beginner.total} 
                    color="bg-emerald-500" 
                  />
                  <ProgressItem 
                    label="Intermediate" 
                    current={difficultyStats.intermediate.completed} 
                    total={difficultyStats.intermediate.total} 
                    color="bg-blue-500" 
                  />
                  <ProgressItem 
                    label="Advanced" 
                    current={difficultyStats.advanced.completed} 
                    total={difficultyStats.advanced.total} 
                    color="bg-purple-500" 
                  />
              </div>
          </div>

          {/* Accuracy Breakdown */}
          <div className="glass-card rounded-3xl p-8 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
               <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                  <Target size={22} className="text-rose-500" />
                  Accuracy Breakdown
              </h3>
              <div className="space-y-4">
                   <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                       <span className="font-bold text-slate-600 dark:text-slate-300">Perfect (100%)</span>
                       <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-lg text-sm font-bold">{accDistribution.perfect}</span>
                   </div>
                   <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                       <span className="font-bold text-slate-600 dark:text-slate-300">Excellent (98%+)</span>
                       <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-lg text-sm font-bold">{accDistribution.excellent}</span>
                   </div>
                   <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                       <span className="font-bold text-slate-600 dark:text-slate-300">Good (90%+)</span>
                       <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-lg text-sm font-bold">{accDistribution.good}</span>
                   </div>
                   <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                       <span className="font-bold text-slate-600 dark:text-slate-300">Needs Work (&lt;90%)</span>
                       <span className="bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 px-2 py-0.5 rounded-lg text-sm font-bold">{accDistribution.fair}</span>
                   </div>
              </div>
          </div>
          
          {/* Trend Chart (Fixed) */}
          <div className="glass-card rounded-3xl p-8 bg-gradient-to-b from-slate-900 to-slate-950 text-white flex flex-col relative overflow-hidden min-h-[340px]">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
               
               <div className="relative z-10 mb-6">
                   <h3 className="text-xl font-bold text-white mb-1">Trend</h3>
                   <p className="text-slate-400 text-sm">Last 5 WPM Performance</p>
               </div>
               
               <div className="flex-grow flex items-end justify-between gap-4 relative z-10 pb-2">
                   {recentLessons.length > 0 ? (
                       // Clone array before reversing to avoid mutating original
                       [...recentLessons].reverse().map((l, i) => {
                           const percentage = (l.wpm / maxChartWpm) * 100;
                           // Ensure min-height of 6% so empty/low bars are still visible clickable targets
                           const barHeight = Math.max(6, percentage);
                           
                           return (
                               <div key={l.id} className="flex flex-col items-center gap-3 flex-1 group h-full justify-end">
                                   {/* Floating Value Tooltip */}
                                   <div className="mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex flex-col items-center bg-slate-800 px-3 py-1.5 rounded-lg shadow-xl border border-slate-700 absolute bottom-[220px]">
                                       <span className="text-lg font-black text-white">{Math.round(l.wpm)}</span>
                                       <span className="text-[9px] text-blue-300 font-bold uppercase tracking-wide">WPM</span>
                                       {/* Tooltip Arrow */}
                                       <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-800 rotate-45 border-r border-b border-slate-700"></div>
                                   </div>
                                   
                                   {/* The Bar */}
                                   <div className="w-full relative h-[180px] flex items-end bg-slate-800/30 rounded-xl overflow-hidden">
                                        <div 
                                            className={clsx(
                                                "w-full rounded-xl relative transition-all duration-1000 ease-out group-hover:brightness-110",
                                                "bg-gradient-to-t from-blue-600 via-blue-500 to-cyan-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                            )}
                                            style={{ height: `${barHeight}%` }}
                                        >
                                            {/* Shine effect */}
                                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/60"></div>
                                        </div>
                                   </div>

                                   {/* X-Axis Label */}
                                   <div className="text-center mt-1">
                                       <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 border border-slate-700 group-hover:border-blue-500 group-hover:text-blue-400 transition-colors">
                                           {i + 1}
                                       </div>
                                   </div>
                               </div>
                           );
                       })
                   ) : (
                       <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 gap-4 opacity-50">
                           <BarChart2 size={48} />
                           <p className="text-sm font-medium">Complete a lesson to see trend</p>
                       </div>
                   )}
               </div>
          </div>
       </div>

       {/* Recent Activity List */}
       <div className="glass-card rounded-3xl p-8 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                  <Clock size={22} className="text-blue-500" />
                  Recent Sessions
              </h3>
              <div className="space-y-3">
                  {recentLessons.length > 0 ? recentLessons.map((l) => (
                      <div key={l.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                          <div className="mb-2 sm:mb-0">
                              <div className="font-bold text-slate-700 dark:text-slate-200 text-lg">{l.id.split('_').slice(1).join(' ').toUpperCase()}</div>
                              <div className="text-xs text-slate-400 font-medium">
                                {l.timestamp ? (
                                    <>
                                        {new Date(l.timestamp).toLocaleDateString()} • {new Date(l.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </>
                                ) : 'Unknown Date'}
                              </div>
                          </div>
                          <div className="flex gap-4">
                              <div className="flex flex-col items-end">
                                  <span className="text-[10px] text-slate-400 uppercase font-bold">Speed</span>
                                  <span className="text-lg font-mono font-bold text-blue-600 dark:text-blue-400">{Math.round(l.wpm)}</span>
                              </div>
                              <div className="w-px bg-slate-200 dark:bg-slate-700"></div>
                              <div className="flex flex-col items-end">
                                  <span className="text-[10px] text-slate-400 uppercase font-bold">Acc</span>
                                  <span className={clsx("text-lg font-mono font-bold", l.accuracy >= 95 ? "text-emerald-500" : "text-amber-500")}>
                                      {Math.round(l.accuracy)}%
                                  </span>
                              </div>
                              <div className="w-px bg-slate-200 dark:bg-slate-700"></div>
                               <div className="flex flex-col items-end">
                                  <span className="text-[10px] text-slate-400 uppercase font-bold">Stars</span>
                                  <div className="flex gap-0.5">
                                    {[...Array(l.stars)].map((_, i) => <Star key={i} size={12} className="fill-amber-400 text-amber-400" />)}
                                  </div>
                              </div>
                          </div>
                      </div>
                  )) : (
                      <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                          <p className="text-slate-400">No activity recorded yet.</p>
                          <button 
                            onClick={() => onNavigate('lessons')}
                            className="mt-4 text-blue-500 font-bold text-sm hover:underline"
                          >
                            Start your first lesson
                          </button>
                      </div>
                  )}
              </div>
          </div>
    </div>
  );
};