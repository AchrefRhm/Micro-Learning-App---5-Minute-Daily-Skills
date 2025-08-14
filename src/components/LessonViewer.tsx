import React, { useState } from 'react';
import { X, Volume2, VolumeX, CheckCircle, ArrowRight } from 'lucide-react';
import { Lesson } from '../types';
import QuizComponent from './QuizComponent';

interface LessonViewerProps {
  lesson: Lesson;
  onClose: () => void;
  onComplete: (lessonId: string) => void;
}

const LessonViewer: React.FC<LessonViewerProps> = ({ lesson, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<'lesson' | 'quiz'>('lesson');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStartQuiz = () => {
    setCurrentStep('quiz');
  };

  const handleQuizComplete = () => {
    onComplete(lesson.id);
  };

  // Simulate reading progress
  React.useEffect(() => {
    if (currentStep === 'lesson') {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      return () => clearInterval(timer);
    }
  }, [currentStep]);

  const simulateVoicePlayback = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would control TTS
    setTimeout(() => setIsPlaying(false), 3000);
  };

  if (currentStep === 'quiz') {
    return (
      <QuizComponent
        lesson={lesson}
        onComplete={handleQuizComplete}
        onBack={() => setCurrentStep('lesson')}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{lesson.title}</h2>
            <p className="text-sm text-gray-500">{lesson.category} • {lesson.duration} minutes</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 rounded-full h-2 transition-all duration-200"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {/* Voice Control */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <button
                onClick={simulateVoicePlayback}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isPlaying
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span className="text-sm">{isPlaying ? 'Playing...' : 'Listen'}</span>
              </button>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>AI-Adapted Content</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="prose max-w-none">
            <div className="bg-blue-50 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Today's Lesson</h3>
              <p className="text-blue-800 leading-relaxed">{lesson.content}</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                Key Insight
              </h3>
              <p className="text-gray-700 leading-relaxed">{lesson.explanation}</p>
            </div>

            {/* Interactive Elements */}
            <div className="mt-6 p-4 border-2 border-dashed border-blue-200 rounded-xl bg-blue-50">
              <h4 className="font-medium text-blue-900 mb-2">💡 Quick Tip</h4>
              <p className="text-sm text-blue-800">
                This lesson adapts to your {lesson.difficulty} level. The quiz will adjust based on your previous performance!
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>Progress: {progress}%</span>
              {progress === 100 && (
                <span className="text-green-600 font-medium">✓ Content Complete</span>
              )}
            </div>
            
            <button
              onClick={handleStartQuiz}
              disabled={progress < 100}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-all ${
                progress >= 100
                  ? 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>Take Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonViewer;