import React from 'react';
import { ChevronRight, BookOpen } from 'lucide-react';
import { SkillCategory } from '../types';

interface SkillSelectorProps {
  categories: SkillCategory[];
}

const SkillSelector: React.FC<SkillSelectorProps> = ({ categories }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <BookOpen className="w-6 h-6 mr-2 text-purple-600" />
          Learning Paths
        </h2>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const completionPercentage = Math.round((category.completedLessons / category.totalLessons) * 100);
          
          return (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <div className={`${category.color} p-6 text-white relative`}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-20 rounded-full -mr-10 -mt-10"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{category.icon}</span>
                    <ChevronRight className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                  <p className="text-sm opacity-90 mb-4 line-clamp-2">{category.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{category.completedLessons}/{category.totalLessons}</span>
                    </div>
                    
                    <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
                      <div
                        className="bg-white rounded-full h-2 transition-all duration-500 ease-out"
                        style={{ width: `${completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillSelector;