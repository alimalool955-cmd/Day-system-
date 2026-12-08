import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Dumbbell,
  Eye,
  EyeOff,
  Flame,
  Plus,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Target,
  Wrench,
} from 'lucide-react';
import { getLanguageMeta, getTranslations } from '../data/i18n';
import { MOTIVATIONAL_MESSAGES_140, QUOTES_500 } from '../data/libraryAndWisdom';
import { addDaysStr, getTodayStr, useDaySystem } from '../store/useDaySystemStore';
import { ActiveView } from '../types/system';

interface DashboardViewProps {
  onNavigate: (view: ActiveView) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const { state, updateSettings, addNote, addSession, toggleHabitToday, toggleSessionComplete } = useDaySystem();
  const t = getTranslations(state.settings.language);
  const langMeta = getLanguageMeta(state.settings.language);
  const isAr = state.settings.language === 'ar';

  const [now, setNow] = useState(new Date());
  const [customizeMode, setCustomizeMode] = useState(false);
  const [quickModal, setQuickModal] = useState<'note' | 'task' | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskStart, setTaskStart] = useState('16:30');
  const [taskEnd, setTaskEnd] = useState('17:15');

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = getTodayStr();
  const todaySessions = useMemo(
    () =>
      state.sessions
        .filter((s) => s.date === today)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [state.sessions, today]
  );

  const completedTasks = todaySessions.filter((s) => s.completed).length;
  const remainingTasks = todaySessions.length - completedTasks;
  const completionPct = todaySessions.length > 0 ? Math.round((completedTasks / todaySessions.length) * 100) : 0;

  const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const nextSession =
    todaySessions.find((s) => !s.completed && s.endTime >= currentTimeStr) ??
    todaySessions.find((s) => !s.completed);

  const activeBook = state.books.find((b) => b.status === 'reading') ?? state.books[0];
  const bookPct = activeBook ? Math.round((activeBook.currentPage / Math.max(1, activeBook.totalPages)) * 100) : 0;

  const completedExercisesToday = state.exercises.filter((e) => e.completedToday).length;
  const maxStreak = state.habits.reduce((mx, h) => Math.max(mx, h.streak), 0);
  const habitsDoneToday = state.habits.filter((h) => h.completedDates.includes(today)).length;

  // Deterministic quote & motivational message for today
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  const dailyQuote = QUOTES_500[dayOfYear % QUOTES_500.length];
  const dailyMotivation = MOTIVATIONAL_MESSAGES_140[dayOfYear % MOTIVATIONAL_MESSAGES_140.length];

  // Weekly 7-day summary
  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const dateStr = addDaysStr(today, i - 3);
      const daySess = state.sessions.filter((s) => s.date === dateStr);
      const done = daySess.filter((s) => s.completed).length;
      const d = new Date(`${dateStr}T12:00:00`);
      return {
        dateStr,
        label: d.toLocaleDateString(langMeta.locale, { weekday: 'short' }),
        total: daySess.length,
        done,
        pct: daySess.length > 0 ? Math.round((done / daySess.length) * 100) : 0,
      };
    });
  }, [state.sessions, today, langMeta.locale]);

  const formattedDate = now.toLocaleDateString(langMeta.locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const weekdayName = now.toLocaleDateString(langMeta.locale, { weekday: 'long' });
  const clockFormatted = now.toLocaleTimeString(langMeta.locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: state.settings.clockStyle === '12h',
  });

  const handleMoveCard = (index: number, dir: -1 | 1) => {
    const cards = [...state.settings.dashboardCards];
    const target = index + dir;
    if (target < 0 || target >= cards.length) return;
    [cards[index], cards[target]] = [cards[target], cards[index]];
    updateSettings({ dashboardCards: cards });
  };

  const handleToggleCardVis = (id: string) => {
    const cards = state.settings.dashboardCards.map((c) =>
      c.id === id ? { ...c, visible: !c.visible } : c
    );
    updateSettings({ dashboardCards: cards });
  };

  const saveQuickNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    addNote({
      title: noteTitle.trim(),
      content: noteBody.trim(),
      category: 'سريعة',
      date: today,
      pinned: false,
    });
    setNoteTitle('');
    setNoteBody('');
    setQuickModal(null);
  };

  const saveQuickTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addSession({
      title: taskTitle.trim(),
      description: 'مهمة مضافة من لوحة التحكم الرئيسية',
      date: today,
      startTime: taskStart,
      endTime: taskEnd,
      category: 'study',
      priority: 'medium',
      completed: false,
      recurrence: 'none',
    });
    setTaskTitle('');
    setQuickModal(null);
  };

  const renderCard = (cardId: string) => {
    switch (cardId) {
      case 'progress': {
        const radius = 36;
        const circumference = 2 * Math.PI * radius;
        const dashOffset = circumference - (completionPct / 100) * circumference;
        return (
          <section
            key="progress"
            className="border p-5 flex items-center justify-between gap-4"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="space-y-1.5">
              <p className="text-xs font-medium" style={{ color: 'var(--ds-muted)' }}>
                {t.todaySummary} · {weekdayName}
              </p>
              <h2 className="text-xl font-bold">{t.dailyProgress}</h2>
              <div className="flex items-center gap-3 text-sm tabular-nums">
                <span>
                  {t.completedTasks}: <strong style={{ color: 'var(--ds-accent)' }}>{completedTasks}</strong>
                </span>
                <span aria-hidden="true" style={{ color: 'var(--ds-muted)' }}>·</span>
                <span>
                  {t.remainingTasks}: <strong>{remainingTasks}</strong>
                </span>
              </div>
            </div>
            <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88">
                <circle cx="44" cy="44" r={radius} fill="none" stroke="var(--ds-surface-alt)" strokeWidth="7" />
                <circle
                  cx="44"
                  cy="44"
                  r={radius}
                  fill="none"
                  stroke="var(--ds-accent)"
                  strokeWidth="7"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono-tabular text-base font-bold">{completionPct}%</span>
            </div>
          </section>
        );
      }

      case 'nextSession':
        return (
          <section
            key="nextSession"
            className="border p-5 flex flex-col justify-between gap-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium" style={{ color: 'var(--ds-muted)' }}>{t.nextSession}</span>
              <Clock className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            </div>
            {nextSession ? (
              <>
                <h3 className="text-base font-bold leading-snug">{nextSession.title}</h3>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="font-mono-tabular text-sm" style={{ color: 'var(--ds-accent)' }}>
                    {nextSession.startTime} – {nextSession.endTime}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleSessionComplete(nextSession.id)}
                      className="min-h-[36px] px-3 py-1 text-xs font-semibold"
                      style={{ backgroundColor: 'var(--ds-surface-alt)', borderRadius: '8px', color: 'var(--ds-text)' }}
                    >
                      {isAr ? 'إنجاز' : 'Done'}
                    </button>
                    <button
                      onClick={() => onNavigate('planner')}
                      className="min-h-[36px] px-3 py-1 text-xs font-semibold"
                      style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
                    >
                      {isAr ? 'تعديل الجدول' : 'Edit'}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between">
                <p className="text-sm" style={{ color: 'var(--ds-muted)' }}>
                  {isAr ? 'جميع جلسات اليوم مكتملة.' : 'All sessions completed today.'}
                </p>
                <button
                  onClick={() => onNavigate('planner')}
                  className="text-xs font-semibold underline"
                  style={{ color: 'var(--ds-accent)' }}
                >
                  {isAr ? 'عرض الجدول' : 'Open Planner'}
                </button>
              </div>
            )}
          </section>
        );

      case 'subjects':
        return (
          <section
            key="subjects"
            className="border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">{t.currentSubjects}</h3>
              <button
                onClick={() => onNavigate('education')}
                className="text-xs font-medium hover:underline"
                style={{ color: 'var(--ds-accent)' }}
              >
                {isAr ? 'فتح التعليم' : 'Open'}
              </button>
            </div>
            <div className="space-y-2.5">
              {state.subjects.slice(0, 5).map((sub) => {
                const lecs = sub.units.flatMap((u) => u.lessons.flatMap((l) => l.lectures));
                const done = lecs.filter((l) => l.completed).length;
                const pct = lecs.length > 0 ? Math.round((done / lecs.length) * 100) : 0;
                return (
                  <button
                    key={sub.id}
                    onClick={() => onNavigate('education')}
                    className="w-full text-start space-y-1 group"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium group-hover:underline truncate">{sub.name}</span>
                      <span className="font-mono-tabular shrink-0" style={{ color: 'var(--ds-muted)' }}>
                        {done}/{lecs.length} · {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--ds-surface-alt)' }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: 'var(--ds-accent)' }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );

      case 'fitness':
        return (
          <section
            key="fitness"
            className="border p-5 flex flex-col justify-between gap-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: 'var(--ds-muted)' }}>{t.dailyFitness}</span>
              <Dumbbell className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono-tabular">
                {completedExercisesToday} / {state.exercises.length}
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
                {isAr ? 'تمارين منزلية + Shadow Boxing غير احتكاكي' : 'Home Mobility & Shadow Boxing'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('fitness')}
              className="min-h-[40px] w-full text-xs font-semibold border transition-colors"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            >
              {isAr ? 'متابعة التمرين اليومي' : 'Open Fitness'}
            </button>
          </section>
        );

      case 'reading':
        return (
          <section
            key="reading"
            className="border p-5 flex flex-col justify-between gap-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: 'var(--ds-muted)' }}>{t.currentBook}</span>
              <BookOpen className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            </div>
            {activeBook ? (
              <>
                <div>
                  <h3 className="text-sm font-bold truncate">{activeBook.title}</h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--ds-muted)' }}>
                    {activeBook.author} · {activeBook.currentPage}/{activeBook.totalPages} {isAr ? 'صفحة' : 'p'}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--ds-surface-alt)' }}>
                    <div className="h-full rounded-full" style={{ width: `${bookPct}%`, backgroundColor: 'var(--ds-accent)' }} />
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono-tabular">
                    <span>{t.readingProgress}: {bookPct}%</span>
                    <button onClick={() => onNavigate('library')} className="underline" style={{ color: 'var(--ds-accent)' }}>
                      {isAr ? 'تحديث الصفحات' : 'Update'}
                    </button>
                  </div>
                </div>
              </>
            ) : null}
          </section>
        );

      case 'goalsHabits':
        return (
          <section
            key="goalsHabits"
            className="border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">{t.dailyHabits} · {t.streak}</h3>
              <span className="font-mono-tabular text-xs flex items-center gap-1" style={{ color: 'var(--ds-accent)' }}>
                <Flame className="w-3.5 h-3.5" /> {maxStreak} {isAr ? 'يوم' : 'd'} · {habitsDoneToday}/{state.habits.length}
              </span>
            </div>
            <div className="space-y-2">
              {state.habits.slice(0, 4).map((h) => {
                const done = h.completedDates.includes(today);
                return (
                  <button
                    key={h.id}
                    onClick={() => toggleHabitToday(h.id)}
                    className="w-full min-h-[42px] px-3 py-2 border flex items-center justify-between gap-2 text-start text-xs transition-colors"
                    style={{
                      borderColor: done ? 'var(--ds-accent)' : 'var(--ds-border)',
                      backgroundColor: done ? 'var(--ds-surface-alt)' : 'transparent',
                      borderRadius: '10px',
                    }}
                  >
                    <span className={done ? 'line-through opacity-75' : 'font-medium'}>{h.title}</span>
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: done ? 'var(--ds-accent)' : 'var(--ds-muted)' }} />
                  </button>
                );
              })}
            </div>
            <div className="pt-1 flex items-center justify-between text-xs" style={{ color: 'var(--ds-muted)' }}>
              <span>{t.activeGoals}: {state.goals.length}</span>
              <button onClick={() => onNavigate('development')} className="underline" style={{ color: 'var(--ds-accent)' }}>
                {isAr ? 'إدارة الأهداف' : 'Goals'}
              </button>
            </div>
          </section>
        );

      case 'weekSummary':
        return (
          <section
            key="weekSummary"
            className="border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">{t.weekSummary}</h3>
              <span className="text-xs font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
                {isAr ? `الأسبوع ${state.settings.planStartWeek} من 20` : `Week ${state.settings.planStartWeek}/20`}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((wd) => (
                <div
                  key={wd.dateStr}
                  className="p-2 border text-center space-y-1"
                  style={{
                    borderColor: wd.dateStr === today ? 'var(--ds-accent)' : 'var(--ds-border)',
                    backgroundColor: wd.dateStr === today ? 'var(--ds-surface-alt)' : 'transparent',
                    borderRadius: '10px',
                  }}
                >
                  <div className="text-[11px]" style={{ color: 'var(--ds-muted)' }}>{wd.label}</div>
                  <div className="font-mono-tabular text-xs font-bold">{wd.pct}%</div>
                  <div className="text-[10px] font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
                    {wd.done}/{wd.total}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'wisdom':
        return (
          <section
            key="wisdom"
            className="border p-5 space-y-2.5"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: 'var(--ds-accent)' }}>
                {isAr ? 'رسالة اليوم وحكمته' : 'Daily Message & Wisdom'}
              </span>
              <button onClick={() => onNavigate('habits')} className="text-xs underline" style={{ color: 'var(--ds-muted)' }}>
                {isAr ? '500 حكمة' : '500 Quotes'}
              </button>
            </div>
            <p className="text-sm font-medium leading-relaxed">“{dailyQuote.text}”</p>
            <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>
              {dailyQuote.author} · {dailyMotivation.text}
            </p>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Identity & Live Clock Banner */}
      <section
        className="border p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--ds-muted)' }}>
            <span>{weekdayName}</span>
            <span aria-hidden="true">·</span>
            <span>{formattedDate}</span>
            <span aria-hidden="true">·</span>
            <span style={{ color: 'var(--ds-accent)' }}>{t.offlineReady}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isAr ? `مرحبًا، ${state.settings.userName}` : `Welcome, ${state.settings.userName}`}
          </h1>
          <p className="text-sm" style={{ color: 'var(--ds-muted)' }}>
            {state.settings.welcomeMessage}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <div
            className="px-4 py-2.5 border text-center"
            style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
          >
            <div className="font-mono-tabular text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--ds-accent)' }}>
              {clockFormatted}
            </div>
            <div className="text-[11px]" style={{ color: 'var(--ds-muted)' }}>
              {t.schoolWindow}: {state.settings.schoolStartTime}–{state.settings.schoolEndTime}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuickModal('task')}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
            >
              <Plus className="w-4 h-4" />
              <span>{t.addTask}</span>
            </button>
            <button
              onClick={() => setQuickModal('note')}
              className="min-h-[44px] px-3.5 py-2 text-xs font-medium border flex items-center gap-1.5 whitespace-nowrap"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            >
              <StickyNote className="w-4 h-4" />
              <span>{t.addNote}</span>
            </button>
            <button
              onClick={() => setCustomizeMode((v) => !v)}
              aria-label={t.customizeDashboard}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center border"
              style={{
                borderColor: customizeMode ? 'var(--ds-accent)' : 'var(--ds-border)',
                color: customizeMode ? 'var(--ds-accent)' : 'var(--ds-text)',
                borderRadius: '10px',
              }}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Customize & Reorder Dashboard Cards Panel */}
      {customizeMode && (
        <section
          className="border p-4 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-accent)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">{t.customizeDashboard}</h2>
            <button onClick={() => setCustomizeMode(false)} className="text-xs underline" style={{ color: 'var(--ds-accent)' }}>
              {isAr ? 'إغلاق' : 'Close'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {state.settings.dashboardCards.map((card, idx) => (
              <div
                key={card.id}
                className="px-3 py-2 border flex items-center justify-between gap-2 text-xs"
                style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <span className="truncate font-medium">{card.id}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleMoveCard(idx, -1)} className="p-1.5 hover:opacity-80" aria-label="Move up">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleMoveCard(idx, 1)} className="p-1.5 hover:opacity-80" aria-label="Move down">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleToggleCardVis(card.id)} className="p-1.5 hover:opacity-80" aria-label="Toggle visibility">
                    {card.visible ? <Eye className="w-3.5 h-3.5" style={{ color: 'var(--ds-accent)' }} /> : <EyeOff className="w-3.5 h-3.5" style={{ color: 'var(--ds-muted)' }} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick Shortcuts Strip */}
      <section className="space-y-2">
        <h2 className="text-xs font-medium" style={{ color: 'var(--ds-muted)' }}>{t.quickShortcuts}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { id: 'heavy-diesel' as ActiveView, label: isAr ? 'المعدات والديزل' : 'Heavy Diesel', icon: Wrench },
            { id: 'planner' as ActiveView, label: isAr ? 'تعديل الجدول' : 'Edit Schedule', icon: Calendar },
            { id: 'discover' as ActiveView, label: isAr ? 'استكشاف السبت' : 'Discover', icon: Compass },
            { id: 'development' as ActiveView, label: isAr ? 'الأهداف واليوميات' : 'Journal', icon: Target },
            { id: 'analytics' as ActiveView, label: isAr ? 'التقارير' : 'Analytics', icon: Sparkles },
            { id: 'system' as ActiveView, label: isAr ? 'نسخ احتياطي وAPK' : 'Backup & APK', icon: SlidersHorizontal },
          ].map((sc) => {
            const Icon = sc.icon;
            return (
              <button
                key={sc.id}
                onClick={() => onNavigate(sc.id)}
                className="min-h-[48px] px-3 py-2.5 border flex items-center gap-2.5 text-xs font-medium transition-colors hover:opacity-90 text-start"
                style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
              >
                <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--ds-accent)' }} />
                <span className="truncate">{sc.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Customizable 2-Column Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.settings.dashboardCards.filter((c) => c.visible).map((c) => renderCard(c.id))}
      </div>

      {/* Quick Task / Note Modal */}
      {quickModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={quickModal === 'note' ? saveQuickNote : saveQuickTask}
            className="w-full max-w-md border p-5 space-y-4"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <h3 className="text-base font-bold">
              {quickModal === 'note' ? t.addNote : t.addTask}
            </h3>

            {quickModal === 'note' ? (
              <>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder={isAr ? 'عنوان الملاحظة' : 'Note title'}
                  className="w-full min-h-[44px] px-3 border bg-transparent text-sm"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
                />
                <textarea
                  rows={4}
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  placeholder={isAr ? 'اكتب تفاصيل الملاحظة...' : 'Write your note...'}
                  className="w-full p-3 border bg-transparent text-sm"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
                />
              </>
            ) : (
              <>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder={isAr ? 'اسم الجلسة أو المهمة' : 'Session or task title'}
                  className="w-full min-h-[44px] px-3 border bg-transparent text-sm"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>
                      {isAr ? 'من' : 'Start'}
                    </label>
                    <input
                      type="time"
                      value={taskStart}
                      onChange={(e) => setTaskStart(e.target.value)}
                      className="w-full min-h-[44px] px-3 border bg-transparent text-sm font-mono-tabular"
                      style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
                    />
                  </div>
                  <div>
                    <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>
                      {isAr ? 'إلى' : 'End'}
                    </label>
                    <input
                      type="time"
                      value={taskEnd}
                      onChange={(e) => setTaskEnd(e.target.value)}
                      className="w-full min-h-[44px] px-3 border bg-transparent text-sm font-mono-tabular"
                      style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setQuickModal(null)}
                className="min-h-[42px] px-4 py-2 text-xs border"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-4 py-2 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
              >
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
