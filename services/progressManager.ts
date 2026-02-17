
import { UserProgress, LessonResult, Badge } from '../types';
import { BADGES, CURRICULUM } from '../data/curriculum';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

const STORAGE_KEY = 'typing_master_progress';

// CORRECT STARTING LESSON ID
const INITIAL_LESSON_ID = 'l_fj_p1';

const DEFAULT_PROGRESS: UserProgress = {
  unlockedLessons: [INITIAL_LESSON_ID], 
  completedLessons: {},
  earnedBadges: [],
  totalPlayTime: 0,
  lessonsCompleted: 0,
  bestWpm: 0,
  currentStreak: 0,
  lastLoginDate: new Date().toISOString().split('T')[0],
  realWorldProgress: {}
};

export const progressManager = {
  load: (): UserProgress => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        
        // --- MIGRATION FIX: Ensure first lesson is always unlocked ---
        if (!parsed.unlockedLessons || parsed.unlockedLessons.length === 0 || (parsed.unlockedLessons.includes('l_home_1') && !parsed.unlockedLessons.includes(INITIAL_LESSON_ID))) {
             if (!parsed.unlockedLessons) parsed.unlockedLessons = [];
             if (!parsed.unlockedLessons.includes(INITIAL_LESSON_ID)) {
                 parsed.unlockedLessons.push(INITIAL_LESSON_ID);
             }
        }
        
        // Ensure totalPlayTime exists for migrated data
        if (typeof parsed.totalPlayTime !== 'number') {
            parsed.totalPlayTime = 0;
        }

        // Ensure realWorldProgress exists
        if (!parsed.realWorldProgress) {
            parsed.realWorldProgress = {};
        }
        
        return { ...DEFAULT_PROGRESS, ...parsed };
      }
    } catch (e) {
      console.error("Failed to load progress", e);
    }
    return DEFAULT_PROGRESS;
  },

  // Manual save method - to be called ONLY when user is logged in via App.tsx
  save: (progress: UserProgress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  },

  // --- CLOUD SYNC METHODS ---
  syncWithCloud: async (userId: string): Promise<UserProgress> => {
      // Load current local state (which might be empty or valid)
      const localProgress = progressManager.load();
      const userRef = doc(db, 'users', userId);
      
      try {
          const docSnap = await getDoc(userRef);
          
          if (docSnap.exists()) {
              // Cloud data exists. Merge it.
              const cloudData = docSnap.data() as UserProgress;
              
              // Basic merge logic (Union of unlocked lessons)
              const mergedLessons = Array.from(new Set([...cloudData.unlockedLessons, ...(localProgress.unlockedLessons || [])]));
              const mergedBadges = Array.from(new Set([...cloudData.earnedBadges, ...(localProgress.earnedBadges || [])]));
              
              // For completed lessons, take best of both
              const mergedCompleted = { ...cloudData.completedLessons };
              Object.keys(localProgress.completedLessons || {}).forEach(k => {
                  if (!mergedCompleted[k] || localProgress.completedLessons[k].wpm > mergedCompleted[k].wpm) {
                      mergedCompleted[k] = localProgress.completedLessons[k];
                  }
              });

              // Real World merge
              const mergedRealWorld = { ...cloudData.realWorldProgress };
              if (localProgress.realWorldProgress) {
                  Object.keys(localProgress.realWorldProgress).forEach(k => {
                      const localRW = localProgress.realWorldProgress![k];
                      const cloudRW = mergedRealWorld[k];
                      if (!cloudRW || localRW.cursorIndex > cloudRW.cursorIndex) {
                          mergedRealWorld[k] = localRW;
                      }
                  });
              }

              const mergedProgress: UserProgress = {
                  ...cloudData,
                  unlockedLessons: mergedLessons,
                  completedLessons: mergedCompleted,
                  earnedBadges: mergedBadges,
                  lessonsCompleted: Object.keys(mergedCompleted).length,
                  bestWpm: Math.max(cloudData.bestWpm || 0, localProgress.bestWpm || 0),
                  totalPlayTime: Math.max(cloudData.totalPlayTime || 0, localProgress.totalPlayTime || 0),
                  realWorldProgress: mergedRealWorld
              };
              
              // Save merged back to Local cache AND Cloud
              progressManager.save(mergedProgress);
              await setDoc(userRef, mergedProgress);
              
              return mergedProgress;
          } else {
              // No cloud data -> Initialize cloud with current local (if valid) or default
              await setDoc(userRef, localProgress);
              return localProgress;
          }
      } catch (error) {
          console.error("Error syncing with cloud:", error);
          return localProgress;
      }
  },

  saveToCloud: async (userId: string, progress: UserProgress) => {
      try {
          const userRef = doc(db, 'users', userId);
          await setDoc(userRef, progress, { merge: true });
          // Also update local cache for smooth experience during active session
          progressManager.save(progress);
      } catch (error) {
          console.error("Error saving to cloud:", error);
      }
  },

  // --- REAL WORLD DATA HELPER ---
  updateRealWorldProgress: (articleId: string, input: string, cursorIndex: number) => {
      const progress = progressManager.load();
      if (!progress.realWorldProgress) progress.realWorldProgress = {};
      
      progress.realWorldProgress[articleId] = { input, cursorIndex };
      // Note: We return the object; App.tsx is responsible for saving based on auth status
      return progress; 
  },

  getRealWorldProgress: (articleId: string) => {
      const progress = progressManager.load();
      return progress.realWorldProgress?.[articleId] || null;
  },

  manualUnlock: (lessonId: string): UserProgress => {
    const progress = progressManager.load();
    if (!progress.unlockedLessons.includes(lessonId)) {
        progress.unlockedLessons.push(lessonId);
    }
    // Return modified object, no saving
    return progress;
  },

  calculateStars: (wpm: number, accuracy: number, targetWpm: number, targetAcc: number): number => {
    let stars = 0;
    if (accuracy >= targetAcc - 10) stars++; 
    if (accuracy >= targetAcc) stars++; 
    if (wpm >= targetWpm * 0.5) stars++; 
    if (wpm >= targetWpm * 0.8) stars++; 
    if (wpm >= targetWpm && accuracy >= targetAcc) stars++; 
    return stars;
  },

  completeLesson: (lessonId: string, result: LessonResult, durationSeconds: number = 0): { newBadges: Badge[], unlockedNext: boolean, nextLessonId: string | null, updatedProgress: UserProgress } => {
    const progress = progressManager.load();
    const previousResult = progress.completedLessons[lessonId];
    
    // Update stats
    progress.completedLessons[lessonId] = {
      stars: Math.max(previousResult?.stars || 0, result.stars),
      wpm: Math.max(previousResult?.wpm || 0, result.wpm),
      accuracy: Math.max(previousResult?.accuracy || 0, result.accuracy),
      timestamp: Date.now()
    };
    
    // Update total play time
    progress.totalPlayTime = (progress.totalPlayTime || 0) + durationSeconds;
    
    if (!previousResult) {
        progress.lessonsCompleted++;
    }

    progress.bestWpm = Math.max(progress.bestWpm, result.wpm);
    
    // Streak logic
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastLoginDate !== today) {
        const lastDate = new Date(progress.lastLoginDate);
        const diffTime = Math.abs(new Date().getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        
        if (diffDays <= 2) { 
             progress.currentStreak++;
        } else {
             progress.currentStreak = 1;
        }
        progress.lastLoginDate = today;
    }

    // Unlock logic
    let unlockedNext = false;
    let nextLessonId: string | null = null;
    let found = false;

    for (let s = 0; s < CURRICULUM.length; s++) {
        const section = CURRICULUM[s];
        for (let i = 0; i < section.lessons.length; i++) {
            if (section.lessons[i].id === lessonId) {
                if (i + 1 < section.lessons.length) {
                    nextLessonId = section.lessons[i + 1].id;
                } else if (s + 1 < CURRICULUM.length) {
                    nextLessonId = CURRICULUM[s + 1].lessons[0].id;
                }

                if (nextLessonId && !progress.unlockedLessons.includes(nextLessonId)) {
                    progress.unlockedLessons.push(nextLessonId);
                    unlockedNext = true;
                }
                found = true;
                break;
            }
        }
        if (found) break;
    }

    // Badge Logic
    const newBadges: Badge[] = [];
    BADGES.forEach(badge => {
        if (!progress.earnedBadges.includes(badge.id)) {
            if (badge.condition(progress)) {
                progress.earnedBadges.push(badge.id);
                newBadges.push(badge);
            }
        }
    });

    // Return the updated state object purely. Caller handles persistence.
    return { newBadges, unlockedNext, nextLessonId, updatedProgress: progress };
  },

  handlePlacementResult: (wpm: number): { unlockedCount: number, updatedProgress: UserProgress } => {
      const progress = progressManager.load();
      const unlocked: string[] = [INITIAL_LESSON_ID];

      if (wpm > 10) unlocked.push('l_fj_p2', 'l_fj_p3');
      if (wpm > 20) unlocked.push('l_dk_p1', 'l_dk_p2', 'l_dk_p3');
      if (wpm > 30) unlocked.push('l_sl_p1', 'l_sl_p2');
      if (wpm > 40) unlocked.push('l_sl_p3', 'l_a_p1', 'l_a_p2');

      unlocked.forEach(id => {
          if (!progress.unlockedLessons.includes(id)) {
              progress.unlockedLessons.push(id);
          }
      });
      
      progress.bestWpm = Math.max(progress.bestWpm, wpm);
      
      return { unlockedCount: unlocked.length, updatedProgress: progress };
  }
};
