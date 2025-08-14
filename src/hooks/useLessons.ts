import { useState, useEffect } from 'react';
import { Lesson } from '../types';
import { todayLessons as initialLessons } from '../data/mockData';

export const useLessons = () => {
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);

  const startLesson = (lessonId: string) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      setCurrentLesson(lesson);
    }
  };

  const completeLesson = (lessonId: string) => {
    setLessons(prev => 
      prev.map(lesson => 
        lesson.id === lessonId 
          ? { ...lesson, completed: true, dateCompleted: new Date() }
          : lesson
      )
    );
    setCurrentLesson(null);
  };

  const getTodaysLessons = () => {
    return lessons.filter(lesson => !lesson.completed).slice(0, 3);
  };

  return {
    lessons,
    currentLesson,
    startLesson,
    completeLesson,
    setCurrentLesson,
    todaysLessons: getTodaysLessons()
  };
};