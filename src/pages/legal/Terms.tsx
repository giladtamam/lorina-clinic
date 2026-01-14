import { siteInfo } from '../../content/siteInfo'

export function Terms() {
  return (
    <div>
      <section className="gradient-warm py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900">
            תנאי שימוש
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <div className="prose prose-sage max-w-none">
            <p className="text-sage-600 mb-8">
              עדכון אחרון: ינואר 2024
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              1. הסכמה לתנאים
            </h2>
            <p className="text-sage-700 mb-4">
              השימוש באתר {siteInfo.name} מהווה הסכמה לתנאי שימוש אלה. אם אינכם
              מסכימים לתנאים, אנא הימנעו משימוש באתר.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              2. תיאור השירותים
            </h2>
            <p className="text-sage-700 mb-4">
              האתר מציע שירותי ייעוץ בתחום הרפואה הסינית והתזונה הטבעית, מכירת
              מוצרים צמחיים וקורסים דיגיטליים. השירותים אינם מהווים תחליף
              לייעוץ רפואי מקצועי.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              3. רכישות ותשלומים
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>המחירים באתר הם בשקלים חדשים (₪) וכוללים מע״מ</li>
              <li>התשלום מתבצע באמצעות ספק תשלומים מאובטח</li>
              <li>אישור ההזמנה יישלח במייל לאחר השלמת התשלום</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              4. משלוחים
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>משלוח מוצרים בתוך 3-5 ימי עסקים</li>
              <li>משלוח חינם בהזמנות מעל ₪200</li>
              <li>עלות משלוח רגילה: ₪30</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              5. החזרות וביטולים
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>
                <strong>מוצרים:</strong> ניתן להחזיר מוצרים סגורים תוך 14 יום
                מקבלתם
              </li>
              <li>
                <strong>שירותים:</strong> ביטול פגישה עד 24 שעות לפניה ללא עלות
              </li>
              <li>
                <strong>קורסים:</strong> ניתן לבטל תוך 14 יום אם לא נצפו יותר
                מ-25% מהתכנים
              </li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              6. קניין רוחני
            </h2>
            <p className="text-sage-700 mb-4">
              כל התכנים באתר, כולל טקסטים, תמונות, סרטונים ותוכן הקורס, הם
              קניין רוחני של {siteInfo.name} ואין להעתיקם או להפיצם ללא אישור.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              7. הגבלת אחריות
            </h2>
            <p className="text-sage-700 mb-4">
              האתר והשירותים מסופקים &quot;כמות שהם&quot;. אנו לא אחראים לנזק
              ישיר או עקיף שעלול להיגרם משימוש באתר או במוצרים.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              8. שינויים בתנאים
            </h2>
            <p className="text-sage-700 mb-4">
              אנו שומרים על הזכות לעדכן תנאים אלו. שימוש מתמשך באתר לאחר העדכון
              מהווה הסכמה לתנאים החדשים.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              9. יצירת קשר
            </h2>
            <p className="text-sage-700">
              לשאלות בנוגע לתנאי השימוש:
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
