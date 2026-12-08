export type LanguageCode =
  | 'ar'
  | 'en'
  | 'fr'
  | 'ru'
  | 'es'
  | 'de'
  | 'it'
  | 'pt'
  | 'tr'
  | 'zh';

export type PrimaryTab = 'dashboard' | 'education' | 'planner' | 'fitness' | 'library';

export type SecondarySection =
  | 'heavy-diesel'
  | 'math'
  | 'science'
  | 'english'
  | 'history'
  | 'discover'
  | 'development'
  | 'habits'
  | 'analytics'
  | 'notes'
  | 'notifications'
  | 'customization'
  | 'languages'
  | 'system'
  | 'assistant';

export type ActiveView = PrimaryTab | SecondarySection;

export type SubjectTrackId =
  | 'heavy-diesel'
  | 'math'
  | 'science'
  | 'english'
  | 'history'
  | 'custom';

export interface GlossaryTerm {
  id: string;
  termEn: string;
  termAr: string;
  definition: string;
  subject: string;
  isHard?: boolean;
  isFavorite?: boolean;
  example?: string;
}

export interface LectureAttachment {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'link' | 'diagram';
  url?: string;
  sizeLabel?: string;
}

export interface Lecture {
  id: string;
  number: number;
  title: string;
  description: string;
  objectives: string[];
  keyConcepts: string[];
  examples: string[];
  summary: string;
  notes: string;
  durationMinutes: number;
  scheduledDate: string;
  completed: boolean;
  needsReview: boolean;
  textResourceUrl?: string;
  videoResourceUrl?: string;
  linkedLectureId?: string;
  attachments: LectureAttachment[];
}

export interface Unit {
  id: string;
  title: string;
  lessons: {
    id: string;
    title: string;
    lectures: Lecture[];
  }[];
}

export interface SubjectCourse {
  id: string;
  track: SubjectTrackId;
  name: string;
  nameEn: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  goal: string;
  units: Unit[];
}

export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0=Sun..6=Sat

export type SessionCategory = 'study' | 'school' | 'fitness' | 'reading' | 'rest' | 'discover' | 'break' | 'habit';

export interface PlannerSession {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  category: SessionCategory;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  completed: boolean;
  isSchoolLocked?: boolean;
  recurrence: 'none' | 'daily' | 'weekly';
  subjectId?: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: 'Novels' | 'Philosophy' | 'Science' | 'History' | 'Translated';
  status: 'to-read' | 'reading' | 'completed';
  totalPages: number;
  currentPage: number;
  startDate?: string;
  endDate?: string;
  dailyPageGoal: number;
  weeklyPageGoal: number;
  rating?: number;
  review?: string;
  notes: string;
  keyIdeas: string[];
  quotes: string[];
  legalSourceUrl?: string;
  isWeeklyTranslatedPick?: boolean;
}

export interface DiscoverTopic {
  id: string;
  category: string;
  title: string;
  summary: string;
  source: string;
  studied: boolean;
  saved: boolean;
  notes: string;
  studiedDate?: string;
}

export interface ExerciseItem {
  id: string;
  name: string;
  nameAr: string;
  category: 'warmup' | 'cooldown' | 'mobility' | 'balance' | 'flexibility' | 'coordination' | 'endurance' | 'strength' | 'shadowboxing';
  durationMinutes: number;
  setsReps: string;
  safetyNote: string;
  completedToday: boolean;
}

export interface FitnessLog {
  id: string;
  date: string;
  minutes: number;
  exercisesCompleted: string[];
  energyLevel: 'high' | 'normal' | 'tired';
  notes: string;
}

export interface PersonalGoal {
  id: string;
  title: string;
  horizon: 'short' | 'long';
  category: string;
  steps: { id: string; title: string; done: boolean }[];
  deadline?: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  events: string;
  thoughts: string;
  achievements: string;
  skillsLearned: string;
  calmReflection: string;
}

export interface HabitItem {
  id: string;
  title: string;
  time: string;
  frequency: 'daily' | 'weekly';
  streak: number;
  completedDates: string[];
}

export interface QuoteItem {
  id: string;
  text: string;
  author: string;
  topic: 'patience' | 'consistency' | 'learning' | 'rest' | 'discipline';
  isFavorite?: boolean;
  isCustom?: boolean;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  category: string;
  date: string;
  pinned: boolean;
  linkedType?: 'subject' | 'lecture' | 'book' | 'goal';
  linkedLabel?: string;
  checklist?: { id: string; text: string; done: boolean }[];
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: 'lecture' | 'task' | 'reading' | 'fitness' | 'habit' | 'rest' | 'review';
  time: string;
  read: boolean;
}

export interface ThemePreset {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  accent: string;
  accentFg: string;
  border: string;
}

export interface DashboardCardConfig {
  id: string;
  labelKey: string;
  visible: boolean;
}

export interface UserSettings {
  userName: string;
  welcomeMessage: string;
  language: LanguageCode;
  themeId: string;
  customColors?: Partial<Pick<ThemePreset, 'bg' | 'text' | 'accent'>>;
  fontScale: number;
  fontFamily: 'cairo' | 'outfit' | 'mono';
  cardStyle: 'sharp' | 'rounded' | 'soft';
  clockStyle: '24h' | '12h';
  hiddenSections: SecondarySection[];
  favoriteSections: SecondarySection[];
  dashboardCards: DashboardCardConfig[];
  notificationsEnabled: boolean;
  doNotDisturb: boolean;
  notificationSound: 'chime' | 'pulse' | 'silent';
  pinLockEnabled: boolean;
  pinCode: string;
  biometricReady: boolean;
  schoolLockEnabled: boolean;
  schoolStartTime: string;
  schoolEndTime: string;
  fridayRestEnabled: boolean;
  saturdayDiscoverEnabled: boolean;
  planStartWeek: number; // 1..20
  fiveMonthPhaseUnlocked: boolean;
  futurePhases: { id: string; title: string; months: number; status: 'planned' | 'active' | 'done' }[];
}

export interface DaySystemState {
  settings: UserSettings;
  subjects: SubjectCourse[];
  glossary: GlossaryTerm[];
  sessions: PlannerSession[];
  books: BookItem[];
  discoverTopics: DiscoverTopic[];
  exercises: ExerciseItem[];
  fitnessLogs: FitnessLog[];
  restDays: number[]; // DayOfWeek
  goals: PersonalGoal[];
  journal: JournalEntry[];
  habits: HabitItem[];
  favoriteQuotes: string[];
  customQuotes: QuoteItem[];
  notes: NoteItem[];
  notifications: AppNotification[];
  activityLog: { id: string; date: string; action: string }[];
  mathReviewProblems: { id: string; title: string; formula: string; solved: boolean }[];
  englishErrors: { id: string; wrong: string; correct: string; rule: string }[];
}
