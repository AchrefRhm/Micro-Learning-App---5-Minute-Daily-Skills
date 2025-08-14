import { useState, useEffect } from 'react';
import { UserProgress } from '../types';
import { userProgress as initialProgress } from '../data/mockData';

export const useProgress = () => {
  const [progress, setProgress] = useState<UserProgress>(initialProgress);

  const updateProgress = (updates: Partial<UserProgress>) => {
    setProgress(prev => ({ ...prev, ...updates }));
  };

  const completeLesson = (category: string) => {
    setProgress(prev => ({
      ...prev,
      completedLessons: prev.completedLessons + 1,
      currentStreak: prev.currentStreak + 1,
      skillLevels: {
        ...prev.skillLevels,
        [category]: (prev.skillLevels[category] || 0) + 1
      }
    }));
  };

  const calculateCompletionPercentage = () => {
    return Math.round((progress.completedLessons / progress.totalLessons) * 100);
  };

  return {
    progress,
    updateProgress,
    completeLesson,
    completionPercentage: calculateCompletionPercentage()
  };
};