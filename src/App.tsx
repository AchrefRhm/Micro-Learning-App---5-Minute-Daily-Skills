import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import LessonCard from './components/LessonCard';
import LessonViewer from './components/LessonViewer';
import { useProgress } from './hooks/useProgress';
import { useLessons } from './hooks/useLessons';
import { skillCategories } from './data/mockData';
import { Play, BookOpen, Target } from 'lucide-react';

function App() {
  const { progress, completeLesson: updateProgress, completionPercentage } = useProgress();
  const { lessons, currentLesson, startLesson, completeLesson, setCurrentLesson, todaysLessons } = useLessons();
  const [view, setView] = useState<'dashboard' | 'lessons'>('dashboard');

  const handleStartLesson = (lessonId: string) => {
    startLesson(lessonId);
  };

  const handleCompleteLesson = (lessonId: string) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      completeLesson(lessonId);
      updateProgress(lesson.category.toLowerCase());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {view === 'dashboard' && (
        <>
          <Dashboard
            progress={progress}
            skillCategories={skillCategories}
            completionPercentage={completionPercentage}
          />
          
          {/* Today's Lessons Section */}
          <div className="max-w-7xl mx-auto p-4 md:p-6 mt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Target className="w-7 h-7 mr-3 text-blue-600" />
                  Today's Lessons
                </h2>
                <p className="text-gray-600 mt-1">Your personalized 5-minute learning sessions</p>
              </div>
              <button
                onClick={() => setView('lessons')}
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>View All</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {todaysLessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onStart={handleStartLesson}
                />
              ))}
            </div>

            {/* Quick Start Button */}
            <div className="text-center mt-8">
              <button
                onClick={() => {
                  const nextLesson = todaysLessons.find(l => !l.completed);
                  if (nextLesson) {
                    handleStartLesson(nextLesson.id);
                  }
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-3 mx-auto"
              >
                <Play className="w-5 h-5" />
                <span>Start Your 5-Minute Session</span>
              </button>
            </div>
          </div>
        </>
      )}

      {view === 'lessons' && (
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">All Lessons</h1>
            <button
              onClick={() => setView('dashboard')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Back to Dashboard
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onStart={handleStartLesson}
              />
            ))}
          </div>
        </div>
      )}

      {currentLesson && (
        <LessonViewer
          lesson={currentLesson}
          onClose={() => setCurrentLesson(null)}
          onComplete={handleCompleteLesson}
        />
      )}
    </div>
  );
}

export default App;