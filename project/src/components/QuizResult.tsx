import React from 'react';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

interface QuizResultProps {
  score: number;
  total: number;
  passed: boolean;
  onRetake: () => void;
  onBackToDashboard: () => void;
  quiz?: {
    questions: {
      question: string;
      options: string[];
      correct: number;
    }[];
  };
  userAnswers?: {[key: number]: number};
}

export function QuizResult({ score, total, passed, onRetake, onBackToDashboard, quiz, userAnswers }: QuizResultProps) {
  const correctCount = Math.round(score / 100 * total);
  const wrongCount = total - correctCount;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-xl font-bold">Quiz Results</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Score Summary */}
          <div className="bg-white p-8 rounded-lg shadow">
            <div className="text-center">
              <div className={`text-6xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-red-600'}`}>
                {score}%
              </div>
              <h2 className="text-2xl font-bold mb-2">
                {passed ? '🎉 Congratulations!' : '📚 Keep Learning!'}
              </h2>
              <p className="text-gray-600 mb-6">
                You scored {score}% ({correctCount} out of {total} questions correct)
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                  <div className="text-sm text-green-700">Correct</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{wrongCount}</div>
                  <div className="text-sm text-red-700">Wrong</div>
                </div>
              </div>
              <div className={`p-4 rounded-lg mb-6 ${passed ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                {passed ? 'You passed! Great job!' : 'You need 70% to pass. Try again!'}
              </div>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4">Question Review</h3>
            <div className="space-y-4">
              {quiz?.questions.map((question, index) => {
                const userAnswer = userAnswers?.[index];
                const isCorrect = userAnswer === question.correct;
                return (
                  <div key={index} className={`p-4 rounded-lg border-2 ${
                    isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">Question {index + 1}</h4>
                      <span className={`px-2 py-1 rounded text-sm font-medium ${
                        isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {isCorrect ? '✓ Correct' : '✗ Wrong'}
                      </span>
                    </div>
                    <p className="text-gray-800 mb-3">{question.question}</p>
                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => {
                        const isUserAnswer = userAnswer === optionIndex;
                        const isCorrectAnswer = question.correct === optionIndex;
                        return (
                          <div key={optionIndex} className={`p-2 rounded flex items-center ${
                            isCorrectAnswer ? 'bg-green-100 border border-green-300' :
                            isUserAnswer ? 'bg-red-100 border border-red-300' : 'bg-gray-50'
                          }`}>
                            <span className="mr-2">
                              {isCorrectAnswer ? '✓' : isUserAnswer ? '✗' : '○'}
                            </span>
                            <span className={isCorrectAnswer ? 'font-medium text-green-800' : 
                              isUserAnswer ? 'font-medium text-red-800' : 'text-gray-700'}>
                              {option}
                            </span>
                            {isCorrectAnswer && <span className="ml-auto text-green-600 text-sm font-medium">Correct Answer</span>}
                            {isUserAnswer && !isCorrectAnswer && <span className="ml-auto text-red-600 text-sm font-medium">Your Answer</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex gap-4 justify-center">
              <button 
                onClick={onBackToDashboard}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Save & Back to Dashboard
              </button>
              <button 
                onClick={onRetake}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}