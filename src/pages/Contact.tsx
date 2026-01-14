import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, Clock, MapPin, Send, CheckCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input, Textarea } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { siteInfo } from '../content/siteInfo'
import { getWhatsAppLink } from '../lib/utils'

const contactSchema = z.object({
  name: z.string().min(2, 'נא להזין שם'),
  email: z.string().email('נא להזין כתובת מייל תקינה'),
  phone: z.string().optional(),
  message: z.string().min(10, 'נא להזין הודעה (לפחות 10 תווים)'),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (_data: ContactFormValues) => {
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSubmitted(true)
    reset()
  }

  return (
    <div>
      {/* Hero */}
      <section className="gradient-warm py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-hebrew font-bold text-sage-900 mb-6">
              צרו קשר
            </h1>
            <p className="text-xl text-sage-700">
              אשמח לשמוע מכם ולענות על כל שאלה. השאירו פרטים ואחזור אליכם
              בהקדם.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center text-sage-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sage-900 mb-1">טלפון</h3>
                    <a
                      href={`tel:${siteInfo.phone}`}
                      className="text-sage-600 hover:text-sage-800"
                    >
                      {siteInfo.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center text-sage-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sage-900 mb-1">מייל</h3>
                    <a
                      href={`mailto:${siteInfo.email}`}
                      className="text-sage-600 hover:text-sage-800"
                    >
                      {siteInfo.email}
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center text-sage-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sage-900 mb-1">שעות פעילות</h3>
                    <p className="text-sage-600">{siteInfo.businessHours}</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center text-sage-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sage-900 mb-1">מיקום</h3>
                    <p className="text-sage-600">{siteInfo.address}</p>
                    <p className="text-sm text-sage-500 mt-1">
                      (פגישות בזום מכל מקום בארץ)
                    </p>
                  </div>
                </div>
              </Card>

              {/* WhatsApp CTA */}
              <a
                href={getWhatsAppLink(siteInfo.whatsapp, 'שלום, אשמח לקבל מידע נוסף')}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="bg-green-50 border border-green-200 hover:bg-green-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-green-800">
                        שלחו הודעה בוואטסאפ
                      </h3>
                      <p className="text-sm text-green-600">
                        לתשובה מהירה ונוחה
                      </p>
                    </div>
                  </div>
                </Card>
              </a>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <h2 className="text-xl font-hebrew font-bold text-sage-900 mb-6">
                  שלחו הודעה
                </h2>

                {submitted ? (
                  <div className="text-center py-8 animate-fade-in">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-2">
                      ההודעה נשלחה בהצלחה!
                    </h3>
                    <p className="text-sage-600 mb-6">
                      תודה על הפנייה. אחזור אליכם בהקדם.
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="outline">
                      שלחו הודעה נוספת
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="שם *"
                        {...register('name')}
                        error={errors.name?.message}
                      />
                      <Input
                        label="מייל *"
                        type="email"
                        {...register('email')}
                        error={errors.email?.message}
                      />
                    </div>
                    <Input
                      label="טלפון"
                      type="tel"
                      {...register('phone')}
                      error={errors.phone?.message}
                    />
                    <Textarea
                      label="הודעה *"
                      rows={5}
                      placeholder="במה אוכל לעזור?"
                      {...register('message')}
                      error={errors.message?.message}
                    />
                    <Button type="submit" isLoading={isSubmitting} size="lg">
                      <Send className="w-4 h-4" />
                      שליחה
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
