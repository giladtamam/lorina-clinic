import type { Course } from '../types'

export const course: Course = {
  id: 'tcm-nutrition-foundations',
  title: 'יסודות התזונה על פי הרפואה הסינית והרמב״ם',
  subtitle: 'קורס מקיף לבניית אורח חיים בריא ומאוזן',
  description: `קורס זה משלב את עקרונות התזונה העתיקים של הרפואה הסינית המסורתית עם תובנות הרמב״ם לגבי בריאות ותזונה. תלמדו כיצד להתאים את התזונה שלכם לחוקתכם האישית, לעונות השנה ולמצב הבריאותי שלכם.

הקורס מיועד לכל מי שמעוניין להעמיק בהבנת הקשר בין תזונה לבריאות, ולרכוש כלים מעשיים ליישום בחיי היומיום.`,
  price: 497,
  currency: 'ILS',
  duration: 'כ-8 שעות צפייה',
  instructor: 'לורינה',
  outcomes: [
    'הבנת עקרונות התזונה ברפואה הסינית',
    'זיהוי החוקה האישית שלכם',
    'בניית תפריט מותאם אישית',
    'הכרת צמחי מרפא וצמחי תבלין',
    'התאמת התזונה לעונות השנה',
    'שיפור העיכול והאנרגיה',
  ],
  audience: [
    'מתעניינים בתזונה טבעית ובריאה',
    'מי שמחפש גישה הוליסטית לבריאות',
    'מטפלים שרוצים להרחיב את הידע שלהם',
    'כל מי שרוצה להבין את גופו טוב יותר',
  ],
  requirements: [
    'אין צורך ברקע קודם',
    'מחשב או טלפון עם חיבור אינטרנט',
    'נכונות ללמוד וליישם',
  ],
  modules: [
    {
      id: 'module-1',
      title: 'מבוא לרפואה הסינית ותזונת הרמב״ם',
      lessons: [
        {
          id: 'lesson-1-1',
          title: 'עקרונות הרפואה הסינית',
          duration: '25 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'סקירה של יסודות הרפואה הסינית: יין ויאנג, חמשת האלמנטים ומערכת המרידיאנים.',
        },
        {
          id: 'lesson-1-2',
          title: 'גישת הרמב״ם לבריאות',
          duration: '20 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'הכרות עם עקרונות הרמב״ם לחיים בריאים ואיך הם מתחברים לרפואה הסינית.',
        },
        {
          id: 'lesson-1-3',
          title: 'המשותף והשונה',
          duration: '15 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'כיצד שתי הגישות משלימות זו את זו לתמונה שלמה של בריאות.',
        },
      ],
    },
    {
      id: 'module-2',
      title: 'זיהוי החוקה האישית',
      lessons: [
        {
          id: 'lesson-2-1',
          title: 'סוגי החוקות ברפואה הסינית',
          duration: '30 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'הכרת 9 סוגי החוקות העיקריים וכיצד לזהות את החוקה שלכם.',
        },
        {
          id: 'lesson-2-2',
          title: 'שאלון חוקה אישי',
          duration: '20 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'מילוי שאלון מודרך לזיהוי החוקה האישית שלכם.',
        },
        {
          id: 'lesson-2-3',
          title: 'התאמת התזונה לחוקה',
          duration: '35 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'עקרונות מעשיים להתאמת מזונות לסוג החוקה שלכם.',
        },
      ],
    },
    {
      id: 'module-3',
      title: 'תזונה לפי עונות השנה',
      lessons: [
        {
          id: 'lesson-3-1',
          title: 'עקרונות התזונה העונתית',
          duration: '25 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'למה חשוב לאכול לפי העונות ואיך זה משפיע על הבריאות.',
        },
        {
          id: 'lesson-3-2',
          title: 'תזונת אביב וקיץ',
          duration: '30 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'מזונות מומלצים ומתכונים לחודשים החמים.',
        },
        {
          id: 'lesson-3-3',
          title: 'תזונת סתיו וחורף',
          duration: '30 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'מזונות מומלצים ומתכונים לחודשים הקרים.',
        },
      ],
    },
    {
      id: 'module-4',
      title: 'צמחי מרפא ותבלינים',
      lessons: [
        {
          id: 'lesson-4-1',
          title: 'מבוא לצמחי מרפא',
          duration: '25 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'עקרונות השימוש בצמחי מרפא ברפואה הסינית.',
        },
        {
          id: 'lesson-4-2',
          title: '10 הצמחים החשובים ביותר',
          duration: '40 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'סקירה מעמיקה של 10 צמחים נפוצים ושימושיים.',
        },
        {
          id: 'lesson-4-3',
          title: 'תבלינים במטבח הבריא',
          duration: '30 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'כיצד להשתמש בתבלינים יומיומיים לשיפור הבריאות.',
        },
      ],
    },
    {
      id: 'module-5',
      title: 'יישום מעשי',
      lessons: [
        {
          id: 'lesson-5-1',
          title: 'בניית תפריט שבועי',
          duration: '35 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'הנחיות מעשיות לבניית תפריט מאוזן לפי העקרונות שלמדנו.',
        },
        {
          id: 'lesson-5-2',
          title: 'טיפים למטבח הבריא',
          duration: '25 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'שיטות בישול, שילובי מזונות וטיפים לשמירה על ערך תזונתי.',
        },
        {
          id: 'lesson-5-3',
          title: 'סיכום ושאלות נפוצות',
          duration: '20 דקות',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'סיכום הקורס, מענה על שאלות נפוצות והמשך הדרך.',
        },
      ],
    },
  ],
}
