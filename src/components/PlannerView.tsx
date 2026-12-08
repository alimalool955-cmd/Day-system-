import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar as CalendarIcon,
  CheckCircle2,
  Copy,
  Edit3,
  Lock,
  Plus,
  Trash2,
} from 'lucide-react';
import { getLanguageMeta } from '../data/i18n';
import { addDaysStr, getTodayStr, useDaySystem } from '../store/useDaySystemStore';
import { PlannerSession, SessionCategory } from '../types/system';

export const PlannerView: React.FC = () => {
  const {
    state,
    updateSettings,
    toggleSessionComplete,
    addSession,
    updateSession,
    deleteSession,
    copyDaySchedule,
    detectScheduleConflicts,
  } = useDaySystem();

  const isAr = state.settings.language === 'ar';
  const langMeta = getLanguageMeta(state.settings.language);
  const today = getTodayStr();

  const [selectedDate, setSelectedDate] = useState(today);
  const [viewMode, setViewMode] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [editingSession, setEditingSession] = useState<PlannerSession | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState('16:30');
  const [endTime, setEndTime] = useState('17:30');
  const [category, setCategory] = useState<SessionCategory>('study');
  const [priority, setPriority] = useState<PlannerSession['priority']>('medium');
  const [recurrence, setRecurrence] = useState<PlannerSession['recurrence']>('none');
  const [copyBanner, setCopyBanner] = useState<string | null>(null);

  const weekDates = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDaysStr(today, i - 1)),
    [today]
  );

  const daySessions = useMemo(
    () =>
      state.sessions
        .filter((s) => s.date === selectedDate)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [state.sessions, selectedDate]
  );

  const conflicts = useMemo(
    () => detectScheduleConflicts(selectedDate),
    [detectScheduleConflicts, selectedDate]
  );

  const incompleteTasks = useMemo(
    () => state.sessions.filter((s) => !s.completed && s.date <= today),
    [state.sessions, today]
  );

  const selectedDow = new Date(`${selectedDate}T12:00:00`).getDay();

  const openAddModal = () => {
    setEditingSession(null);
    setTitle('');
    setDescription('');
    setStartTime('16:30');
    setEndTime('17:30');
    setCategory('study');
    setPriority('medium');
    setRecurrence('none');
    setModalOpen(true);
  };

  const openEditModal = (s: PlannerSession) => {
    setEditingSession(s);
    setTitle(s.title);
    setDescription(s.description);
    setStartTime(s.startTime);
    setEndTime(s.endTime);
    setCategory(s.category);
    setPriority(s.priority);
    setRecurrence(s.recurrence);
    setModalOpen(true);
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingSession) {
      updateSession(editingSession.id, {
        title: title.trim(),
        description: description.trim(),
        startTime,
        endTime,
        category,
        priority,
        recurrence,
      });
    } else {
      addSession({
        title: title.trim(),
        description: description.trim(),
        date: selectedDate,
        startTime,
        endTime,
        category,
        priority,
        completed: false,
        recurrence,
      });
    }
    setModalOpen(false);
  };

  const handleCopyPreviousDay = () => {
    const prev = addDaysStr(selectedDate, -1);
    const count = copyDaySchedule(prev, selectedDate);
    setCopyBanner(
      count > 0
        ? isAr
          ? `تم نسخ ${count} جلسات من يوم ${prev}`
          : `Copied ${count} sessions from ${prev}`
        : isAr
          ? 'لا توجد جلسات في اليوم السابق لنسخها.'
          : 'No sessions on previous day.'
    );
    setTimeout(() => setCopyBanner(null), 3500);
  };

  const calcMinutes = (start: string, end: string) => {
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    return Math.max(0, eh * 60 + em - (sh * 60 + sm));
  };

  const categoryLabels: Record<SessionCategory, string> = {
    study: isAr ? 'دراسة' : 'Study',
    school: isAr ? 'المدرسة' : 'School',
    fitness: isAr ? 'لياقة' : 'Fitness',
    reading: isAr ? 'قراءة' : 'Reading',
    rest: isAr ? 'راحة' : 'Rest',
    discover: isAr ? 'استكشاف' : 'Discover',
    break: isAr ? 'استراحة' : 'Break',
    habit: isAr ? 'عادة' : 'Habit',
  };

  // Monthly 28-day grid preview
  const monthGrid = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const d = addDaysStr(today, i - 7);
      const count = state.sessions.filter((s) => s.date === d).length;
      const done = state.sessions.filter((s) => s.date === d && s.completed).length;
      return { date: d, dayNum: Number(d.slice(8, 10)), count, done };
    });
  }, [state.sessions, today]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'تنظيم اليوم والجدول القابل للتعديل' : 'Editable Day Planner'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr
              ? 'تعديل حر لأوقات الجلسات · تثبيت المدرسة (الأحد–الخميس 12:00–16:00) · راحة الجمعة · استكشاف السبت'
              : 'Full schedule editing · School Sun–Thu 12:00–16:00 · Friday Rest · Saturday Discover'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyPreviousDay}
            className="min-h-[42px] px-3.5 py-2 text-xs font-medium border flex items-center gap-1.5 whitespace-nowrap"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{isAr ? 'نسخ اليوم السابق' : 'Copy Prev Day'}</span>
          </button>
          <button
            onClick={openAddModal}
            className="min-h-[42px] px-4 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
            style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إضافة جلسة / استراحة' : 'Add Session'}</span>
          </button>
        </div>
      </div>

      {/* Mode Switcher + School/Friday/Saturday Quick Rules */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          className="inline-flex p-1 border self-start"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
        >
          {(['daily', 'weekly', 'monthly'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className="min-h-[36px] px-3.5 text-xs font-medium transition-colors"
              style={{
                borderRadius: '8px',
                backgroundColor: viewMode === m ? 'var(--ds-accent)' : 'transparent',
                color: viewMode === m ? 'var(--ds-accent-fg)' : 'var(--ds-muted)',
              }}
            >
              {m === 'daily' ? (isAr ? 'يومي' : 'Daily') : m === 'weekly' ? (isAr ? 'أسبوعي' : 'Weekly') : (isAr ? 'شهري' : 'Monthly')}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => updateSettings({ schoolLockEnabled: !state.settings.schoolLockEnabled })}
            className="min-h-[38px] px-3 border flex items-center gap-1.5"
            style={{
              borderColor: state.settings.schoolLockEnabled ? 'var(--ds-accent)' : 'var(--ds-border)',
              color: state.settings.schoolLockEnabled ? 'var(--ds-accent)' : 'var(--ds-muted)',
              borderRadius: '8px',
            }}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{isAr ? 'تثبيت المدرسة 12–16' : 'Lock School 12–16'}</span>
          </button>
          <button
            onClick={() => updateSettings({ fridayRestEnabled: !state.settings.fridayRestEnabled })}
            className="min-h-[38px] px-3 border"
            style={{
              borderColor: state.settings.fridayRestEnabled ? 'var(--ds-accent)' : 'var(--ds-border)',
              color: state.settings.fridayRestEnabled ? 'var(--ds-accent)' : 'var(--ds-muted)',
              borderRadius: '8px',
            }}
          >
            {isAr ? 'الجمعة راحة' : 'Friday Rest'}
          </button>
          <button
            onClick={() => updateSettings({ saturdayDiscoverEnabled: !state.settings.saturdayDiscoverEnabled })}
            className="min-h-[38px] px-3 border"
            style={{
              borderColor: state.settings.saturdayDiscoverEnabled ? 'var(--ds-accent)' : 'var(--ds-border)',
              color: state.settings.saturdayDiscoverEnabled ? 'var(--ds-accent)' : 'var(--ds-muted)',
              borderRadius: '8px',
            }}
          >
            {isAr ? 'السبت استكشاف' : 'Saturday Discover'}
          </button>
        </div>
      </div>

      {copyBanner && (
        <div
          className="px-4 py-2.5 border text-xs font-medium"
          style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-accent)', borderRadius: '10px', color: 'var(--ds-accent)' }}
        >
          {copyBanner}
        </div>
      )}

      {/* Horizontal Date Scroller */}
      <div className="grid grid-cols-7 gap-2">
        {weekDates.map((dStr) => {
          const d = new Date(`${dStr}T12:00:00`);
          const active = dStr === selectedDate;
          const weekday = d.toLocaleDateString(langMeta.locale, { weekday: 'short' });
          const dayNum = d.getDate();
          const dow = d.getDay();
          return (
            <button
              key={dStr}
              onClick={() => setSelectedDate(dStr)}
              className="min-h-[60px] p-2 border flex flex-col items-center justify-center gap-0.5 transition-colors"
              style={{
                borderRadius: '12px',
                borderColor: active ? 'var(--ds-accent)' : 'var(--ds-border)',
                backgroundColor: active ? 'var(--ds-accent)' : 'var(--ds-surface)',
                color: active ? 'var(--ds-accent-fg)' : 'var(--ds-text)',
              }}
            >
              <span className="text-[11px] opacity-80">{weekday}</span>
              <span className="font-mono-tabular text-sm font-bold">{dayNum}</span>
              <span className="text-[9px] opacity-75">
                {dow === 5 ? (isAr ? 'راحة' : 'Rest') : dow === 6 ? (isAr ? 'سبت' : 'Disc') : ''}
              </span>
            </button>
          );
        })}
      </div>

      {/* Conflict Alert */}
      {conflicts.length > 0 && (
        <div
          className="p-4 border flex items-start gap-3 text-xs"
          style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: '#f59e0b', borderRadius: '12px' }}
        >
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-amber-300">
              {isAr ? `تنبيه تعارض مواعيد (${conflicts.length})` : `Schedule Conflict Detected (${conflicts.length})`}
            </div>
            {conflicts.map(([a, b], idx) => (
              <div key={idx} style={{ color: 'var(--ds-muted)' }}>
                {a.title} ({a.startTime}–{a.endTime}) ↔ {b.title} ({b.startTime}–{b.endTime})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Timeline View */}
      {viewMode === 'daily' && (
        <section
          className="border p-5 space-y-4"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
              <span className="font-mono-tabular">{selectedDate}</span>
              {selectedDow === 5 && (
                <span className="text-xs font-normal" style={{ color: 'var(--ds-accent)' }}>
                  · {isAr ? 'يوم الجمعة للراحة' : 'Friday Rest'}
                </span>
              )}
              {selectedDow === 6 && (
                <span className="text-xs font-normal" style={{ color: 'var(--ds-accent)' }}>
                  · {isAr ? 'السبت للتعلم العشوائي' : 'Saturday Discover'}
                </span>
              )}
            </h2>
            <span className="text-xs font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
              {daySessions.filter((s) => s.completed).length}/{daySessions.length}
            </span>
          </div>

          {daySessions.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm" style={{ color: 'var(--ds-muted)' }}>
                {isAr ? 'لا توجد جلسات مجدولة لهذا اليوم بعد.' : 'No sessions scheduled for this date.'}
              </p>
              <button
                onClick={openAddModal}
                className="min-h-[42px] px-4 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
              >
                {isAr ? 'إنشاء أول جلسة' : 'Create First Session'}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {daySessions.map((ses) => {
                const locked = ses.isSchoolLocked && state.settings.schoolLockEnabled;
                const mins = calcMinutes(ses.startTime, ses.endTime);
                return (
                  <div
                    key={ses.id}
                    className="p-3.5 border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{
                      backgroundColor: ses.completed ? 'var(--ds-surface-alt)' : 'transparent',
                      borderColor: ses.priority === 'urgent' ? '#f59e0b' : 'var(--ds-border)',
                      borderRadius: '12px',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleSessionComplete(ses.id)}
                        className="mt-0.5 min-h-[28px] min-w-[28px] flex items-center justify-center"
                        aria-label="Toggle session complete"
                      >
                        <CheckCircle2
                          className="w-5 h-5"
                          style={{ color: ses.completed ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
                        />
                      </button>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular" style={{ color: 'var(--ds-accent)' }}>
                          <span>{ses.startTime} – {ses.endTime}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mins}m</span>
                          <span aria-hidden="true">·</span>
                          <span style={{ color: 'var(--ds-muted)' }}>{categoryLabels[ses.category]}</span>
                          {ses.priority === 'urgent' && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-amber-400">{isAr ? 'عاجل' : 'Urgent'}</span>
                            </>
                          )}
                        </div>
                        <div className={`text-sm font-bold ${ses.completed ? 'line-through opacity-75' : ''}`}>
                          {ses.title}
                        </div>
                        {ses.description && (
                          <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>{ses.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {locked ? (
                        <span className="text-[11px] flex items-center gap-1 px-2.5 py-1.5 border" style={{ borderColor: 'var(--ds-border)', borderRadius: '8px', color: 'var(--ds-muted)' }}>
                          <Lock className="w-3 h-3" /> {isAr ? 'مثبت' : 'Locked'}
                        </span>
                      ) : (
                        <>
                          <button
                            onClick={() => openEditModal(ses)}
                            className="min-h-[38px] px-3 text-xs border flex items-center gap-1"
                            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{isAr ? 'تعديل' : 'Edit'}</span>
                          </button>
                          <button
                            onClick={() => deleteSession(ses.id)}
                            className="min-h-[38px] px-2.5 text-xs border text-rose-400"
                            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                            aria-label="Delete session"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Weekly Summary View */}
      {viewMode === 'weekly' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {weekDates.map((d) => {
            const list = state.sessions.filter((s) => s.date === d).sort((a, b) => a.startTime.localeCompare(b.startTime));
            const label = new Date(`${d}T12:00:00`).toLocaleDateString(langMeta.locale, { weekday: 'long', month: 'short', day: 'numeric' });
            return (
              <div
                key={d}
                className="p-4 border space-y-2.5"
                style={{ backgroundColor: 'var(--ds-surface)', borderColor: d === selectedDate ? 'var(--ds-accent)' : 'var(--ds-border)', borderRadius: '12px' }}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{label}</span>
                  <button
                    onClick={() => {
                      setSelectedDate(d);
                      setViewMode('daily');
                    }}
                    className="underline"
                    style={{ color: 'var(--ds-accent)' }}
                  >
                    {isAr ? 'تعديل' : 'Edit'}
                  </button>
                </div>
                <div className="space-y-1.5">
                  {list.map((s) => (
                    <div key={s.id} className="text-xs flex items-center justify-between gap-2">
                      <span className={`truncate ${s.completed ? 'line-through opacity-60' : ''}`}>{s.title}</span>
                      <span className="font-mono-tabular shrink-0" style={{ color: 'var(--ds-muted)' }}>{s.startTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Monthly Calendar View */}
      {viewMode === 'monthly' && (
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold">{isAr ? 'التقويم الشهري (28 يومًا)' : 'Monthly Overview'}</h2>
          <div className="grid grid-cols-7 gap-2">
            {monthGrid.map((cell) => (
              <button
                key={cell.date}
                onClick={() => {
                  setSelectedDate(cell.date);
                  setViewMode('daily');
                }}
                className="min-h-[58px] p-2 border text-start flex flex-col justify-between"
                style={{
                  borderColor: cell.date === today ? 'var(--ds-accent)' : 'var(--ds-border)',
                  backgroundColor: cell.date === selectedDate ? 'var(--ds-surface-alt)' : 'transparent',
                  borderRadius: '10px',
                }}
              >
                <span className="font-mono-tabular text-xs font-bold">{cell.dayNum}</span>
                <span className="font-mono-tabular text-[10px]" style={{ color: 'var(--ds-muted)' }}>
                  {cell.done}/{cell.count}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Incomplete Tasks Queue */}
      {incompleteTasks.length > 0 && (
        <section
          className="border p-5 space-y-2.5"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h3 className="text-sm font-bold">{isAr ? 'المهام غير المكتملة حتى اليوم' : 'Incomplete Tasks'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {incompleteTasks.slice(0, 6).map((t) => (
              <button
                key={t.id}
                onClick={() => toggleSessionComplete(t.id)}
                className="p-3 border text-start flex items-center justify-between gap-2 text-xs"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <span className="truncate">{t.title}</span>
                <span className="font-mono-tabular shrink-0" style={{ color: 'var(--ds-accent)' }}>
                  {t.date}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Add / Edit Session Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <form
            onSubmit={handleSaveSession}
            className="w-full max-w-md border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <h3 className="text-base font-bold">
              {editingSession ? (isAr ? 'تعديل الجلسة' : 'Edit Session') : (isAr ? 'إضافة جلسة جديدة' : 'Add Session')}
            </h3>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isAr ? 'عنوان الجلسة أو المهمة' : 'Title'}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={isAr ? 'وصف مختصر' : 'Description'}
              className="w-full p-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'وقت البداية' : 'Start'}</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full min-h-[40px] px-3 border bg-transparent text-sm font-mono-tabular"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                />
              </div>
              <div>
                <label className="text-[11px] block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'وقت النهاية' : 'End'}</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full min-h-[40px] px-3 border bg-transparent text-sm font-mono-tabular"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SessionCategory)}
                className="min-h-[40px] px-2 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                {Object.entries(categoryLabels).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PlannerSession['priority'])}
                className="min-h-[40px] px-2 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <option value="low">{isAr ? 'منخفضة' : 'Low'}</option>
                <option value="medium">{isAr ? 'متوسطة' : 'Medium'}</option>
                <option value="high">{isAr ? 'عالية' : 'High'}</option>
                <option value="urgent">{isAr ? 'عاجلة' : 'Urgent'}</option>
              </select>
              <select
                value={recurrence}
                onChange={(e) => setRecurrence(e.target.value as PlannerSession['recurrence'])}
                className="min-h-[40px] px-2 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <option value="none">{isAr ? 'مرة واحدة' : 'Once'}</option>
                <option value="daily">{isAr ? 'يوميًا' : 'Daily'}</option>
                <option value="weekly">{isAr ? 'أسبوعيًا' : 'Weekly'}</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[40px] px-4 text-xs border"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="min-h-[40px] px-4 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
              >
                {isAr ? 'حفظ التعديل' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
