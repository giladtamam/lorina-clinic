import { useState } from 'react'
import {
  Play,
  Clock,
  BookOpen,
  CheckCircle,
  Users,
  Award,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { course } from '../content/course'
import { testimonials } from '../content/testimonials'
import { formatPrice } from '../lib/utils'
import { useCourseStore } from '../stores/courseStore'

export function Course() {
  const [expandedModule, setExpandedModule] = useState<string | null>(
    course.modules[0]?.id || null
  )
  const [accessModalOpen, setAccessModalOpen] = useState(false)
  const courseAccess = useCourseStore((state) => state.access)

  const totalLessons = course.modules.reduce(
    (acc, module) => acc + module.lessons.length,
    0
  )

  const courseTestimonials = testimonials.filter(
    (t) => t.service === 'קורס תזונה'
  )

  return (
    <div>
      {/* Hero */}
      <section className="gradient-warm py-16 md:py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="info" className="mb-4">
                קורס דיגיטלי
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-hebrew font-bold text-sage-900 mb-4">
                {course.title}
              </h1>
              <p className="text-lg text-sage-700 mb-6">{course.subtitle}</p>

              <div className="flex flex-wrap gap-4 mb-8 text-sage-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{totalLessons} שיעורים</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span>גישה לצמיתות</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="text-3xl font-bold text-sage-900">
                  {formatPrice(course.price)}
                </div>
                {courseAccess ? (
                  <Button size="lg" href="/course/portal">
                    כניסה לקורס
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                ) : (
                  <Button size="lg" onClick={() => setAccessModalOpen(true)}>
                    רכשו עכשיו
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video bg-sage-800 rounded-2xl overflow-hidden flex items-center justify-center">
                <div className="text-center text-white">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                  <span className="text-lg">סרטון תקציר הקורס</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-hebrew font-bold text-sage-900 text-center mb-12">
            מה תלמדו בקורס?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {course.outcomes.map((outcome, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-sage-500 mt-1 flex-shrink-0" />
                <span className="text-sage-700">{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl font-hebrew font-bold text-sage-900 text-center mb-12">
            תוכן הקורס
          </h2>

          <div className="space-y-4">
            {course.modules.map((module, moduleIndex) => (
              <Card key={module.id} padding="none" className="overflow-hidden">
                <button
                  onClick={() =>
                    setExpandedModule(
                      expandedModule === module.id ? null : module.id
                    )
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-sand-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-sage-100 rounded-full flex items-center justify-center text-sage-700 font-bold">
                      {moduleIndex + 1}
                    </div>
                    <div className="text-right">
                      <h3 className="font-hebrew font-bold text-sage-900">
                        {module.title}
                      </h3>
                      <p className="text-sm text-sage-500">
                        {module.lessons.length} שיעורים
                      </p>
                    </div>
                  </div>
                  {expandedModule === module.id ? (
                    <ChevronUp className="w-5 h-5 text-sage-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-500" />
                  )}
                </button>

                {expandedModule === module.id && (
                  <div className="border-t border-sand-100 animate-fade-in">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lesson.id}
                        className="flex items-center gap-4 p-4 hover:bg-sand-50 border-b border-sand-50 last:border-0"
                      >
                        <div className="w-8 h-8 bg-sage-50 rounded-full flex items-center justify-center text-sage-600 text-sm">
                          {lessonIndex + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sage-800">{lesson.title}</h4>
                          <p className="text-sm text-sage-500">
                            {lesson.duration}
                          </p>
                        </div>
                        <Play className="w-4 h-4 text-sage-400" />
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h2 className="text-2xl font-hebrew font-bold text-sage-900 mb-6">
                למי הקורס מיועד?
              </h2>
              <ul className="space-y-3">
                {course.audience.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-sage-500 mt-1 flex-shrink-0" />
                    <span className="text-sage-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-hebrew font-bold text-sage-900 mb-6">
                דרישות
              </h2>
              <ul className="space-y-3">
                {course.requirements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-sage-500 mt-1 flex-shrink-0" />
                    <span className="text-sage-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {courseTestimonials.length > 0 && (
        <section className="section-padding gradient-sage">
          <div className="container-custom">
            <h2 className="text-3xl font-hebrew font-bold text-sage-900 text-center mb-12">
              מה אומרים הבוגרים
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {courseTestimonials.map((testimonial) => (
                <Card key={testimonial.id}>
                  <p className="text-sage-700 leading-relaxed mb-4">
                    &quot;{testimonial.content}&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-200 rounded-full flex items-center justify-center text-sage-600 font-bold">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="font-medium text-sage-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-sage-500">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-sage-800">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-hebrew font-bold text-white mb-4">
            התחילו ללמוד היום
          </h2>
          <p className="text-sage-200 mb-8 max-w-xl mx-auto">
            גישה מיידית לכל התכנים, ללמוד בקצב שלכם, מכל מקום
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <span className="text-3xl font-bold text-white">
              {formatPrice(course.price)}
            </span>
            {courseAccess ? (
              <Button size="lg" variant="secondary" href="/course/portal">
                כניסה לקורס
              </Button>
            ) : (
              <Button
                size="lg"
                variant="secondary"
                onClick={() => setAccessModalOpen(true)}
              >
                רכשו עכשיו
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Access Modal */}
      <Modal
        isOpen={accessModalOpen}
        onClose={() => setAccessModalOpen(false)}
        title="רכישת הקורס"
        size="md"
      >
        <div className="text-center py-4">
          <p className="text-sage-700 mb-6">
            כרגע מערכת התשלומים בבנייה. בקרוב תוכלו לרכוש את הקורס באופן
            מקוון.
          </p>
          <p className="text-sage-600 mb-6">
            לרכישה או שאלות, צרו קשר בוואטסאפ או במייל.
          </p>
          <Button href="/contact" onClick={() => setAccessModalOpen(false)}>
            צרו קשר
          </Button>
        </div>
      </Modal>
    </div>
  )
}
