import React from 'react';
import { Clock, Play, CheckCircle, BookOpen, Brain } from 'lucide-react';
import { Lesson } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  onStart: (lessonId: string) => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onStart }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-600 bg-green-100';
      case 'intermediate':
        return 'text-yellow-600 bg-yellow-100';
      case 'advanced':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
              {lesson.difficulty}
            </span>
            <span className="text-sm text-gray-500">{lesson.category}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{lesson.title}</h3>
        </div>
        {lesson.completed ? (
          <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
        ) : (
          <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
        )}
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{lesson.content}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{lesson.duration} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4" />
            <span>Interactive</span>
          </div>
          <div className="flex items-center space-x-1">
            <Brain className="w-4 h-4" />
            <span>AI-Curated</span>
          </div>
        </div>

        {!lesson.completed && (
          <button
            onClick={() => onStart(lesson.id)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 group-hover:scale-105 transform transition-transform"
          >
            <Play className="w-4 h-4" />
            <span>Start</span>
          </button>
        )}
      </div>

      {lesson.completed && lesson.dateCompleted && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Completed on {lesson.dateCompleted.toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default LessonCard;