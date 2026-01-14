import { useState, useEffect } from 'react'
import { Play, CheckCircle, ChevronLeft } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { course } from '../content/course'
import { useCourseStore } from '../stores/courseStore'

export function CoursePortal() {
  const { access, progress, setCurrentLesson, markLessonComplete, isLessonComplete } =
    useCourseStore()
  const [activeLesson, setActiveLesson] = useState<string | null>(null)

  // For demo purposes, auto-grant access
  useEffect(() => {
    if (!access) {
      useCourseStore.getState().setAccess({
        email: 'demo@example.com',
        orderId: 'DEMO-123',
        purchasedAt: new Date().toISOString(),
      })
    }
  }, [access])

  const totalLessons = course.modules.reduce(
    (acc, module) => acc + module.lessons.length,
    0
  )
  const completedLessons = progress.filter((p) => p.completed).length
  const progressPercentage = Math.round((completedLessons / totalLessons) * 100)

  const currentLessonData = activeLesson
    ? course.modules
        .flatMap((m) => m.lessons)
        .find((l) => l.id === activeLesson)
    : null

  const handleLessonClick = (lessonId: string) => {
    setActiveLesson(lessonId)
    setCurrentLesson(lessonId)
  }

  const handleMarkComplete = () => {
    if (activeLesson) {
      markLessonComplete(activeLesson)
    }
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <div className="bg-white border-b border-sand-100 sticky top-0 z-10">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" href="/course">
                <ChevronLeft className="w-4 h-4" />
                חזרה
              </Button>
              <h1 className="font-hebrew font-bold text-sage-900 hidden sm:block">
                {course.title}
              </h1>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-sage-600">
                {completedLessons}/{totalLessons} שיעורים
              </span>
              <div className="w-32 h-2 bg-sand-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sage-500 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <span className="text-sm font-medium text-sage-800">
                {progressPercentage}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar - Curriculum */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="sticky top-24">
              <h2 className="font-hebrew font-bold text-sage-900 mb-4">
                תוכן הקורס
              </h2>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                {course.modules.map((module, moduleIndex) => (
                  <div key={module.id}>
                    <div className="text-sm font-medium text-sage-500 mb-2">
                      מודול {moduleIndex + 1}: {module.title}
                    </div>
                    <div className="space-y-1">
                      {module.lessons.map((lesson) => {
                        const isComplete = isLessonComplete(lesson.id)
                        const isActive = activeLesson === lesson.id

                        return (
                          <button
                            key={lesson.id}
                            onClick={() => handleLessonClick(lesson.id)}
                            className={`
                              w-full flex items-center gap-3 p-3 rounded-lg text-right transition-colors
                              ${isActive ? 'bg-sage-100' : 'hover:bg-sand-50'}
                            `}
                          >
                            <div
                              className={`
                              w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                              ${isComplete ? 'bg-green-500 text-white' : 'bg-sand-200 text-sage-500'}
                            `}
                            >
                              {isComplete ? (
                                <CheckCircle className="w-4 h-4" />
                              ) : (
                                <Play className="w-3 h-3" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                className={`text-sm truncate ${
                                  isActive
                                    ? 'font-medium text-sage-900'
                                    : 'text-sage-700'
                                }`}
                              >
                                {lesson.title}
                              </p>
                              <p className="text-xs text-sage-500">
                                {lesson.duration}
                              </p>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content - Video Player */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            {currentLessonData ? (
              <div>
                <Card padding="none" className="overflow-hidden">
                  {/* Video */}
                  <div className="aspect-video bg-black">
                    {currentLessonData.videoUrl ? (
                      <iframe
                        src={currentLessonData.videoUrl}
                        title={currentLessonData.title}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">
                        <Play className="w-16 h-16 opacity-50" />
                      </div>
                    )}
                  </div>

                  {/* Lesson Info */}
                  <div className="p-6">
                    <h2 className="text-2xl font-hebrew font-bold text-sage-900 mb-2">
                      {currentLessonData.title}
                    </h2>
                    <p className="text-sage-600 mb-6">
                      {currentLessonData.description}
                    </p>

                    <div className="flex items-center gap-4">
                      <Button
                        onClick={handleMarkComplete}
                        variant={
                          isLessonComplete(currentLessonData.id)
                            ? 'secondary'
                            : 'primary'
                        }
                      >
                        <CheckCircle className="w-4 h-4" />
                        {isLessonComplete(currentLessonData.id)
                          ? 'הושלם!'
                          : 'סמן כהושלם'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="text-center py-16">
                <Play className="w-16 h-16 text-sage-300 mx-auto mb-4" />
                <h2 className="text-xl font-hebrew font-bold text-sage-900 mb-2">
                  בחרו שיעור להתחיל
                </h2>
                <p className="text-sage-600">
                  לחצו על אחד השיעורים מהרשימה כדי להתחיל לצפות
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
