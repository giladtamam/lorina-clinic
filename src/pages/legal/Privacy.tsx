import { siteInfo } from '../../content/siteInfo'

export function Privacy() {
  return (
    <div>
      <section className="gradient-warm py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-hebrew font-bold text-sage-900">
            מדיניות פרטיות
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
              1. מבוא
            </h2>
            <p className="text-sage-700 mb-4">
              אנו ב-{siteInfo.name} מכבדים את פרטיותכם ומחויבים להגן על המידע
              האישי שלכם. מדיניות פרטיות זו מסבירה אילו נתונים אנו אוספים,
              כיצד אנו משתמשים בהם, ומהן הזכויות שלכם.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              2. מידע שאנו אוספים
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>פרטים אישיים: שם, כתובת מייל, מספר טלפון</li>
              <li>פרטי משלוח: כתובת למשלוח מוצרים</li>
              <li>מידע בריאותי: רקע בריאותי לצורך מתן שירות (בהסכמה מפורשת)</li>
              <li>מידע טכני: כתובת IP, סוג דפדפן, עמודים שנצפו</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              3. כיצד אנו משתמשים במידע
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>מתן שירותים: ליווי, ייעוץ ומכירת מוצרים</li>
              <li>תקשורת: שליחת אישורי הזמנה, עדכונים ומידע רלוונטי</li>
              <li>שיפור השירות: ניתוח וניתוח שימוש לשיפור חווית המשתמש</li>
              <li>עמידה בחוק: קיום חובות חוקיות</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              4. שיתוף מידע עם צדדים שלישיים
            </h2>
            <p className="text-sage-700 mb-4">
              אנו לא מוכרים, סוחרים או מעבירים את המידע האישי שלכם לצדדים
              שלישיים, למעט במקרים הבאים:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>ספקי שירות (עיבוד תשלומים, משלוחים)</li>
              <li>דרישה חוקית</li>
              <li>הסכמתכם המפורשת</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              5. אבטחת מידע
            </h2>
            <p className="text-sage-700 mb-4">
              אנו נוקטים באמצעי אבטחה סבירים להגנה על המידע שלכם, כולל הצפנה
              (SSL), גישה מוגבלת לנתונים, ואחסון מאובטח.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              6. הזכויות שלכם
            </h2>
            <p className="text-sage-700 mb-4">יש לכם זכות:</p>
            <ul className="list-disc list-inside space-y-2 text-sage-700 mb-4">
              <li>לגשת למידע האישי שלכם</li>
              <li>לבקש תיקון מידע לא מדויק</li>
              <li>לבקש מחיקת המידע</li>
              <li>להסיר את עצמכם מרשימות תפוצה</li>
            </ul>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              7. עוגיות (Cookies)
            </h2>
            <p className="text-sage-700 mb-4">
              האתר משתמש בעוגיות לשיפור חווית הגלישה, לזכירת העדפות ולניתוח
              תנועה. ניתן לשנות את הגדרות העוגיות בדפדפן.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              8. שינויים במדיניות
            </h2>
            <p className="text-sage-700 mb-4">
              אנו עשויים לעדכן מדיניות זו מעת לעת. שינויים מהותיים יפורסמו
              באתר.
            </p>

            <h2 className="text-xl font-hebrew font-bold text-sage-900 mt-8 mb-4">
              9. יצירת קשר
            </h2>
            <p className="text-sage-700">
              לשאלות או בקשות בנוגע לפרטיותכם, אנא פנו אלינו:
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
