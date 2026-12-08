import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_GLOSSARY, INITIAL_SUBJECTS } from '../data/curriculum';
import { getLanguageMeta } from '../data/i18n';
import {
  INITIAL_BOOKS,
  INITIAL_DISCOVER_TOPICS,
  INITIAL_EXERCISES,
  INITIAL_GOALS,
  INITIAL_HABITS,
} from '../data/libraryAndWisdom';
import { THEME_PRESETS } from '../data/themes';
import {
  BookItem,
  DaySystemState,
  DiscoverTopic,
  GlossaryTerm,
  HabitItem,
  JournalEntry,
  Lecture,
  NoteItem,
  PersonalGoal,
  PlannerSession,
  QuoteItem,
  SubjectCourse,
  ThemePreset,
  UserSettings,
} from '../types/system';

const STORAGE_KEY = 'day_system_state_v1';

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysStr(base: string, days: number): string {
  const d = new Date(`${base}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function buildDefaultSessions(): PlannerSession[] {
  const today = getTodayStr();
  const list: PlannerSession[] = [];
  for (let offset = -1; offset <= 6; offset++) {
    const date = addDaysStr(today, offset);
    const dow = new Date(`${date}T12:00:00`).getDay(); // 0=Sun..6=Sat

    if (dow === 5) {
      // Friday: Rest Day
      list.push({
        id: `ses-${date}-rest`,
        title: 'يوم الراحة والاستشفاء الأسبوعي',
        description: 'الراحة جزء أساسي من التطور — وقت مفتوح للهدوء والقراءة الحرة دون ضغط.',
        date,
        startTime: '10:00',
        endTime: '11:30',
        category: 'rest',
        priority: 'medium',
        completed: offset < 0,
        recurrence: 'weekly',
      });
      continue;
    }

    if (dow === 6) {
      // Saturday: Discover Random Learning + Weekly Review
      list.push(
        {
          id: `ses-${date}-sat1`,
          title: 'جلسة السبت: التعلم العشوائي والاستكشاف',
          description: 'استكشاف موضوع جديد من قسم الدحيح، النظريات، الفضاء، أو علم النفس.',
          date,
          startTime: '10:00',
          endTime: '11:15',
          category: 'discover',
          priority: 'high',
          completed: offset < 0,
          recurrence: 'weekly',
        },
        {
          id: `ses-${date}-sat2`,
          title: 'المراجعة الأسبوعية الشاملة (اليوم السابع)',
          description: 'مراجعة محاضرات الأسبوع، المصطلحات الصعبة، وتحديث خطة الأسبوع القادم.',
          date,
          startTime: '17:00',
          endTime: '18:00',
          category: 'study',
          priority: 'high',
          completed: offset < 0,
          recurrence: 'weekly',
        },
        {
          id: `ses-${date}-sat3`,
          title: 'قراءة كتاب الأسبوع الأجنبي المترجم',
          description: 'قراءة 20 صفحة وتدوين الأفكار والاقتباسات المهمة.',
          date,
          startTime: '20:00',
          endTime: '20:45',
          category: 'reading',
          priority: 'medium',
          completed: offset < 0,
          recurrence: 'weekly',
        }
      );
      continue;
    }

    // Sun–Thu: Morning Session + School (12:00-16:00) + Evening Sessions + Fitness + Reading
    list.push(
      {
        id: `ses-${date}-1`,
        title: dow % 2 === 0 ? 'المعدات الثقيلة والديزل — جلسة صباحية' : 'الرياضيات التأسيسية — جبر وهندسة',
        description: 'دراسة المحاضرة المجدولة مع تدوين المفاهيم والمصطلحات الجديدة.',
        date,
        startTime: '08:30',
        endTime: '09:30',
        category: 'study',
        priority: 'high',
        completed: offset < 0 || (offset === 0 && true),
        recurrence: 'daily',
        subjectId: dow % 2 === 0 ? 'subj-heavy-diesel' : 'subj-math',
      },
      {
        id: `ses-${date}-2`,
        title: dow % 2 === 0 ? 'اللغة الإنجليزية — مفردات وقواعد' : 'العلوم — فيزياء وكيمياء وأحياء',
        description: 'تطبيق عملي وحل أمثلة مع إضافة المصطلحات الجديدة للقاموس.',
        date,
        startTime: '10:00',
        endTime: '11:00',
        category: 'study',
        priority: 'medium',
        completed: offset < 0,
        recurrence: 'none',
        subjectId: dow % 2 === 0 ? 'subj-english' : 'subj-science',
      },
      {
        id: `ses-${date}-school`,
        title: 'دوام المدرسة',
        description: 'الأوقات الرسمية للمدرسة من الأحد إلى الخميس (12:00 – 16:00).',
        date,
        startTime: '12:00',
        endTime: '16:00',
        category: 'school',
        priority: 'high',
        completed: offset < 0,
        isSchoolLocked: true,
        recurrence: 'daily',
      },
      {
        id: `ses-${date}-fit`,
        title: 'لياقة منزلية + Shadow Boxing غير احتكاكي',
        description: 'إحماء، مرونة، قوة أساسية، وتهدئة حسب الطاقة دون إجهاد.',
        date,
        startTime: '17:00',
        endTime: '17:45',
        category: 'fitness',
        priority: 'medium',
        completed: offset < 0,
        recurrence: 'daily',
      },
      {
        id: `ses-${date}-3`,
        title: 'التاريخ والحضارات / مراجعة مسائية',
        description: 'ربط التسلسل الزمني واستكمال المهام الدراسية المتبقية.',
        date,
        startTime: '18:30',
        endTime: '19:30',
        category: 'study',
        priority: 'medium',
        completed: offset < 0,
        recurrence: 'none',
        subjectId: 'subj-history',
      },
      {
        id: `ses-${date}-read`,
        title: 'قراءة كتاب الأسبوع المترجم',
        description: 'قراءة 15 صفحة يوميًا وحفظ الاقتباسات في المكتبة.',
        date,
        startTime: '20:30',
        endTime: '21:15',
        category: 'reading',
        priority: 'low',
        completed: offset < 0,
        recurrence: 'daily',
      }
    );
  }
  return list;
}

const DEFAULT_SETTINGS: UserSettings = {
  userName: 'المستخدم',
  welcomeMessage: 'ابني يومك بانضباط هادئ وخطوات ثابتة.',
  language: 'ar',
  themeId: 'black-gold',
  fontScale: 1,
  fontFamily: 'cairo',
  cardStyle: 'rounded',
  clockStyle: '24h',
  hiddenSections: [],
  favoriteSections: ['heavy-diesel', 'analytics', 'discover', 'habits'],
  dashboardCards: [
    { id: 'progress', labelKey: 'dailyProgress', visible: true },
    { id: 'nextSession', labelKey: 'nextSession', visible: true },
    { id: 'subjects', labelKey: 'currentSubjects', visible: true },
    { id: 'fitness', labelKey: 'dailyFitness', visible: true },
    { id: 'reading', labelKey: 'currentBook', visible: true },
    { id: 'goalsHabits', labelKey: 'activeGoals', visible: true },
    { id: 'weekSummary', labelKey: 'weekSummary', visible: true },
    { id: 'wisdom', labelKey: 'wisdom', visible: true },
  ],
  notificationsEnabled: true,
  doNotDisturb: false,
  notificationSound: 'chime',
  pinLockEnabled: false,
  pinCode: '1234',
  biometricReady: false,
  schoolLockEnabled: true,
  schoolStartTime: '12:00',
  schoolEndTime: '16:00',
  fridayRestEnabled: true,
  saturdayDiscoverEnabled: true,
  planStartWeek: 1,
  fiveMonthPhaseUnlocked: false,
  futurePhases: [
    { id: 'fp-1', title: 'الخطة التأسيسية الأولى (20 أسبوعًا)', months: 5, status: 'active' },
    { id: 'fp-2', title: 'مرحلة البناء المتقدم والتطبيق (5 أشهر إضافية)', months: 5, status: 'planned' },
  ],
};

function createInitialState(): DaySystemState {
  const today = getTodayStr();
  return {
    settings: DEFAULT_SETTINGS,
    subjects: INITIAL_SUBJECTS,
    glossary: INITIAL_GLOSSARY,
    sessions: buildDefaultSessions(),
    books: INITIAL_BOOKS,
    discoverTopics: INITIAL_DISCOVER_TOPICS,
    exercises: INITIAL_EXERCISES,
    fitnessLogs: [
      { id: 'fl-1', date: addDaysStr(today, -1), minutes: 42, exercisesCompleted: ['ex-1', 'ex-2', 'ex-6'], energyLevel: 'normal', notes: 'أداء متوازن وتنفس مستقر' },
      { id: 'fl-2', date: addDaysStr(today, -2), minutes: 35, exercisesCompleted: ['ex-1', 'ex-4', 'ex-7'], energyLevel: 'high', notes: 'تركيز ممتاز في المرونة والقوة' },
    ],
    restDays: [5],
    goals: INITIAL_GOALS,
    journal: [
      {
        id: 'jr-1',
        date: today,
        events: 'بدء تنظيم جدول اليوم والمراجعة المنظمة لمسار المعدات الثقيلة والديزل.',
        thoughts: 'الهدوء والتركيز في جلسة واحدة أفضل من التشتت بين عدة مهام.',
        achievements: 'إتمام المحاضرة الأولى في الحفارات ومراجعة 10 مصطلحات.',
        skillsLearned: 'مكونات الهيكل السفلي Undercarriage ومضخة الهيدروليك.',
        calmReflection: 'تقدم اليوم مرضٍ دون جلد للذات.',
      },
    ],
    habits: INITIAL_HABITS,
    favoriteQuotes: ['qt-1', 'qt-2'],
    customQuotes: [],
    notes: [
      {
        id: 'note-1',
        title: 'ملخص دائرة الديزل رباعية الأشواط',
        content: '1. السحب (Intake)  2. الضغط (Compression)  3. القدرة (Power)  4. العادم (Exhaust). نسبة الانضغاط العالية ترفع حرارة الهواء لاشتعال الوقود تلقائيًا.',
        category: 'تعليم',
        date: today,
        pinned: true,
        linkedType: 'subject',
        linkedLabel: 'المعدات الثقيلة والديزل',
        checklist: [
          { id: 'ck-1', text: 'رسم دورة الأشواط الأربعة', done: true },
          { id: 'ck-2', text: 'مراجعة مكونات نظام الوقود', done: false },
        ],
      },
    ],
    notifications: [
      { id: 'n-1', title: 'موعد دوام المدرسة', body: 'تذكير: المدرسة من 12:00 إلى 16:00 (الأحد–الخميس).', type: 'task', time: '11:45', read: false },
      { id: 'n-2', title: 'قراءة كتاب الأسبوع', body: 'لا تنسَ قراءة 15 صفحة من كتاب تأملات اليوم.', type: 'reading', time: '20:15', read: false },
      { id: 'n-3', title: 'تذكير اللياقة والراحة', body: 'استمع لجسمك — لا تجبر نفسك على التمرين عند التعب.', type: 'fitness', time: '16:50', read: true },
    ],
    activityLog: [
      { id: 'act-1', date: today, action: 'تهيئة قاعدة البيانات المحلية DAY SYSTEM' },
    ],
    mathReviewProblems: [
      { id: 'mr-1', title: 'حساب حجم أسطوانة هيدروليكية قطرها 10cm وارتفاعها 60cm', formula: 'V = π r² h ≈ 4712.4 cm³', solved: false },
      { id: 'mr-2', title: 'حل المتباينة: 2x - 5 ≤ 11', formula: 'x ≤ 8', solved: true },
    ],
    englishErrors: [
      { id: 'ee-1', wrong: 'He go to school every day.', correct: 'He goes to school every day.', rule: 'Present Simple: إضافة s مع he/she/it' },
      { id: 'ee-2', wrong: 'I am agree with the plan.', correct: 'I agree with the plan.', rule: 'Agree فعل أساسي لا يسبقه am' },
    ],
  };
}

interface DaySystemContextValue {
  state: DaySystemState;
  activeTheme: ThemePreset;
  setState: React.Dispatch<React.SetStateAction<DaySystemState>>;
  updateSettings: (partial: Partial<UserSettings>) => void;
  toggleSessionComplete: (id: string) => void;
  addSession: (session: Omit<PlannerSession, 'id'>) => void;
  updateSession: (id: string, partial: Partial<PlannerSession>) => void;
  deleteSession: (id: string) => void;
  copyDaySchedule: (fromDate: string, toDate: string) => number;
  detectScheduleConflicts: (date: string) => [PlannerSession, PlannerSession][];
  toggleLectureComplete: (subjectId: string, lectureId: string) => void;
  toggleLectureReview: (subjectId: string, lectureId: string) => void;
  updateLectureNotes: (subjectId: string, lectureId: string, notes: string) => void;
  addSubject: (name: string, nameEn: string, level: SubjectCourse['level'], goal: string) => void;
  renameSubject: (id: string, name: string) => void;
  deleteSubject: (id: string) => void;
  addLectureToSubject: (subjectId: string, unitId: string, lessonId: string, lecture: Omit<Lecture, 'id' | 'number'>) => void;
  addGlossaryTerm: (term: Omit<GlossaryTerm, 'id'>) => void;
  toggleGlossaryFlag: (id: string, field: 'isHard' | 'isFavorite') => void;
  addBook: (book: Omit<BookItem, 'id'>) => void;
  updateBook: (id: string, partial: Partial<BookItem>) => void;
  deleteBook: (id: string) => void;
  toggleDiscoverField: (id: string, field: 'studied' | 'saved', notes?: string) => void;
  toggleExerciseToday: (id: string) => void;
  logFitnessSession: (minutes: number, energyLevel: 'high' | 'normal' | 'tired', notes: string) => void;
  toggleHabitToday: (id: string) => void;
  addHabit: (title: string, time: string, frequency: 'daily' | 'weekly') => void;
  deleteHabit: (id: string) => void;
  addGoal: (title: string, horizon: 'short' | 'long', category: string, stepTitles: string[]) => void;
  toggleGoalStep: (goalId: string, stepId: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  addNote: (note: Omit<NoteItem, 'id'>) => void;
  updateNote: (id: string, partial: Partial<NoteItem>) => void;
  deleteNote: (id: string) => void;
  toggleQuoteFavorite: (id: string) => void;
  addCustomQuote: (text: string, author: string, topic: QuoteItem['topic']) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => { ok: boolean; error?: string };
  resetAllDefaults: () => void;
  logAction: (action: string) => void;
}

const DaySystemContext = createContext<DaySystemContextValue | null>(null);

export const DaySystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<DaySystemState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DaySystemState;
        if (parsed && parsed.settings && Array.isArray(parsed.subjects)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to fresh initial state if corrupted
    }
    return createInitialState();
  });

  const activeTheme = useMemo<ThemePreset>(() => {
    const base = THEME_PRESETS.find((t) => t.id === state.settings.themeId) ?? THEME_PRESETS[0];
    return {
      ...base,
      ...(state.settings.customColors ?? {}),
    };
  }, [state.settings.themeId, state.settings.customColors]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota issues silently
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    const langMeta = getLanguageMeta(state.settings.language);
    root.lang = langMeta.code;
    root.dir = langMeta.dir;
    if (activeTheme.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.setProperty('--ds-bg', activeTheme.bg);
    root.style.setProperty('--ds-surface', activeTheme.surface);
    root.style.setProperty('--ds-surface-alt', activeTheme.surfaceAlt);
    root.style.setProperty('--ds-text', activeTheme.text);
    root.style.setProperty('--ds-muted', activeTheme.muted);
    root.style.setProperty('--ds-accent', activeTheme.accent);
    root.style.setProperty('--ds-accent-fg', activeTheme.accentFg);
    root.style.setProperty('--ds-border', activeTheme.border);
    root.style.setProperty('--ds-font-scale', String(state.settings.fontScale));
    const radiusMap = { sharp: '6px', rounded: '16px', soft: '24px' };
    root.style.setProperty('--ds-radius', radiusMap[state.settings.cardStyle]);

    const fontMap = {
      cairo: "'Cairo', 'Plus Jakarta Sans', sans-serif",
      outfit: "'Outfit', 'Cairo', sans-serif",
      mono: "'JetBrains Mono', 'Cairo', monospace",
    };
    document.body.style.fontFamily = fontMap[state.settings.fontFamily];
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', activeTheme.bg);
  }, [activeTheme, state.settings.language, state.settings.fontScale, state.settings.cardStyle, state.settings.fontFamily]);

  const logAction = (action: string) => {
    setState((prev) => ({
      ...prev,
      activityLog: [
        { id: `act-${Date.now()}`, date: new Date().toISOString().slice(0, 16).replace('T', ' '), action },
        ...prev.activityLog.slice(0, 49),
      ],
    }));
  };

  const updateSettings = (partial: Partial<UserSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } }));
  };

  const toggleSessionComplete = (id: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s)),
    }));
  };

  const addSession = (session: Omit<PlannerSession, 'id'>) => {
    setState((prev) => ({
      ...prev,
      sessions: [...prev.sessions, { ...session, id: `ses-${Date.now()}` }],
    }));
  };

  const updateSession = (id: string, partial: Partial<PlannerSession>) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === id ? { ...s, ...partial } : s)),
    }));
  };

  const deleteSession = (id: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((s) => s.id !== id),
    }));
  };

  const copyDaySchedule = (fromDate: string, toDate: string): number => {
    const source = state.sessions.filter((s) => s.date === fromDate);
    if (source.length === 0) return 0;
    const clones: PlannerSession[] = source.map((s, idx) => ({
      ...s,
      id: `ses-${Date.now()}-${idx}`,
      date: toDate,
      completed: false,
    }));
    setState((prev) => ({
      ...prev,
      sessions: [...prev.sessions.filter((s) => s.date !== toDate), ...clones],
    }));
    return clones.length;
  };

  const detectScheduleConflicts = (date: string): [PlannerSession, PlannerSession][] => {
    const daySessions = state.sessions
      .filter((s) => s.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    const conflicts: [PlannerSession, PlannerSession][] = [];
    for (let i = 0; i < daySessions.length; i++) {
      for (let j = i + 1; j < daySessions.length; j++) {
        if (daySessions[i].endTime > daySessions[j].startTime) {
          conflicts.push([daySessions[i], daySessions[j]]);
        }
      }
    }
    return conflicts;
  };

  const toggleLectureComplete = (subjectId: string, lectureId: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((sub) =>
        sub.id !== subjectId
          ? sub
          : {
              ...sub,
              units: sub.units.map((u) => ({
                ...u,
                lessons: u.lessons.map((l) => ({
                  ...l,
                  lectures: l.lectures.map((lec) =>
                    lec.id === lectureId ? { ...lec, completed: !lec.completed } : lec
                  ),
                })),
              })),
            }
      ),
    }));
  };

  const toggleLectureReview = (subjectId: string, lectureId: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((sub) =>
        sub.id !== subjectId
          ? sub
          : {
              ...sub,
              units: sub.units.map((u) => ({
                ...u,
                lessons: u.lessons.map((l) => ({
                  ...l,
                  lectures: l.lectures.map((lec) =>
                    lec.id === lectureId ? { ...lec, needsReview: !lec.needsReview } : lec
                  ),
                })),
              })),
            }
      ),
    }));
  };

  const updateLectureNotes = (subjectId: string, lectureId: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((sub) =>
        sub.id !== subjectId
          ? sub
          : {
              ...sub,
              units: sub.units.map((u) => ({
                ...u,
                lessons: u.lessons.map((l) => ({
                  ...l,
                  lectures: l.lectures.map((lec) =>
                    lec.id === lectureId ? { ...lec, notes } : lec
                  ),
                })),
              })),
            }
      ),
    }));
  };

  const addSubject = (name: string, nameEn: string, level: SubjectCourse['level'], goal: string) => {
    const newSub: SubjectCourse = {
      id: `subj-${Date.now()}`,
      track: 'custom',
      name,
      nameEn,
      level,
      goal,
      units: [
        {
          id: `u-${Date.now()}`,
          title: 'الوحدة الأولى',
          lessons: [
            {
              id: `l-${Date.now()}`,
              title: 'الدرس التمهيدي',
              lectures: [],
            },
          ],
        },
      ],
    };
    setState((prev) => ({ ...prev, subjects: [...prev.subjects, newSub] }));
  };

  const renameSubject = (id: string, name: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) => (s.id === id ? { ...s, name } : s)),
    }));
  };

  const deleteSubject = (id: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== id),
    }));
  };

  const addLectureToSubject = (
    subjectId: string,
    unitId: string,
    lessonId: string,
    lecture: Omit<Lecture, 'id' | 'number'>
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((sub) => {
        if (sub.id !== subjectId) return sub;
        const totalExisting = sub.units.reduce(
          (acc, u) => acc + u.lessons.reduce((la, l) => la + l.lectures.length, 0),
          0
        );
        return {
          ...sub,
          units: sub.units.map((u) =>
            u.id !== unitId
              ? u
              : {
                  ...u,
                  lessons: u.lessons.map((l) =>
                    l.id !== lessonId
                      ? l
                      : {
                          ...l,
                          lectures: [
                            ...l.lectures,
                            { ...lecture, id: `lec-${Date.now()}`, number: totalExisting + 1 },
                          ],
                        }
                  ),
                }
          ),
        };
      }),
    }));
  };

  const addGlossaryTerm = (term: Omit<GlossaryTerm, 'id'>) => {
    setState((prev) => ({
      ...prev,
      glossary: [{ ...term, id: `gl-${Date.now()}` }, ...prev.glossary],
    }));
  };

  const toggleGlossaryFlag = (id: string, field: 'isHard' | 'isFavorite') => {
    setState((prev) => ({
      ...prev,
      glossary: prev.glossary.map((g) => (g.id === id ? { ...g, [field]: !g[field] } : g)),
    }));
  };

  const addBook = (book: Omit<BookItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      books: [{ ...book, id: `bk-${Date.now()}` }, ...prev.books],
    }));
  };

  const updateBook = (id: string, partial: Partial<BookItem>) => {
    setState((prev) => ({
      ...prev,
      books: prev.books.map((b) => (b.id === id ? { ...b, ...partial } : b)),
    }));
  };

  const deleteBook = (id: string) => {
    setState((prev) => ({
      ...prev,
      books: prev.books.filter((b) => b.id !== id),
    }));
  };

  const toggleDiscoverField = (id: string, field: 'studied' | 'saved', notes?: string) => {
    const today = getTodayStr();
    setState((prev) => ({
      ...prev,
      discoverTopics: prev.discoverTopics.map((d) =>
        d.id !== id
          ? d
          : {
              ...d,
              [field]: notes !== undefined ? d[field] : !d[field],
              studiedDate: field === 'studied' && !d.studied ? today : d.studiedDate,
              notes: notes !== undefined ? notes : d.notes,
            }
      ),
    }));
  };

  const toggleExerciseToday = (id: string) => {
    setState((prev) => ({
      ...prev,
      exercises: prev.exercises.map((e) =>
        e.id === id ? { ...e, completedToday: !e.completedToday } : e
      ),
    }));
  };

  const logFitnessSession = (minutes: number, energyLevel: 'high' | 'normal' | 'tired', notes: string) => {
    const today = getTodayStr();
    const doneIds = state.exercises.filter((e) => e.completedToday).map((e) => e.id);
    setState((prev) => ({
      ...prev,
      fitnessLogs: [
        { id: `fl-${Date.now()}`, date: today, minutes, exercisesCompleted: doneIds, energyLevel, notes },
        ...prev.fitnessLogs,
      ],
    }));
  };

  const toggleHabitToday = (id: string) => {
    const today = getTodayStr();
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== id) return h;
        const hasToday = h.completedDates.includes(today);
        return {
          ...h,
          streak: hasToday ? Math.max(0, h.streak - 1) : h.streak + 1,
          completedDates: hasToday
            ? h.completedDates.filter((d) => d !== today)
            : [...h.completedDates, today],
        };
      }),
    }));
  };

  const addHabit = (title: string, time: string, frequency: 'daily' | 'weekly') => {
    const newHabit: HabitItem = {
      id: `hab-${Date.now()}`,
      title,
      time,
      frequency,
      streak: 0,
      completedDates: [],
    };
    setState((prev) => ({ ...prev, habits: [...prev.habits, newHabit] }));
  };

  const deleteHabit = (id: string) => {
    setState((prev) => ({ ...prev, habits: prev.habits.filter((h) => h.id !== id) }));
  };

  const addGoal = (title: string, horizon: 'short' | 'long', category: string, stepTitles: string[]) => {
    const newGoal: PersonalGoal = {
      id: `goal-${Date.now()}`,
      title,
      horizon,
      category,
      steps: stepTitles.filter(Boolean).map((st, idx) => ({ id: `gs-${Date.now()}-${idx}`, title: st, done: false })),
    };
    setState((prev) => ({ ...prev, goals: [newGoal, ...prev.goals] }));
  };

  const toggleGoalStep = (goalId: string, stepId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id !== goalId
          ? g
          : {
              ...g,
              steps: g.steps.map((st) => (st.id === stepId ? { ...st, done: !st.done } : st)),
            }
      ),
    }));
  };

  const addJournalEntry = (entry: Omit<JournalEntry, 'id'>) => {
    setState((prev) => ({
      ...prev,
      journal: [{ ...entry, id: `jr-${Date.now()}` }, ...prev.journal],
    }));
  };

  const addNote = (note: Omit<NoteItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      notes: [{ ...note, id: `note-${Date.now()}` }, ...prev.notes],
    }));
  };

  const updateNote = (id: string, partial: Partial<NoteItem>) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === id ? { ...n, ...partial } : n)),
    }));
  };

  const deleteNote = (id: string) => {
    setState((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }));
  };

  const toggleQuoteFavorite = (id: string) => {
    setState((prev) => ({
      ...prev,
      favoriteQuotes: prev.favoriteQuotes.includes(id)
        ? prev.favoriteQuotes.filter((q) => q !== id)
        : [...prev.favoriteQuotes, id],
    }));
  };

  const addCustomQuote = (text: string, author: string, topic: QuoteItem['topic']) => {
    setState((prev) => ({
      ...prev,
      customQuotes: [{ id: `cqt-${Date.now()}`, text, author: author || 'ملاحظة شخصية', topic, isCustom: true }, ...prev.customQuotes],
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const clearNotifications = () => {
    setState((prev) => ({ ...prev, notifications: [] }));
  };

  const exportBackupJson = () => {
    return JSON.stringify(
      {
        app: 'DAY SYSTEM',
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  };

  const importBackupJson = (raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw);
      const data = parsed?.data ?? parsed;
      if (!data || !data.settings || !Array.isArray(data.subjects)) {
        return { ok: false, error: 'صيغة النسخة الاحتياطية غير صالحة.' };
      }
      setState(data);
      return { ok: true };
    } catch {
      return { ok: false, error: 'تعذر قراءة ملف JSON.' };
    }
  };

  const resetAllDefaults = () => {
    const fresh = createInitialState();
    setState(fresh);
  };

  return (
    <DaySystemContext.Provider
      value={{
        state,
        activeTheme,
        setState,
        updateSettings,
        toggleSessionComplete,
        addSession,
        updateSession,
        deleteSession,
        copyDaySchedule,
        detectScheduleConflicts,
        toggleLectureComplete,
        toggleLectureReview,
        updateLectureNotes,
        addSubject,
        renameSubject,
        deleteSubject,
        addLectureToSubject,
        addGlossaryTerm,
        toggleGlossaryFlag,
        addBook,
        updateBook,
        deleteBook,
        toggleDiscoverField,
        toggleExerciseToday,
        logFitnessSession,
        toggleHabitToday,
        addHabit,
        deleteHabit,
        addGoal,
        toggleGoalStep,
        addJournalEntry,
        addNote,
        updateNote,
        deleteNote,
        toggleQuoteFavorite,
        addCustomQuote,
        markNotificationRead,
        clearNotifications,
        exportBackupJson,
        importBackupJson,
        resetAllDefaults,
        logAction,
      }}
    >
      {children}
    </DaySystemContext.Provider>
  );
};

export function useDaySystem() {
  const ctx = useContext(DaySystemContext);
  if (!ctx) throw new Error('useDaySystem must be used inside DaySystemProvider');
  return ctx;
}
