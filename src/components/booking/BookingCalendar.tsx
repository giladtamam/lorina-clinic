import { useState } from 'react'
import {
  format,
  addDays,
  startOfWeek,
  addWeeks,
  isSameDay,
  isBefore,
} from 'date-fns'
import { he } from 'date-fns/locale'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { Button } from '../ui/Button'
import { services } from '../../content/services'
import { formatPrice } from '../../lib/utils'
import { IntakeForm } from './IntakeForm'

interface BookingCalendarProps {
  serviceId: string | null
  onClose: () => void
}

// Generate available time slots
const timeSlots = [
  '09:00',
  '10:00',
  '11:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
]

export function BookingCalendar({ serviceId, onClose }: BookingCalendarProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(
    startOfWeek(new Date(), { weekStartsOn: 0 })
  )
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [step, setStep] = useState<'date' | 'form' | 'confirm'>('date')

  const service = services.find((s) => s.id === serviceId)

  const weekDays = Array.from({ length: 7 }, (_, i) =>
    addDays(currentWeekStart, i)
  )

  const isDateAvailable = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const day = date.getDay()
    // Available Sunday-Thursday, not in the past
    return day >= 0 && day <= 4 && !isBefore(date, today)
  }

  const isTimeAvailable = (_date: Date | null, _time: string) => {
    // In a real app, this would check against booked slots
    return Math.random() > 0.3
  }

  const handleDateSelect = (date: Date) => {
    if (isDateAvailable(date)) {
      setSelectedDate(date)
      setSelectedTime(null)
    }
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
  }

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      setStep('form')
    }
  }

  const handleFormSubmit = () => {
    setStep('confirm')
  }

  if (!service) {
    return <div>שירות לא נמצא</div>
  }

  if (step === 'confirm') {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-2">
          התור נקבע בהצלחה!
        </h3>
        <p className="text-sage-600 mb-4">
          {service.name} - {selectedDate && format(selectedDate, 'dd/MM/yyyy')}{' '}
          בשעה {selectedTime}
        </p>
        <p className="text-sage-500 text-sm mb-6">
          נשלח אליכם מייל עם פרטי הפגישה וקישור לזום
        </p>
        <Button onClick={onClose}>סגור</Button>
      </div>
    )
  }

  if (step === 'form') {
    return (
      <IntakeForm
        service={service}
        date={selectedDate!}
        time={selectedTime!}
        onSubmit={handleFormSubmit}
        onBack={() => setStep('date')}
      />
    )
  }

  return (
    <div>
      {/* Service Info */}
      <div className="bg-sage-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-hebrew font-bold text-sage-900">
              {service.name}
            </h3>
            <p className="text-sm text-sage-600">{service.duration}</p>
          </div>
          <div className="text-left">
            <span className="text-lg font-bold text-sage-900">
              {formatPrice(service.price)}
            </span>
          </div>
        </div>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentWeekStart(addWeeks(currentWeekStart, -1))}
          className="p-2 hover:bg-sand-100 rounded-lg transition-colors"
          disabled={isBefore(currentWeekStart, new Date())}
        >
          <ChevronRight className="w-5 h-5 text-sage-600" />
        </button>
        <span className="font-medium text-sage-800">
          {format(currentWeekStart, 'MMMM yyyy', { locale: he })}
        </span>
        <button
          onClick={() => setCurrentWeekStart(addWeeks(currentWeekStart, 1))}
          className="p-2 hover:bg-sand-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-sage-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'].map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-sage-500 py-2"
          >
            {day}
          </div>
        ))}
        {weekDays.map((date) => {
          const available = isDateAvailable(date)
          const selected = selectedDate && isSameDay(date, selectedDate)

          return (
            <button
              key={date.toISOString()}
              onClick={() => handleDateSelect(date)}
              disabled={!available}
              className={`
                aspect-square rounded-lg flex items-center justify-center text-sm font-medium
                transition-colors
                ${
                  selected
                    ? 'bg-sage-600 text-white'
                    : available
                    ? 'bg-white hover:bg-sage-100 text-sage-800 border border-sand-200'
                    : 'bg-sand-50 text-sand-300 cursor-not-allowed'
                }
              `}
            >
              {format(date, 'd')}
            </button>
          )
        })}
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div className="animate-fade-in">
          <h4 className="font-medium text-sage-900 mb-3">
            בחרו שעה - {format(selectedDate, 'dd/MM/yyyy')}
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((time) => {
              const available = isTimeAvailable(selectedDate, time)
              const selected = selectedTime === time

              return (
                <button
                  key={time}
                  onClick={() => available && handleTimeSelect(time)}
                  disabled={!available}
                  className={`
                    py-2 px-3 rounded-lg text-sm font-medium transition-colors
                    ${
                      selected
                        ? 'bg-sage-600 text-white'
                        : available
                        ? 'bg-white hover:bg-sage-100 text-sage-800 border border-sand-200'
                        : 'bg-sand-50 text-sand-300 cursor-not-allowed line-through'
                    }
                  `}
                >
                  {time}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Continue Button */}
      <div className="mt-6 pt-4 border-t border-sand-100">
        <Button
          onClick={handleContinue}
          disabled={!selectedDate || !selectedTime}
          className="w-full"
        >
          המשך למילוי פרטים
        </Button>
      </div>
    </div>
  )
}
