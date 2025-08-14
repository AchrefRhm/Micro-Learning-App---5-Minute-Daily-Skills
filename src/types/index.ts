export interface Lesson {
  id: string;
  title: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  content: string;
  explanation: string;
  completed: boolean;
  dateCompleted?: Date;
}

export interface Quiz {
  id: string;
  lessonId: string;
  questions: Question[];
  adaptiveDifficulty: number;
  completed: boolean;
  score?: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: number;
}

export interface UserProgress {
  totalLessons: number;
  completedLessons: number;
  currentStreak: number;
  longestStreak: number;
  skillLevels: Record<string, number>;
  achievements: Achievement[];
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  dateUnlocked?: Date;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  totalLessons: number;
  completedLessons: number;
}