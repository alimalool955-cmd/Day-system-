import { LanguageCode } from '../types/system';

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'rtl' | 'ltr';
  locale: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', locale: 'ar-EG' },
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', locale: 'en-US' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', locale: 'fr-FR' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr', locale: 'ru-RU' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', locale: 'es-ES' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', locale: 'de-DE' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr', locale: 'it-IT' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', locale: 'pt-BR' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr', locale: 'tr-TR' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr', locale: 'zh-CN' },
];

export type TranslationKeys = {
  appName: string;
  slogan: string;
  navDashboard: string;
  navEducation: string;
  navPlanner: string;
  navFitness: string;
  navLibrary: string;
  allSections: string;
  todaySummary: string;
  dailyProgress: string;
  completedTasks: string;
  remainingTasks: string;
  nextSession: string;
  currentSubjects: string;
  dailyFitness: string;
  currentBook: string;
  readingProgress: string;
  activeGoals: string;
  dailyHabits: string;
  streak: string;
  weekSummary: string;
  quickShortcuts: string;
  addNote: string;
  addTask: string;
  customizeDashboard: string;
  installApp: string;
  offlineReady: string;
  schoolWindow: string;
  fridayRest: string;
  saturdayDiscover: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  add: string;
  search: string;
};

const BASE_EN: TranslationKeys = {
  appName: 'DAY SYSTEM',
  slogan: 'Build Your Future.',
  navDashboard: 'Home',
  navEducation: 'Education',
  navPlanner: 'Today',
  navFitness: 'Fitness',
  navLibrary: 'Library',
  allSections: 'All Modules',
  todaySummary: 'Today Summary',
  dailyProgress: 'Daily Completion',
  completedTasks: 'Completed',
  remainingTasks: 'Remaining',
  nextSession: 'Next Session',
  currentSubjects: 'Active Subjects',
  dailyFitness: 'Fitness Status',
  currentBook: 'Current Book',
  readingProgress: 'Reading Progress',
  activeGoals: 'Active Goals',
  dailyHabits: 'Daily Habits',
  streak: 'Streak',
  weekSummary: 'Weekly Summary',
  quickShortcuts: 'Quick Shortcuts',
  addNote: 'Quick Note',
  addTask: 'Quick Task',
  customizeDashboard: 'Customize Home',
  installApp: 'Install App',
  offlineReady: 'Offline First',
  schoolWindow: 'School (Sun–Thu)',
  fridayRest: 'Friday Rest Day',
  saturdayDiscover: 'Saturday Discover',
  save: 'Save',
  cancel: 'Cancel',
  edit: 'Edit',
  delete: 'Delete',
  add: 'Add',
  search: 'Search',
};

const BASE_AR: TranslationKeys = {
  appName: 'DAY SYSTEM',
  slogan: 'Build Your Future.',
  navDashboard: 'الرئيسية',
  navEducation: 'التعليم',
  navPlanner: 'اليوم',
  navFitness: 'اللياقة',
  navLibrary: 'المكتبة',
  allSections: 'جميع الأقسام',
  todaySummary: 'ملخص اليوم',
  dailyProgress: 'نسبة الإنجاز اليومية',
  completedTasks: 'المهام المكتملة',
  remainingTasks: 'المهام المتبقية',
  nextSession: 'الجلسة القادمة',
  currentSubjects: 'المواد الحالية',
  dailyFitness: 'حالة اللياقة',
  currentBook: 'آخر كتاب',
  readingProgress: 'تقدم القراءة',
  activeGoals: 'الأهداف النشطة',
  dailyHabits: 'العادات اليومية',
  streak: 'سلسلة الاستمرارية',
  weekSummary: 'ملخص الأسبوع',
  quickShortcuts: 'الاختصارات السريعة',
  addNote: 'إضافة ملاحظة',
  addTask: 'إضافة مهمة',
  customizeDashboard: 'تخصيص الرئيسية',
  installApp: 'تثبيت التطبيق',
  offlineReady: 'يعمل دون إنترنت',
  schoolWindow: 'المدرسة (الأحد–الخميس)',
  fridayRest: 'الجمعة يوم راحة',
  saturdayDiscover: 'السبت للتعلم العشوائي',
  save: 'حفظ',
  cancel: 'إلغاء',
  edit: 'تعديل',
  delete: 'حذف',
  add: 'إضافة',
  search: 'بحث',
};

const OVERRIDES: Partial<Record<LanguageCode, Partial<TranslationKeys>>> = {
  fr: {
    navDashboard: 'Accueil',
    navEducation: 'Éducation',
    navPlanner: 'Agenda',
    navFitness: 'Fitness',
    navLibrary: 'Bibliothèque',
    allSections: 'Tous les modules',
    todaySummary: 'Résumé du jour',
    dailyProgress: 'Progrès du jour',
    completedTasks: 'Terminées',
    remainingTasks: 'Restantes',
    nextSession: 'Prochaine séance',
    save: 'Enregistrer',
    cancel: 'Annuler',
    add: 'Ajouter',
  },
  es: {
    navDashboard: 'Inicio',
    navEducation: 'Educación',
    navPlanner: 'Hoy',
    navFitness: 'Fitness',
    navLibrary: 'Biblioteca',
    allSections: 'Todos los módulos',
    todaySummary: 'Resumen de hoy',
    dailyProgress: 'Progreso diario',
    completedTasks: 'Completadas',
    remainingTasks: 'Pendientes',
    nextSession: 'Próxima sesión',
    save: 'Guardar',
    cancel: 'Cancelar',
    add: 'Añadir',
  },
  de: {
    navDashboard: 'Start',
    navEducation: 'Bildung',
    navPlanner: 'Heute',
    navFitness: 'Fitness',
    navLibrary: 'Bibliothek',
    allSections: 'Alle Module',
    todaySummary: 'Tagesübersicht',
    dailyProgress: 'Tagesfortschritt',
    completedTasks: 'Erledigt',
    remainingTasks: 'Offen',
    nextSession: 'Nächste Einheit',
    save: 'Speichern',
    cancel: 'Abbrechen',
    add: 'Hinzufügen',
  },
  ru: {
    navDashboard: 'Главная',
    navEducation: 'Обучение',
    navPlanner: 'Сегодня',
    navFitness: 'Фитнес',
    navLibrary: 'Библиотека',
    allSections: 'Все разделы',
    todaySummary: 'Итоги дня',
    dailyProgress: 'Прогресс дня',
    completedTasks: 'Выполнено',
    remainingTasks: 'Осталось',
    nextSession: 'Следующее занятие',
    save: 'Сохранить',
    cancel: 'Отмена',
    add: 'Добавить',
  },
  it: {
    navDashboard: 'Home',
    navEducation: 'Studio',
    navPlanner: 'Oggi',
    navFitness: 'Fitness',
    navLibrary: 'Libreria',
    allSections: 'Tutti i moduli',
    todaySummary: 'Riepilogo di oggi',
    save: 'Salva',
    cancel: 'Annulla',
    add: 'Aggiungi',
  },
  pt: {
    navDashboard: 'Início',
    navEducation: 'Educação',
    navPlanner: 'Hoje',
    navFitness: 'Fitness',
    navLibrary: 'Biblioteca',
    allSections: 'Todos os módulos',
    todaySummary: 'Resumo de hoje',
    save: 'Salvar',
    cancel: 'Cancelar',
    add: 'Adicionar',
  },
  tr: {
    navDashboard: 'Ana Sayfa',
    navEducation: 'Eğitim',
    navPlanner: 'Bugün',
    navFitness: 'Fitness',
    navLibrary: 'Kütüphane',
    allSections: 'Tüm Bölümler',
    todaySummary: 'Günün Özeti',
    save: 'Kaydet',
    cancel: 'İptal',
    add: 'Ekle',
  },
  zh: {
    navDashboard: '首页',
    navEducation: '学习',
    navPlanner: '今日',
    navFitness: '健身',
    navLibrary: '图书馆',
    allSections: '全部模块',
    todaySummary: '今日概览',
    save: '保存',
    cancel: '取消',
    add: '添加',
  },
};

export function getTranslations(lang: LanguageCode): TranslationKeys {
  if (lang === 'ar') return BASE_AR;
  return { ...BASE_EN, ...(OVERRIDES[lang] ?? {}) };
}

export function getLanguageMeta(lang: LanguageCode): LanguageMeta {
  return LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
}
