import React from 'react';
import { User, Award, Brain, Settings } from 'lucide-react';
import { UserProgress } from '../types';

interface ProfileCardProps {
  progress: UserProgress;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ progress }) => {
  const getLevelFromSkills = () => {
    const totalSkillPoints = Object.values(progress.skillLevels).reduce((sum, level) => sum + level, 0);
    return Math.floor(totalSkillPoints / 5) + 1;
  };

  const getNextLevelProgress = () => {
    const totalSkillPoints = Object.values(progress.skillLevels).reduce((sum, level) => sum + level, 0);
    return (totalSkillPoints % 5) * 20;
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">Learning Profile</h3>
            <p className="text-sm opacity-80">Level {getLevelFromSkills()}</p>
          </div>
        </div>
        <Settings className="w-5 h-5 opacity-70 cursor-pointer hover:opacity-100 transition-opacity" />
      </div>

      {/* Level Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span>Level Progress</span>
          <span>{getNextLevelProgress()}%</span>
        </div>
        <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
          <div
            className="bg-white rounded-full h-2 transition-all duration-500"
            style={{ width: `${getNextLevelProgress()}%` }}
          ></div>
        </div>
      </div>

      {/* Learning Style */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <Brain className="w-4 h-4" />
          <span className="text-sm font-medium">Learning Style</span>
        </div>
        <div className="bg-white bg-opacity-20 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm capitalize">{progress.learningStyle}</span>
            <div className="ml-auto">
              {progress.learningStyle === 'visual' && <span>👁️</span>}
              {progress.learningStyle === 'auditory' && <span>👂</span>}
              {progress.learningStyle === 'kinesthetic' && <span>✋</span>}
              {progress.learningStyle === 'reading' && <span>📖</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Top Skills */}
      <div>
        <div className="flex items-center space-x-2 mb-3">
          <Award className="w-4 h-4" />
          <span className="text-sm font-medium">Top Skills</span>
        </div>
        <div className="space-y-2">
          {Object.entries(progress.skillLevels)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3)
            .map(([skill, level]) => (
              <div key={skill} className="flex items-center justify-between">
                <span className="text-sm capitalize">{skill}</span>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < level ? 'bg-white' : 'bg-white bg-opacity-30'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs">Lv.{level}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;