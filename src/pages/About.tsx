import { Award, Heart, Leaf, Users, CheckCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { practitioner, siteInfo } from '../content/siteInfo'

export function About() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-warm py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-hebrew font-bold text-sage-900 mb-6">
              אודות
            </h1>
            <p className="text-xl text-sage-700">
              הכירו את הגישה, הניסיון והפילוסופיה שמאחורי {siteInfo.name}
            </p>
          </div>
        </div>
      </section>

      {/* Main Bio */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div className="sticky top-24">
              <div className="aspect-[3/4] bg-sand-100 rounded-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-sand-400">
                  <span className="text-lg">תמונה מקצועית</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-hebrew font-bold text-sage-900 mb-2">
                  {practitioner.name}
                </h2>
                <p className="text-lg text-sage-600">{practitioner.title}</p>
              </div>

              <div className="prose prose-sage max-w-none">
                {practitioner.bio.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-sage-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Credentials */}
              <div className="mt-12">
                <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-6">
                  השכלה והסמכות
                </h3>
                <div className="space-y-4">
                  {practitioner.credentials.map((cred, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-terracotta-500 mt-1 flex-shrink-0" />
                      <span className="text-sage-700">{cred}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Approach */}
              <div className="mt-12">
                <h3 className="text-xl font-hebrew font-bold text-sage-900 mb-6">
                  הגישה שלי
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {practitioner.approach.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sage-500 mt-1 flex-shrink-0" />
                      <span className="text-sage-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding gradient-sage">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900 mb-6">
              הפילוסופיה שלי
            </h2>
            <p className="text-lg text-sage-700">
              אני מאמינה שהגוף שלנו יודע לרפא את עצמו כשנותנים לו את התנאים
              הנכונים. התפקיד שלי הוא ללוות אתכם בזיהוי החסמים ובבניית
              הכלים להחזרת האיזון.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-14 h-14 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-sage-600" />
              </div>
              <h3 className="text-lg font-hebrew font-bold text-sage-900 mb-2">
                גישה אישית
              </h3>
              <p className="text-sage-600 text-sm">
                כל אדם הוא עולם ומלואו. התוכנית נבנית בהתאם לחוקה,
                לאורח החיים ולמטרות האישיות שלכם.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-14 h-14 bg-terracotta-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-7 h-7 text-terracotta-600" />
              </div>
              <h3 className="text-lg font-hebrew font-bold text-sage-900 mb-2">
                טבעי ובטוח
              </h3>
              <p className="text-sage-600 text-sm">
                שימוש בשיטות טבעיות ובצמחי מרפא איכותיים, תוך שמירה על
                בטיחות והתאמה למצב הבריאותי.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-14 h-14 bg-sand-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-sand-700" />
              </div>
              <h3 className="text-lg font-hebrew font-bold text-sage-900 mb-2">
                ליווי מלא
              </h3>
              <p className="text-sage-600 text-sm">
                אני כאן בשבילכם לאורך כל הדרך - בפגישות, בוואטסאפ
                ובכל שאלה שעולה.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-sand-100">
        <div className="container-custom">
          <Card className="bg-white/80">
            <h3 className="font-hebrew font-bold text-sage-900 mb-4">
              הצהרה חשובה
            </h3>
            <p className="text-sage-600 text-sm leading-relaxed">
              השירותים המוצעים באתר זה מיועדים לתמיכה בבריאות כללית ואינם
              מהווים תחליף לייעוץ רפואי מקצועי, אבחון או טיפול. אם יש לכם
              מצב רפואי, אנא התייעצו עם רופא מוסמך. צמחי המרפא והתוספים
              המוצעים אינם מיועדים לאבחן, לטפל, לרפא או למנוע כל מחלה.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-sage-800">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-hebrew font-bold text-white mb-6">
            מעוניינים לשמוע עוד?
          </h2>
          <p className="text-sage-200 mb-8 max-w-xl mx-auto">
            אשמח לשמוע על הצרכים שלכם ולספר איך אני יכול/ה לעזור
          </p>
          <Button size="lg" variant="secondary" href="/contact">
            צרו קשר
          </Button>
        </div>
      </section>
    </div>
  )
}
