import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Brain, Target, ArrowRight } from 'lucide-react';
import { Lesson } from '../types';
import { sampleQuiz } from '../data/mockData';

interface QuizComponentProps {
  lesson: Lesson;
  onComplete: () => void;
  onBack: () => void;
}

const QuizComponent: React.FC<QuizComponentProps> = ({ lesson, onComplete, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = sampleQuiz.questions;
  const question = questions[currentQuestion];

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleFinish = () => {
    setQuizComplete(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const isCorrectAnswer = (questionIndex: number, answerIndex: number) => {
    return questions[questionIndex].correctAnswer === answerIndex;
  };

  const isSelectedAnswer = (answerIndex: number) => {
    return selectedAnswers[currentQuestion] === answerIndex;
  };

  if (quizComplete) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Lesson Complete!</h2>
          <p className="text-gray-600 mb-6">
            Great job! You've successfully completed "{lesson.title}". Your knowledge has been updated in your learning profile.
          </p>
          <div className="animate-pulse text-blue-600 font-medium">
            Updating your progress...
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Quiz Results</h2>
          </div>

          <div className="p-6">
            {/* Score Display */}
            <div className="text-center mb-6">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 ${
                score >= 80 ? 'bg-green-100' : score >= 60 ? 'bg-yellow-100' : 'bg-red-100'
              }`}>
                <span className={`text-2xl font-bold ${
                  score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {score}%
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {score >= 80 ? 'Excellent Work!' : score >= 60 ? 'Good Job!' : 'Keep Learning!'}
              </h3>
              <p className="text-gray-600">
                You got {selectedAnswers.filter((answer, index) => answer === questions[index].correctAnswer).length} out of {questions.length} questions correct.
              </p>
            </div>

            {/* Question Review */}
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {questions.map((q, qIndex) => (
                <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      selectedAnswers[qIndex] === q.correctAnswer
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {selectedAnswers[qIndex] === q.correctAnswer ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-2">{q.text}</p>
                      <p className={`text-sm ${
                        selectedAnswers[qIndex] === q.correctAnswer
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}>
                        Your answer: {q.options[selectedAnswers[qIndex]]}
                      </p>
                      {selectedAnswers[qIndex] !== q.correctAnswer && (
                        <p className="text-sm text-green-600">
                          Correct answer: {q.options[q.correctAnswer]}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
            <button
              onClick={handleFinish}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <span>Complete Lesson</span>
              <CheckCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Knowledge Check</h2>
              <p className="text-sm text-gray-500">Question {currentQuestion + 1} of {questions.length}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-purple-600" />
            <Target className="w-5 h-5 text-blue-600" />
          </div>
        </div>

        {/* Progress */}
        <div className="px-6 py-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 rounded-full h-2 transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{question.text}</h3>
            <div className="grid gap-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                    isSelectedAnswer(index)
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      isSelectedAnswer(index)
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {isSelectedAnswer(index) && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Adaptive Learning Indicator */}
          <div className="bg-purple-50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <Brain className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-900">AI Adaptive Learning</span>
            </div>
            <p className="text-xs text-purple-700">
              This question difficulty is automatically adjusted based on your previous performance and learning style.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {selectedAnswers[currentQuestion] !== undefined ? (
              <span className="text-green-600">✓ Answer selected</span>
            ) : (
              <span>Select an answer to continue</span>
            )}
          </div>
          
          <button
            onClick={handleNext}
            disabled={selectedAnswers[currentQuestion] === undefined}
            className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-all ${
              selectedAnswers[currentQuestion] !== undefined
                ? 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span>{currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizComponent;