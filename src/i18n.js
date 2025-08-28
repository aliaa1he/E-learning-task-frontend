import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      app: {
        name: 'E-Learning'
      },
      home: {
        badge: '#1 E‑Learning Platform',
        title: 'Transform Your Learning Journey',
        description: 'Access world‑class courses and learn from industry experts to advance your career.',
        login: 'Login',
        getStarted: 'Get Started',
        watchDemo: 'Watch Demo',
        imageBadge: 'E‑Learning • Anywhere, Anytime'
      },
      dashboard: {
        welcome: 'Welcome Student,',
        examsTitle: 'EXAMS TIME',
        examsCta: 'View exams tips',
        announcements: 'Announcements',
        whatsDue: "What's due",
        noAnnouncements: 'No announcements found.',
        noQuizzes: 'No quizzes found.',
        seeAll: 'See all',
        showLess: 'Show less',
        logout: 'Logout'
      },
      details: {
        announcement: 'Announcement',
        quiz: 'Quiz',
        back: 'Back',
        dashboard: 'Dashboard',
        date: 'Date',
        type: 'Type',
        questions: 'questions'
      }
    }
  },
  ar: {
    translation: {
      app: { name: 'التعلّم الإلكتروني' },
      home: {
        badge: 'منصة التعلّم رقم 1',
        title: 'طوّر رحلتك التعليمية',
        description: 'وصول لدورات عالمية وتعلّم من خبراء الصناعة لتطوير مسيرتك المهنية.',
        login: 'تسجيل الدخول',
        getStarted: 'ابدأ الآن',
        watchDemo: 'شاهد العرض',
        imageBadge: 'تعلم في أي وقت ومكان'
      },
      dashboard: {
        welcome: 'مرحباً بالطالب،',
        examsTitle: 'وقت الامتحانات',
        examsCta: 'عرض نصائح الامتحانات',
        announcements: 'الإعلانات',
        whatsDue: 'المستحق',
        noAnnouncements: 'لا توجد إعلانات',
        noQuizzes: 'لا توجد اختبارات',
        seeAll: 'عرض الكل',
        showLess: 'عرض أقل',
        logout: 'تسجيل الخروج'
      },
      details: {
        announcement: 'إعلان',
        quiz: 'اختبار',
        back: 'رجوع',
        dashboard: 'لوحة التحكم',
        date: 'التاريخ',
        type: 'النوع',
        questions: 'سؤال'
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  })

export default i18n


