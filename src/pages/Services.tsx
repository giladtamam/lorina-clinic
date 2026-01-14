import { useState } from 'react'
import {
  Calendar,
  Search,
  ClipboardList,
  CreditCard,
  Mail,
  Video,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { services, serviceFAQs, processSteps } from '../content/services'
import { formatPrice } from '../lib/utils'
import { BookingCalendar } from '../components/booking/BookingCalendar'

const stepIcons: Record<string, React.ReactNode> = {
  search: <Search className="w-6 h-6" />,
  calendar: <Calendar className="w-6 h-6" />,
  clipboard: <ClipboardList className="w-6 h-6" />,
  'credit-card': <CreditCard className="w-6 h-6" />,
  mail: <Mail className="w-6 h-6" />,
  video: <Video className="w-6 h-6" />,
}

export function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [openFaqId, setOpenFaqId] = useState<string | null>(null)

  const handleBookService = (serviceId: string) => {
    setSelectedService(serviceId)
    setBookingOpen(true)
  }

  return (
    <div>
      {/* Hero */}
      <section className="gradient-warm py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-hebrew font-bold text-sage-900 mb-6">
              שירותי ייעוץ בזום
            </h1>
            <p className="text-xl text-sage-700">
              ליווי מקצועי ואישי לבריאות הוליסטית - מכל מקום ובכל זמן שנוח לכם
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-12 bg-white border-b border-sand-100">
        <div className="container-custom">
          <h2 className="text-2xl font-hebrew font-bold text-sage-900 text-center mb-8">
            איך זה עובד?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {processSteps.map((step, i) => (
              <div key={step.step} className="text-center">
                <div className="relative">
                  <div className="w-14 h-14 bg-sage-100 rounded-full flex items-center justify-center mx-auto text-sage-600">
                    {stepIcons[step.icon]}
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 right-0 w-full h-0.5 bg-sage-100 -translate-x-1/2" />
                  )}
                </div>
                <div className="mt-3">
                  <div className="text-xs text-terracotta-600 font-medium mb-1">
                    שלב {step.step}
                  </div>
                  <div className="text-sm font-medium text-sage-900">
                    {step.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-4">
              בחרו את החבילה המתאימה
            </h2>
            <p className="text-sage-600 text-lg">
              כל החבילות כוללות ליווי אישי וסיכום כתוב
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service) => (
              <Card
                key={service.id}
                className={`relative ${service.popular ? 'ring-2 ring-terracotta-400' : ''}`}
              >
                {service.popular && (
                  <Badge
                    variant="warning"
                    className="absolute -top-3 right-6"
                  >
                    הכי פופולרי
                  </Badge>
                )}
                <div className="mb-4">
                  <h3 className="text-xl font-hebrew font-bold text-sage-900">
                    {service.name}
                  </h3>
                  <p className="text-sage-600 text-sm mt-1">
                    {service.duration}
                  </p>
                </div>

                <p className="text-sage-700 mb-6">{service.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-medium text-sage-800 mb-3">
                    כולל:
                  </h4>
                  <ul className="space-y-2">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-sage-600">
                        <Check className="w-4 h-4 text-sage-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-sand-100">
                  <div>
                    <span className="text-2xl font-bold text-sage-900">
                      {formatPrice(service.price)}
                    </span>
                  </div>
                  <Button onClick={() => handleBookService(service.id)}>
                    הזמינו עכשיו
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl font-hebrew font-bold text-sage-900 text-center mb-12">
            שאלות נפוצות
          </h2>

          <div className="space-y-4">
            {serviceFAQs.map((faq) => (
              <Card key={faq.id} padding="none" className="overflow-hidden">
                <button
                  onClick={() =>
                    setOpenFaqId(openFaqId === faq.id ? null : faq.id)
                  }
                  className="w-full p-4 flex items-center justify-between text-right hover:bg-sand-50 transition-colors"
                >
                  <span className="font-medium text-sage-900">
                    {faq.question}
                  </span>
                  {openFaqId === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-sage-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-500 flex-shrink-0" />
                  )}
                </button>
                {openFaqId === faq.id && (
                  <div className="px-4 pb-4 text-sage-600 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-sage-800">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-hebrew font-bold text-white mb-4">
            יש שאלות?
          </h2>
          <p className="text-sage-200 mb-6">
            אשמח לעזור לכם לבחור את השירות המתאים ביותר
          </p>
          <Button variant="secondary" href="/contact">
            צרו קשר
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Booking Modal */}
      <Modal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        title="קביעת תור"
        size="xl"
      >
        <BookingCalendar
          serviceId={selectedService}
          onClose={() => setBookingOpen(false)}
        />
      </Modal>
    </div>
  )
}
