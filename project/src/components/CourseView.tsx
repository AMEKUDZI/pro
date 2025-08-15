import React, { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle, Circle, ChevronRight } from 'lucide-react';
import { courses } from '../data/courses';

interface User {
  id: string;
  name: string;
  email: string;
  progress: Record<string, number>;
  quizScores: Record<string, number[]>;
}

interface CourseViewProps {
  courseId: string;
  user: User;
  onUpdateProgress: (courseId: string, progress: number) => void;
  onBack: () => void;
}

export function CourseView({ courseId, user, onUpdateProgress, onBack }: CourseViewProps) {
  const course = courses[courseId];
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Course not found</p>
        <button onClick={onBack} className="mt-4 text-blue-600 hover:text-blue-700">
          Go back
        </button>
      </div>
    );
  }

  const currentLesson = course.lessons[currentLessonIndex];
  const progress = (completedLessons.size / course.lessons.length) * 100;

  const markLessonComplete = () => {
    const newCompleted = new Set(completedLessons);
    newCompleted.add(currentLessonIndex);
    setCompletedLessons(newCompleted);
    
    const newProgress = (newCompleted.size / course.lessons.length) * 100;
    onUpdateProgress(courseId, newProgress);
  };

  const nextLesson = () => {
    if (currentLessonIndex < course.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const previousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
            <p className="text-gray-600">{course.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{course.lessons.length} lessons</span>
            <span>•</span>
            <span>{completedLessons.size} completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-900">{Math.round(progress)}% Complete</span>
            <div className="w-32 bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Lesson Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-4">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="w-4 h-4 mr-2" />
              Course Content
            </h3>
            <div className="space-y-2">
              {course.lessons.map((lesson, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentLessonIndex(index)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    currentLessonIndex === index
                      ? 'bg-blue-50 border-blue-200 border'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {completedLessons.has(index) ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${
                        currentLessonIndex === index ? 'text-blue-700' : 'text-gray-700'
                      }`}>
                        {lesson.title}
                      </p>
                      <p className="text-xs text-gray-500">Lesson {index + 1}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-600 font-medium">
                  Lesson {currentLessonIndex + 1} of {course.lessons.length}
                </span>
                {completedLessons.has(currentLessonIndex) && (
                  <span className="flex items-center text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Completed
                  </span>
                )}
              </div>
              <h2 className="text-3xl font-bold text-gray-900">{currentLesson.title}</h2>
            </div>

            <div className="prose max-w-none">
              {currentLesson.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Lesson Navigation */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <button
                  onClick={previousLesson}
                  disabled={currentLessonIndex === 0}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center space-x-3">
                  {!completedLessons.has(currentLessonIndex) && (
                    <button
                      onClick={markLessonComplete}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Mark Complete
                    </button>
                  )}

                  <button
                    onClick={nextLesson}
                    disabled={currentLessonIndex === course.lessons.length - 1}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}