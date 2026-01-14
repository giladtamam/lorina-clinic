import { AlertTriangle } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { siteInfo } from '../../content/siteInfo'

export function Disclaimer() {
  return (
    <div>
      <section className="gradient-warm py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900">
            הצהרה רפואית
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          {/* Important Notice */}
          <Card className="bg-amber-50 border border-amber-200 mb-8">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="font-hebrew font-bold text-amber-800 mb-2">
                  הודעה חשובה - קראו בעיון
                </h2>
                <p className="text-amber-700">
                  המידע והשירותים המוצעים באתר זה אינם מהווים ייעוץ רפואי ואינם
                  מחליפים בדיקה, אבחון או טיפול על ידי רופא מוסמך.
                </p>
              </div>
            </div>
          </Card>

          <div className="prose prose-sage max-w-none">
            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              1. אופי השירותים
            </h2>
            <p className="text-sage-700 mb-4">
              השירותים המוצעים על ידי {siteInfo.name} מתמקדים בגישה הוליסטית
              לבריאות ובריאות טבעית, ומבוססים על עקרונות הרפואה הסינית
              המסורתית ותזונת הרמב״ם. שירותים אלו:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>אינם מהווים תחליף לטיפול רפואי קונבנציונלי</li>
              <li>אינם מיועדים לאבחון או לטיפול במחלות</li>
              <li>מתמקדים בתמיכה בבריאות כללית ואיזון</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              2. מוצרים צמחיים
            </h2>
            <p className="text-sage-700 mb-4">
              המוצרים הצמחיים הנמכרים באתר:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>אינם תרופות ואינם מיועדים לאבחן, לטפל, לרפא או למנוע כל מחלה</li>
              <li>לא עברו אישור משרד הבריאות כתרופות</li>
              <li>מומלץ להתייעץ עם רופא לפני השימוש, במיוחד במקרים של:</li>
              <ul className="list-disc list-inside mr-6 space-y-1 text-sage-700">
                <li>הריון או הנקה</li>
                <li>נטילת תרופות כלשהן</li>
                <li>מצבים רפואיים כרוניים</li>
                <li>אלרגיות ידועות</li>
              </ul>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              3. ייעוץ והדרכה
            </h2>
            <p className="text-sage-700 mb-4">
              שירותי הייעוץ וההדרכה מספקים מידע כללי על בריאות טבעית ותזונה,
              אך:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>אינם מהווים אבחנה רפואית</li>
              <li>אינם כוללים מרשמים לתרופות</li>
              <li>אינם מחליפים בדיקות רפואיות</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              4. חובת התייעצות רפואית
            </h2>
            <p className="text-sage-700 mb-4">
              <strong>
                אנא התייעצו עם רופא מוסמך לפני תחילת כל תוכנית טיפולית או שינוי
                משמעותי בתזונה, במיוחד אם:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>יש לכם מצב רפואי קיים</li>
              <li>אתם נוטלים תרופות</li>
              <li>אתם בהריון או מניקות</li>
              <li>אתם חווים תסמינים חריגים</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              5. הגבלת אחריות
            </h2>
            <p className="text-sage-700 mb-4">
              {siteInfo.name} לא יהיה אחראי לכל נזק ישיר, עקיף, מיוחד או תוצאתי
              הנובע משימוש במידע, בשירותים או במוצרים המוצעים באתר.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              6. אישור והסכמה
            </h2>
            <p className="text-sage-700 mb-4">
              בשימוש באתר ובשירותים שלנו, אתם מאשרים כי:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>קראתם והבנתם הצהרה זו</li>
              <li>אתם מבינים שהשירותים אינם תחליף לטיפול רפואי</li>
              <li>אתם לוקחים אחריות על בריאותכם</li>
              <li>
                תתייעצו עם רופא במקרה של בעיה רפואית או ספק לגבי התאמת השירותים
                עבורכם
              </li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              7. יצירת קשר
            </h2>
            <p className="text-sage-700">
              לשאלות או הבהרות:
              <br />
              מייל: {siteInfo.email}
              <br />
              טלפון: {siteInfo.phone}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
