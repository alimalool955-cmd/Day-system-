import React, { useState } from 'react';
import { CheckCircle2, Dumbbell, HeartPulse, ShieldAlert } from 'lucide-react';
import { useDaySystem } from '../store/useDaySystemStore';
import { ExerciseItem } from '../types/system';

export const FitnessView: React.FC = () => {
  const { state, setState, toggleExerciseToday, logFitnessSession } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  const [filterCat, setFilterCat] = useState<'all' | ExerciseItem['category']>('all');
  const [energy, setEnergy] = useState<'high' | 'normal' | 'tired'>('normal');
  const [sessionMins, setSessionMins] = useState(35);
  const [sessionNote, setSessionNote] = useState('');
  const [loggedMsg, setLoggedMsg] = useState(false);

  const completedCount = state.exercises.filter((e) => e.completedToday).length;
  const totalMinutesToday = state.exercises
    .filter((e) => e.completedToday)
    .reduce((acc, e) => acc + e.durationMinutes, 0);

  const filteredExercises =
    filterCat === 'all' ? state.exercises : state.exercises.filter((e) => e.category === filterCat);

  const dayNames = isAr
    ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const toggleRestDay = (dow: number) => {
    setState((prev) => ({
      ...prev,
      restDays: prev.restDays.includes(dow)
        ? prev.restDays.filter((d) => d !== dow)
        : [...prev.restDays, dow],
    }));
  };

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    logFitnessSession(sessionMins, energy, sessionNote.trim());
    setSessionNote('');
    setLoggedMsg(true);
    setTimeout(() => setLoggedMsg(false), 3000);
  };

  const categories: { id: 'all' | ExerciseItem['category']; label: string }[] = [
    { id: 'all', label: isAr ? 'الكل' : 'All' },
    { id: 'warmup', label: isAr ? 'إحماء' : 'Warm-up' },
    { id: 'mobility', label: isAr ? 'حركة' : 'Mobility' },
    { id: 'balance', label: isAr ? 'توازن' : 'Balance' },
    { id: 'flexibility', label: isAr ? 'مرونة' : 'Flexibility' },
    { id: 'coordination', label: isAr ? 'تنسيق' : 'Coordination' },
    { id: 'shadowboxing', label: 'Shadow Boxing' },
    { id: 'strength', label: isAr ? 'قوة' : 'Strength' },
    { id: 'endurance', label: isAr ? 'تحمل' : 'Endurance' },
    { id: 'cooldown', label: isAr ? 'تهدئة' : 'Cool-down' },
  ];

  return (
    <div className="space-y-6">
      {/* Studio Banner */}
      <section
        className="border overflow-hidden"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="relative min-h-[190px]">
            <img
              src="/src/assets/images/fitness_studio_banner_1796674365072.jpg"
              alt="Home Fitness and Shadow Boxing Studio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end p-5">
              <div>
                <h1 className="text-xl font-bold text-white">
                  {isAr ? 'خطة اللياقة المنزلية التدريجية' : 'Progressive Home Fitness'}
                </h1>
                <p className="text-xs text-stone-300 mt-0.5">
                  {isAr
                    ? 'حركة · توازن · مرونة · تنسيق حركي · قوة أساسية · Shadow Boxing غير احتكاكي'
                    : 'Mobility · Balance · Flexibility · Strength · Non-Contact Shadow Boxing'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 border" style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}>
                <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'التمارين المنجزة اليوم' : 'Done Today'}</div>
                <div className="font-mono-tabular text-2xl font-bold mt-1" style={{ color: 'var(--ds-accent)' }}>
                  {completedCount}/{state.exercises.length}
                </div>
              </div>
              <div className="p-3 border" style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}>
                <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'دقائق النشاط' : 'Active Minutes'}</div>
                <div className="font-mono-tabular text-2xl font-bold mt-1">
                  {totalMinutesToday}m
                </div>
              </div>
            </div>

            <div className="p-3 border flex items-start gap-2.5 text-xs" style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}>
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--ds-accent)' }} />
              <p style={{ color: 'var(--ds-muted)' }}>
                {isAr
                  ? 'إرشادات السلامة: لا تُجبر نفسك على التدريب عند الشعور بالتعب أو الألم. التزم بالإحماء والتهدئة والتدريب بإشراف مناسب عند تعلم المهارات.'
                  : 'Safety: Never force training when fatigued or in pain. Always warm up, cool down, and train safely.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Active vs Rest Days */}
      <section
        className="border p-5 space-y-3"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">{isAr ? 'جدول أيام النشاط والراحة الأسبوعي' : 'Weekly Active & Rest Days'}</h2>
          <span className="text-xs" style={{ color: 'var(--ds-muted)' }}>
            {isAr ? 'اضغط لتحديد يوم راحة' : 'Tap to toggle rest day'}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {dayNames.map((name, idx) => {
            const isRest = state.restDays.includes(idx);
            return (
              <button
                key={name}
                onClick={() => toggleRestDay(idx)}
                className="min-h-[52px] p-2 border text-center flex flex-col items-center justify-center gap-1 text-xs"
                style={{
                  borderRadius: '10px',
                  borderColor: isRest ? 'var(--ds-border)' : 'var(--ds-accent)',
                  backgroundColor: isRest ? 'transparent' : 'var(--ds-surface-alt)',
                  color: isRest ? 'var(--ds-muted)' : 'var(--ds-text)',
                }}
              >
                <span className="font-semibold">{name}</span>
                <span className="text-[10px]" style={{ color: isRest ? 'var(--ds-muted)' : 'var(--ds-accent)' }}>
                  {isRest ? (isAr ? 'راحة' : 'Rest') : (isAr ? 'نشاط' : 'Active')}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCat(cat.id)}
            className="min-h-[38px] px-3 py-1.5 text-xs font-medium border whitespace-nowrap shrink-0"
            style={{
              borderRadius: '8px',
              borderColor: filterCat === cat.id ? 'var(--ds-accent)' : 'var(--ds-border)',
              backgroundColor: filterCat === cat.id ? 'var(--ds-accent)' : 'var(--ds-surface)',
              color: filterCat === cat.id ? 'var(--ds-accent-fg)' : 'var(--ds-text)',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Exercise Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredExercises.map((ex) => (
          <button
            key={ex.id}
            onClick={() => toggleExerciseToday(ex.id)}
            className="p-4 border text-start flex items-start justify-between gap-3 transition-colors"
            style={{
              backgroundColor: ex.completedToday ? 'var(--ds-surface-alt)' : 'var(--ds-surface)',
              borderColor: ex.completedToday ? 'var(--ds-accent)' : 'var(--ds-border)',
              borderRadius: '12px',
            }}
          >
            <div className="space-y-1.5">
              <div className="text-xs font-mono-tabular" style={{ color: 'var(--ds-accent)' }}>
                {ex.durationMinutes} min · {ex.setsReps}
              </div>
              <div className="text-sm font-bold">{isAr ? ex.nameAr : ex.name}</div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ds-muted)' }}>
                {ex.safetyNote}
              </p>
            </div>
            <CheckCircle2
              className="w-5 h-5 shrink-0 mt-1"
              style={{ color: ex.completedToday ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
            />
          </button>
        ))}
      </div>

      {/* Log Daily Workout + History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <form
          onSubmit={handleLog}
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center gap-2">
            <HeartPulse className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <h2 className="text-base font-bold">{isAr ? 'تسجيل جلسة اللياقة اليومية' : 'Log Fitness Session'}</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'المدة (دقيقة)' : 'Minutes'}</label>
              <input
                type="number"
                min={5}
                max={180}
                value={sessionMins}
                onChange={(e) => setSessionMins(Number(e.target.value))}
                className="w-full min-h-[42px] px-3 border bg-transparent text-sm font-mono-tabular"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
            </div>
            <div>
              <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'مستوى الطاقة' : 'Energy'}</label>
              <select
                value={energy}
                onChange={(e) => setEnergy(e.target.value as 'high' | 'normal' | 'tired')}
                className="w-full min-h-[42px] px-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <option value="high">{isAr ? 'طاقة عالية' : 'High'}</option>
                <option value="normal">{isAr ? 'متوازن' : 'Normal'}</option>
                <option value="tired">{isAr ? 'متعب — تمرين خفيف' : 'Tired — Light'}</option>
              </select>
            </div>
          </div>

          <input
            type="text"
            value={sessionNote}
            onChange={(e) => setSessionNote(e.target.value)}
            placeholder={isAr ? 'ملاحظات التقدم المهاري والتوازن...' : 'Progress notes...'}
            className="w-full min-h-[42px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />

          {energy === 'tired' && (
            <p className="text-xs text-amber-300">
              {isAr ? 'تذكير لطيف: إذا شعرت بالتعب أو الألم فاجعل اليوم للإحماء والتنفس والراحة فقط.' : 'Gentle reminder: Rest when tired.'}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[44px] text-xs font-semibold"
            style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
          >
            {isAr ? 'حفظ في سجل التمرين' : 'Save Workout Log'}
          </button>
          {loggedMsg && (
            <p className="text-xs" style={{ color: 'var(--ds-accent)' }}>
              {isAr ? 'تم تسجيل الجلسة بنجاح.' : 'Workout logged.'}
            </p>
          )}
        </form>

        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center gap-2">
            <Dumbbell className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <h2 className="text-base font-bold">{isAr ? 'تقرير وسجل اللياقة الأسبوعي' : 'Weekly Fitness Report'}</h2>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {state.fitnessLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 border flex items-center justify-between gap-2 text-xs"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div>
                  <div className="font-mono-tabular font-bold">{log.date} · {log.minutes}m</div>
                  <div style={{ color: 'var(--ds-muted)' }}>{log.notes || (isAr ? 'جلسة متوازنة' : 'Balanced session')}</div>
                </div>
                <span style={{ color: 'var(--ds-accent)' }}>{log.energyLevel}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
