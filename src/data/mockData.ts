import { Lesson, Quiz, UserProgress, Achievement, SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    description: 'Learn coding fundamentals and advanced concepts',
    icon: '💻',
    color: 'bg-gradient-to-br from-blue-500 to-blue-700',
    totalLessons: 50,
    completedLessons: 12
  },
  {
    id: 'design',
    name: 'Design',
    description: 'Master visual design principles and tools',
    icon: '🎨',
    color: 'bg-gradient-to-br from-purple-500 to-purple-700',
    totalLessons: 40,
    completedLessons: 8
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Develop entrepreneurship and management skills',
    icon: '📊',
    color: 'bg-gradient-to-br from-green-500 to-green-700',
    totalLessons: 45,
    completedLessons: 15
  },
  {
    id: 'languages',
    name: 'Languages',
    description: 'Learn new languages with interactive lessons',
    icon: '🌍',
    color: 'bg-gradient-to-br from-orange-500 to-orange-700',
    totalLessons: 60,
    completedLessons: 20
  },
  {
    id: 'productivity',
    name: 'Productivity',
    description: 'Boost efficiency with proven techniques',
    icon: '⚡',
    color: 'bg-gradient-to-br from-yellow-500 to-yellow-700',
    totalLessons: 30,
    completedLessons: 7
  },
  {
    id: 'health',
    name: 'Health & Wellness',
    description: 'Improve physical and mental well-being',
    icon: '🌱',
    color: 'bg-gradient-to-br from-teal-500 to-teal-700',
    totalLessons: 35,
    completedLessons: 10
  }
];

export const todayLessons: Lesson[] = [
  {
    id: '1',
    title: 'Introduction to React Hooks',
    category: 'Programming',
    difficulty: 'intermediate',
    duration: 5,
    content: 'React Hooks revolutionized how we write React components by allowing us to use state and lifecycle features in functional components.',
    explanation: 'Hooks like useState and useEffect provide a more intuitive way to manage component state and side effects, making your code cleaner and more reusable.',
    completed: false
  },
  {
    id: '2',
    title: 'Color Theory Basics',
    category: 'Design',
    difficulty: 'beginner',
    duration: 4,
    content: 'Understanding color relationships is fundamental to creating visually appealing designs that communicate effectively.',
    explanation: 'The color wheel helps us understand complementary, analogous, and triadic color schemes that create harmony and contrast in your designs.',
    completed: false
  },
  {
    id: '3',
    title: 'Time Blocking Technique',
    category: 'Productivity',
    difficulty: 'beginner',
    duration: 5,
    content: 'Time blocking involves scheduling specific time slots for different activities, helping you maintain focus and avoid multitasking.',
    explanation: 'By dedicating focused time blocks to specific tasks, you can improve productivity and reduce the mental overhead of task switching.',
    completed: true,
    dateCompleted: new Date('2024-01-15')
  }
];

export const userProgress: UserProgress = {
  totalLessons: 260,
  completedLessons: 72,
  currentStreak: 12,
  longestStreak: 28,
  skillLevels: {
    programming: 3,
    design: 2,
    business: 4,
    languages: 1,
    productivity: 3,
    health: 2
  },
  achievements: [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first lesson',
      icon: '🎯',
      unlocked: true,
      dateUnlocked: new Date('2024-01-01')
    },
    {
      id: '2',
      title: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      unlocked: true,
      dateUnlocked: new Date('2024-01-08')
    },
    {
      id: '3',
      title: 'Knowledge Seeker',
      description: 'Complete 50 lessons',
      icon: '📚',
      unlocked: true,
      dateUnlocked: new Date('2024-01-12')
    },
    {
      id: '4',
      title: 'Master Learner',
      description: 'Complete 100 lessons',
      icon: '🏆',
      unlocked: false
    }
  ],
  learningStyle: 'visual'
};

export const sampleQuiz: Quiz = {
  id: 'quiz-1',
  lessonId: '1',
  adaptiveDifficulty: 2,
  completed: false,
  questions: [
    {
      id: 'q1',
      text: 'What is the primary advantage of React Hooks?',
      options: [
        'They make components faster',
        'They allow state in functional components',
        'They replace all class components',
        'They improve SEO'
      ],
      correctAnswer: 1,
      explanation: 'React Hooks allow you to use state and lifecycle features in functional components, eliminating the need for class components in most cases.',
      difficulty: 2
    },
    {
      id: 'q2',
      text: 'Which Hook is used for managing component state?',
      options: ['useEffect', 'useState', 'useContext', 'useReducer'],
      correctAnswer: 1,
      explanation: 'useState is the fundamental Hook for managing component state in functional components.',
      difficulty: 1
    }
  ]
};