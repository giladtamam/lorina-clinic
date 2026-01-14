import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { format } from 'date-fns'
import { Button } from '../ui/Button'
import { Input, Textarea, Select, Checkbox } from '../ui/Input'
import type { Service, IntakeFormData } from '../../types'
import { formatPrice } from '../../lib/utils'

const intakeSchema = z.object({
  name: z.string().min(2, 'נא להזין שם מלא'),
  email: z.string().email('נא להזין כתובת מייל תקינה'),
  phone: z.string().min(9, 'נא להזין מספר טלפון תקין'),
  age: z.string().min(1, 'נא להזין גיל'),
  gender: z.string().min(1, 'נא לבחור מין'),
  mainConcerns: z.string().min(10, 'נא לתאר את הדאגות העיקריות'),
  currentMedications: z.string(),
  allergies: z.string(),
  previousTreatments: z.string(),
  goals: z.string().min(10, 'נא לתאר את המטרות שלכם'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'יש לאשר את תנאי השימוש',
  }),
})

type IntakeFormValues = z.infer<typeof intakeSchema>

interface IntakeFormProps {
  service: Service
  date: Date
  time: string
  onSubmit: (data: IntakeFormData & { name: string; email: string; phone: string }) => void
  onBack: () => void
}

export function IntakeForm({
  service,
  date,
  time,
  onSubmit,
  onBack,
}: IntakeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IntakeFormValues>({
    resolver: zodResolver(intakeSchema),
  })

  const handleFormSubmit = (data: IntakeFormValues) => {
    onSubmit({
      ...data,
      consent: true,
    })
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Booking Summary */}
      <div className="bg-sage-50 rounded-lg p-4">
        <h3 className="font-hebrew font-bold text-sage-900 mb-2">
          סיכום ההזמנה
        </h3>
        <div className="text-sm text-sage-600 space-y-1">
          <p>
            <span className="font-medium">שירות:</span> {service.name}
          </p>
          <p>
            <span className="font-medium">תאריך:</span>{' '}
            {format(date, 'dd/MM/yyyy')}
          </p>
          <p>
            <span className="font-medium">שעה:</span> {time}
          </p>
          <p>
            <span className="font-medium">מחיר:</span>{' '}
            {formatPrice(service.price)}
          </p>
        </div>
      </div>

      {/* Personal Details */}
      <div>
        <h4 className="font-hebrew font-bold text-sage-900 mb-4">
          פרטים אישיים
        </h4>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="שם מלא *"
            {...register('name')}
            error={errors.name?.message}
          />
          <Input
            label="מייל *"
            type="email"
            {...register('email')}
            error={errors.email?.message}
          />
          <Input
            label="טלפון *"
            type="tel"
            {...register('phone')}
            error={errors.phone?.message}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="גיל *"
              type="number"
              {...register('age')}
              error={errors.age?.message}
            />
            <Select
              label="מין *"
              {...register('gender')}
              options={[
                { value: '', label: 'בחרו' },
                { value: 'male', label: 'זכר' },
                { value: 'female', label: 'נקבה' },
                { value: 'other', label: 'אחר' },
              ]}
              error={errors.gender?.message}
            />
          </div>
        </div>
      </div>

      {/* Health Background */}
      <div>
        <h4 className="font-hebrew font-bold text-sage-900 mb-4">
          רקע בריאותי
        </h4>
        <div className="space-y-4">
          <Textarea
            label="מה הדאגות או הבעיות העיקריות? *"
            rows={3}
            {...register('mainConcerns')}
            error={errors.mainConcerns?.message}
          />
          <Textarea
            label="תרופות או תוספים שאתם נוטלים כרגע"
            rows={2}
            {...register('currentMedications')}
            error={errors.currentMedications?.message}
          />
          <Input
            label="אלרגיות ידועות"
            {...register('allergies')}
            error={errors.allergies?.message}
          />
          <Input
            label="טיפולים קודמים (אם יש)"
            {...register('previousTreatments')}
            error={errors.previousTreatments?.message}
          />
          <Textarea
            label="מה המטרות שלכם מהטיפול? *"
            rows={3}
            {...register('goals')}
            error={errors.goals?.message}
          />
        </div>
      </div>

      {/* Consent */}
      <div className="bg-sand-50 rounded-lg p-4">
        <Checkbox
          label="אני מאשר/ת שקראתי והבנתי את תנאי השימוש ומדיניות הפרטיות. אני מבין/ה שהשירות אינו מהווה תחליף לייעוץ רפואי מקצועי."
          {...register('consent')}
          error={errors.consent?.message}
        />
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4 border-t border-sand-100">
        <Button type="button" variant="outline" onClick={onBack}>
          חזרה
        </Button>
        <Button type="submit" isLoading={isSubmitting} className="flex-1">
          אישור והמשך לתשלום
        </Button>
      </div>
    </form>
  )
}
