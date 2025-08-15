import React from 'react';
import { BookOpen, Brain, Trophy, TrendingUp, Clock, Star } from 'lucide-react';
import { courses } from '../data/courses';
import { quizzes } from '../data/quizzes';

interface User {
  id: string;
  name: string;
  email: string;
  progress: Record<string, number>;
  quizScores: Record<string, number[]>;
}

interface DashboardProps {
  user: User;
  onOpenCourse: (courseId: string) => void;
  onOpenQuiz: (quizId: string) => void;
}

export function Dashboard({ user, onOpenCourse, onOpenQuiz }: DashboardProps) {
  const totalCourses = Object.keys(courses).length;
  const completedCourses = Object.values(user.progress).filter(p => p >= 100).length;
  const totalQuizzes = Object.keys(quizzes).length;
  const completedQuizzes = Object.keys(user.quizScores).length;

  const getAverageScore = () => {
    const allScores = Object.values(user.quizScores).flat();
    return allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 0;
  };

  const getCourseProgress = (courseId: string) => user.progress[courseId] || 0;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl text-white p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-blue-100 text-lg">Ready to continue your learning journey?</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Courses Progress</p>
              <p className="text-2xl font-bold text-gray-900">{completedCourses}/{totalCourses}</p>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Quizzes Taken</p>
              <p className="text-2xl font-bold text-gray-900">{completedQuizzes}/{totalQuizzes}</p>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg">
              <Brain className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">{getAverageScore()}%</p>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Learning Streak</p>
              <p className="text-2xl font-bold text-gray-900">7 days</p>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Available Courses */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Available Courses</h2>
            <BookOpen className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {Object.entries(courses).slice(0, 4).map(([courseId, course]) => {
              const progress = getCourseProgress(courseId);
              return (
                <div
                  key={courseId}
                  onClick={() => onOpenCourse(courseId)}
                  className="p-4 border border-gray-100 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{course.description}</p>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-500 ml-4">
                      <Clock className="w-4 h-4" />
                      <span>{course.lessons.length} lessons</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Available Quizzes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Practice Quizzes</h2>
            <Brain className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {Object.entries(quizzes).slice(0, 4).map(([quizId, quiz]) => {
              const scores = user.quizScores[quizId] || [];
              const bestScore = scores.length > 0 ? Math.max(...scores) : null;
              const attempts = scores.length;

              return (
                <div
                  key={quizId}
                  onClick={() => onOpenQuiz(quizId)}
                  className="p-4 border border-gray-100 rounded-lg hover:border-green-300 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                        {quiz.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{quiz.description}</p>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-500 ml-4">
                      <Star className="w-4 h-4" />
                      <span>{quiz.questions.length} questions</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-gray-600">Attempts: {attempts}</span>
                      {bestScore !== null && (
                        <span className="text-green-600 font-medium">Best: {bestScore}%</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}