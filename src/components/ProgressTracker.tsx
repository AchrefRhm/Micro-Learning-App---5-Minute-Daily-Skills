import React from 'react';
import { Calendar, Clock, Target, TrendingUp } from 'lucide-react';
import { UserProgress } from '../types';

interface ProgressTrackerProps {
  progress: UserProgress;
  completionPercentage: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ progress, completionPercentage }) => {
  const getDaysInMonth = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth();
    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const hasActivity = Math.random() > 0.3; // Simulate activity
      const isToday = i === new Date().getDate();
      days.push({
        day: i,
        hasActivity,
        isToday
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
          Learning Progress
        </h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>January 2025</span>
        </div>
      </div>

      {/* Progress Circle */}
      <div className="flex items-center justify-center mb-8">
        <div className="relative w-32 h-32">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - completionPercentage / 100)}`}
              className="text-blue-600 transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{completionPercentage}%</div>
              <div className="text-xs text-gray-500">Complete</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 rounded-xl">
          <div className="text-2xl font-bold text-blue-600">{progress.completedLessons}</div>
          <div className="text-sm text-gray-600">Lessons Done</div>
        </div>
        <div className="text-center p-4 bg-orange-50 rounded-xl">
          <div className="text-2xl font-bold text-orange-600">{progress.currentStreak}</div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-xl">
          <div className="text-2xl font-bold text-green-600">{progress.longestStreak}</div>
          <div className="text-sm text-gray-600">Best Streak</div>
        </div>
      </div>

      {/* Activity Calendar */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Activity This Month</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-xs text-gray-400 text-center font-medium py-1">
              {day}
            </div>
          ))}
          {calendarDays.map((dayData) => (
            <div
              key={dayData.day}
              className={`
                aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-200 hover:scale-110
                ${dayData.isToday 
                  ? 'bg-blue-600 text-white ring-2 ring-blue-200' 
                  : dayData.hasActivity 
                    ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }
              `}
            >
              {dayData.day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;