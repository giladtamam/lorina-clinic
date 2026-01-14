import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CourseAccess {
  email: string
  orderId: string
  purchasedAt: string
}

interface CourseProgress {
  lessonId: string
  completed: boolean
  watchedAt?: string
}

interface CourseState {
  access: CourseAccess | null
  progress: CourseProgress[]
  currentLesson: string | null
  setAccess: (access: CourseAccess) => void
  clearAccess: () => void
  markLessonComplete: (lessonId: string) => void
  setCurrentLesson: (lessonId: string) => void
  isLessonComplete: (lessonId: string) => boolean
  getProgressPercentage: (totalLessons: number) => number
}

export const useCourseStore = create<CourseState>()(
  persist(
    (set, get) => ({
      access: null,
      progress: [],
      currentLesson: null,
      
      setAccess: (access) => {
        set({ access })
      },
      
      clearAccess: () => {
        set({ access: null, progress: [], currentLesson: null })
      },
      
      markLessonComplete: (lessonId) => {
        set((state) => {
          const existingProgress = state.progress.find(
            (p) => p.lessonId === lessonId
          )
          
          if (existingProgress) {
            return {
              progress: state.progress.map((p) =>
                p.lessonId === lessonId
                  ? { ...p, completed: true, watchedAt: new Date().toISOString() }
                  : p
              ),
            }
          }
          
          return {
            progress: [
              ...state.progress,
              {
                lessonId,
                completed: true,
                watchedAt: new Date().toISOString(),
              },
            ],
          }
        })
      },
      
      setCurrentLesson: (lessonId) => {
        set({ currentLesson: lessonId })
      },
      
      isLessonComplete: (lessonId) => {
        return get().progress.some(
          (p) => p.lessonId === lessonId && p.completed
        )
      },
      
      getProgressPercentage: (totalLessons) => {
        const completedCount = get().progress.filter((p) => p.completed).length
        return totalLessons > 0
          ? Math.round((completedCount / totalLessons) * 100)
          : 0
      },
    }),
    {
      name: 'clinic-course',
    }
  )
)
