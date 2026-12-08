import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Bookmark,
  CheckCircle2,
  Compass,
  Download,
  Flame,
  Pin,
  Plus,
  Search,
  Shuffle,
  Star,
  Target,
  Trash2,
} from 'lucide-react';
import { DISCOVER_CATEGORIES, MOTIVATIONAL_MESSAGES_140, QUOTES_500 } from '../data/libraryAndWisdom';
import { addDaysStr, getTodayStr, useDaySystem } from '../store/useDaySystemStore';
import { NoteItem, QuoteItem } from '../types/system';

/* ==========================================================================
   SECTION 9: DISCOVER (Saturday Random Learning & Exploration)
   ========================================================================== */
export const DiscoverView: React.FC = () => {
  const { state, setState, toggleDiscoverField } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  const [activeCat, setActiveCat] = useState<string>('الكل');
  const [randomHighlightId, setRandomHighlightId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState(DISCOVER_CATEGORIES[0]);
  const [newSummary, setNewSummary] = useState('');
  const [newSource, setNewSource] = useState('');

  const filtered = useMemo(() => {
    if (activeCat === 'الكل') return state.discoverTopics;
    if (activeCat === 'المحفوظة') return state.discoverTopics.filter((d) => d.saved);
    if (activeCat === 'المدروسة') return state.discoverTopics.filter((d) => d.studied);
    return state.discoverTopics.filter((d) => d.category === activeCat);
  }, [state.discoverTopics, activeCat]);

  const pickRandomTopic = () => {
    const pool = state.discoverTopics.filter((d) => !d.studied);
    const list = pool.length > 0 ? pool : state.discoverTopics;
    const chosen = list[Math.floor(Math.random() * list.length)];
    if (chosen) {
      setRandomHighlightId(chosen.id);
      setActiveCat('الكل');
    }
  };

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setState((prev) => ({
      ...prev,
      discoverTopics: [
        {
          id: `dis-${Date.now()}`,
          category: newCat,
          title: newTitle.trim(),
          summary: newSummary.trim() || 'موضوع استكشافي مضاف ليوم السبت.',
          source: newSource.trim() || 'مصدر شخصي',
          studied: false,
          saved: true,
          notes: '',
        },
        ...prev.discoverTopics,
      ],
    }));
    setNewTitle('');
    setNewSummary('');
    setNewSource('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'استكشاف — يوم السبت للتعلم العشوائي' : 'Discover — Saturday Learning'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr
              ? 'الدحيح · اكتشاف · النظريات · العلوم الغريبة · الفضاء · الدماغ · علم النفس · الفلسفة · الثقافة العامة'
              : 'Curiosity · Theories · Space · Brain · Psychology · Philosophy · General Knowledge'}
          </p>
        </div>
        <button
          onClick={pickRandomTopic}
          className="min-h-[42px] px-4 py-2 text-xs font-semibold flex items-center gap-2 self-start sm:self-auto"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
        >
          <Shuffle className="w-4 h-4" />
          <span>{isAr ? 'اختر موضوعًا عشوائيًا للسبت' : 'Pick Random Topic'}</span>
        </button>
      </div>

      {/* Category Scroller */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['الكل', 'المحفوظة', 'المدروسة', ...DISCOVER_CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className="min-h-[36px] px-3 py-1 text-xs font-medium border whitespace-nowrap shrink-0"
            style={{
              borderRadius: '8px',
              borderColor: activeCat === c ? 'var(--ds-accent)' : 'var(--ds-border)',
              backgroundColor: activeCat === c ? 'var(--ds-accent)' : 'var(--ds-surface)',
              color: activeCat === c ? 'var(--ds-accent-fg)' : 'var(--ds-text)',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Topics List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((topic) => {
          const isRandom = topic.id === randomHighlightId;
          return (
            <div
              key={topic.id}
              className="border p-4 space-y-3"
              style={{
                backgroundColor: 'var(--ds-surface)',
                borderColor: isRandom ? 'var(--ds-accent)' : 'var(--ds-border)',
                borderRadius: 'var(--ds-radius)',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="text-xs font-medium" style={{ color: 'var(--ds-accent)' }}>
                    {topic.category} {isRandom ? (isAr ? '· اختيار السبت العشوائي' : '· Random Pick') : ''}
                  </div>
                  <h3 className="text-base font-bold">{topic.title}</h3>
                </div>
                <button
                  onClick={() => toggleDiscoverField(topic.id, 'saved')}
                  className="p-1.5"
                  aria-label="Save topic"
                >
                  <Bookmark
                    className="w-4 h-4"
                    style={{ color: topic.saved ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
                    fill={topic.saved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ds-muted)' }}>{topic.summary}</p>
              <div className="text-[11px]" style={{ color: 'var(--ds-muted)' }}>
                {isAr ? 'المصدر:' : 'Source:'} {topic.source}
              </div>

              <input
                type="text"
                value={topic.notes}
                onChange={(e) => toggleDiscoverField(topic.id, 'studied', e.target.value)}
                placeholder={isAr ? 'أضف ملاحظتك حول الموضوع...' : 'Add notes...'}
                className="w-full min-h-[38px] px-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
                  {topic.studiedDate ? `${isAr ? 'دُرس في' : 'Studied'} ${topic.studiedDate}` : ''}
                </span>
                <button
                  onClick={() => toggleDiscoverField(topic.id, 'studied')}
                  className="min-h-[36px] px-3 text-xs font-semibold flex items-center gap-1.5"
                  style={{
                    backgroundColor: topic.studied ? 'var(--ds-surface-alt)' : 'var(--ds-accent)',
                    color: topic.studied ? 'var(--ds-accent)' : 'var(--ds-accent-fg)',
                    borderRadius: '8px',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{topic.studied ? (isAr ? 'تمت دراسته' : 'Studied') : (isAr ? 'تسجيل كمدروس' : 'Mark Studied')}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Discover Topic */}
      <form
        onSubmit={handleAddTopic}
        className="border p-5 space-y-3"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Compass className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
          <span>{isAr ? 'إضافة موضوع استكشافي جديد' : 'Add Discover Topic'}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={isAr ? 'عنوان الموضوع' : 'Topic title'}
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <select
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            className="min-h-[40px] px-2 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          >
            {DISCOVER_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            type="text"
            value={newSource}
            onChange={(e) => setNewSource(e.target.value)}
            placeholder={isAr ? 'المصدر أو الرابط' : 'Source'}
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSummary}
            onChange={(e) => setNewSummary(e.target.value)}
            placeholder={isAr ? 'ملخص الفكرة...' : 'Summary...'}
            className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <button
            type="submit"
            className="min-h-[40px] px-4 text-xs font-semibold"
            style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
          >
            {isAr ? 'حفظ' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
};

/* ==========================================================================
   SECTION 12: PERSONAL DEVELOPMENT & JOURNAL
   ========================================================================== */
export const DevelopmentView: React.FC = () => {
  const { state, addGoal, toggleGoalStep, addJournalEntry } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  const [goalTitle, setGoalTitle] = useState('');
  const [goalHorizon, setGoalHorizon] = useState<'short' | 'long'>('short');
  const [goalStepsRaw, setGoalStepsRaw] = useState('');

  const [jEvents, setJEvents] = useState('');
  const [jThoughts, setJThoughts] = useState('');
  const [jAchievements, setJAchievements] = useState('');
  const [jSkills, setJSkills] = useState('');
  const [jCalm, setJCalm] = useState('');

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    addGoal(
      goalTitle.trim(),
      goalHorizon,
      'تطوير شخصي',
      goalStepsRaw.split(',').map((s) => s.trim()).filter(Boolean)
    );
    setGoalTitle('');
    setGoalStepsRaw('');
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jEvents.trim() && !jThoughts.trim()) return;
    addJournalEntry({
      date: getTodayStr(),
      events: jEvents.trim(),
      thoughts: jThoughts.trim(),
      achievements: jAchievements.trim(),
      skillsLearned: jSkills.trim(),
      calmReflection: jCalm.trim() || 'مراجعة هادئة متوازنة دون جلد للذات.',
    });
    setJEvents('');
    setJThoughts('');
    setJAchievements('');
    setJSkills('');
    setJCalm('');
  };

  const mentalExercises = [
    { title: 'تدريب التركيز والانتباه (10 دقائق)', desc: 'اختر مهمة واحدة وأغلق كل المشتتات لمدة 10 دقائق كاملة.' },
    { title: 'التفكير المنطقي وحل المشكلات تدريجيًا', desc: 'قسّم أي مشكلة معقدة إلى 3 أسباب جذرية وخطوة واحدة قابلة للتنفيذ الآن.' },
    { title: 'مهارات التواصل وتنظيم الحديث', desc: 'لخّص فكرة تعلمتها اليوم في 3 جمل واضحة ومباشرة.' },
    { title: 'الهدوء وضبط الانفعال ومراجعة الذات دون جلدها', desc: 'تعامل مع أي تأخير على أنه معلومة لتحسين الغد، لا حكمًا على قيمتك.' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{isAr ? 'تطوير الشخصية والأهداف واليوميات' : 'Personal Development & Journal'}</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
          {isAr
            ? 'أهداف قصيرة وطويلة المدى · دفتر اليوميات · سجل الإنجازات والمهارات · تدريبات التركيز والهدوء'
            : 'Short & Long-Term Goals · Daily Journal · Cognitive & Calm Training'}
        </p>
      </div>

      {/* Goals + Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section
          className="border p-5 space-y-4"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold flex items-center gap-2">
            <Target className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <span>{isAr ? 'الأهداف النشطة وتقسيمها لخطوات' : 'Active Goals & Steps'}</span>
          </h2>
          <div className="space-y-3">
            {state.goals.map((g) => {
              const doneSteps = g.steps.filter((s) => s.done).length;
              const pct = g.steps.length > 0 ? Math.round((doneSteps / g.steps.length) * 100) : 0;
              return (
                <div
                  key={g.id}
                  className="p-3.5 border space-y-2"
                  style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: 'var(--ds-accent)' }}>
                      {g.horizon === 'long' ? (isAr ? 'هدف طويل المدى' : 'Long-term') : (isAr ? 'هدف قصير المدى' : 'Short-term')}
                    </span>
                    <span className="font-mono-tabular">{pct}%</span>
                  </div>
                  <div className="text-sm font-bold">{g.title}</div>
                  <div className="space-y-1.5">
                    {g.steps.map((st) => (
                      <button
                        key={st.id}
                        onClick={() => toggleGoalStep(g.id, st.id)}
                        className="w-full text-start flex items-center gap-2 text-xs py-1"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: st.done ? 'var(--ds-accent)' : 'var(--ds-muted)' }} />
                        <span className={st.done ? 'line-through opacity-70' : ''}>{st.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleAddGoal} className="space-y-2 pt-2 border-t" style={{ borderColor: 'var(--ds-border)' }}>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
                placeholder={isAr ? 'عنوان الهدف الجديد' : 'New goal title'}
                className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <select
                value={goalHorizon}
                onChange={(e) => setGoalHorizon(e.target.value as 'short' | 'long')}
                className="min-h-[40px] px-2 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <option value="short">{isAr ? 'قصير المدى' : 'Short'}</option>
                <option value="long">{isAr ? 'طويل المدى' : 'Long'}</option>
              </select>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={goalStepsRaw}
                onChange={(e) => setGoalStepsRaw(e.target.value)}
                placeholder={isAr ? 'الخطوات مفصولة بفاصلة (خطوة 1, خطوة 2)' : 'Steps separated by comma'}
                className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <button
                type="submit"
                className="min-h-[40px] px-4 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
              >
                {isAr ? 'إضافة' : 'Add'}
              </button>
            </div>
          </form>
        </section>

        {/* Daily Journal */}
        <section
          className="border p-5 space-y-4"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold">{isAr ? 'دفتر اليوميات وسجل الإنجازات' : 'Daily Journal & Achievements'}</h2>
          <form onSubmit={handleAddJournal} className="space-y-2.5">
            <input
              type="text"
              value={jEvents}
              onChange={(e) => setJEvents(e.target.value)}
              placeholder={isAr ? 'أحداث اليوم...' : 'Today events...'}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <input
              type="text"
              value={jAchievements}
              onChange={(e) => setJAchievements(e.target.value)}
              placeholder={isAr ? 'إنجازات اليوم ومهارات مكتسبة...' : 'Achievements & skills...'}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <input
              type="text"
              value={jThoughts}
              onChange={(e) => setJThoughts(e.target.value)}
              placeholder={isAr ? 'أفكار وتأملات هادئة دون جلد الذات...' : 'Calm reflection...'}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <button
              type="submit"
              className="w-full min-h-[40px] text-xs font-semibold"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
            >
              {isAr ? 'حفظ تدوينة اليوم' : 'Save Journal Entry'}
            </button>
          </form>

          <div className="space-y-2 max-h-60 overflow-y-auto pt-2">
            {state.journal.map((jr) => (
              <div
                key={jr.id}
                className="p-3 border space-y-1 text-xs"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div className="font-mono-tabular font-bold" style={{ color: 'var(--ds-accent)' }}>{jr.date}</div>
                {jr.events && <p>{jr.events}</p>}
                {jr.achievements && <p style={{ color: 'var(--ds-muted)' }}>{jr.achievements}</p>}
                {jr.calmReflection && <p className="italic" style={{ color: 'var(--ds-muted)' }}>{jr.calmReflection}</p>}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Mental & Communication Exercises */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {mentalExercises.map((ex) => (
          <div
            key={ex.title}
            className="p-4 border space-y-1.5"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
          >
            <h3 className="text-xs font-bold" style={{ color: 'var(--ds-accent)' }}>{ex.title}</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ds-muted)' }}>{ex.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

/* ==========================================================================
   SECTION 13: HABITS, 140 MOTIVATION MESSAGES & 500 QUOTES
   ========================================================================== */
export const HabitsQuotesView: React.FC = () => {
  const { state, toggleHabitToday, addHabit, deleteHabit, toggleQuoteFavorite, addCustomQuote } = useDaySystem();
  const isAr = state.settings.language === 'ar';
  const today = getTodayStr();

  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newHabitTime, setNewHabitTime] = useState('08:00');
  const [quoteTopic, setQuoteTopic] = useState<'all' | 'fav' | QuoteItem['topic']>('all');
  const [quoteSearch, setQuoteSearch] = useState('');
  const [customText, setCustomText] = useState('');
  const [customAuthor, setCustomAuthor] = useState('');

  const allQuotes = useMemo(() => [...state.customQuotes, ...QUOTES_500], [state.customQuotes]);

  const displayedQuotes = useMemo(() => {
    return allQuotes
      .filter((q) => {
        if (quoteTopic === 'fav') return state.favoriteQuotes.includes(q.id);
        if (quoteTopic !== 'all' && q.topic !== quoteTopic) return false;
        if (quoteSearch.trim()) {
          return q.text.includes(quoteSearch) || q.author.includes(quoteSearch);
        }
        return true;
      })
      .slice(0, 40);
  }, [allQuotes, quoteTopic, quoteSearch, state.favoriteQuotes]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{isAr ? 'العادات اليومية ومكتبة 500 حكمة و140 رسالة' : 'Habits & 500 Quotes'}</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
          {isAr
            ? 'سلاسل الاستمرارية · تذكير بأن الراحة جزء من التطور · مكتبة 140 رسالة تشجيعية و500 حكمة مصنفة'
            : 'Daily Streaks · Rest Reminders · 140 Motivational Messages · 500 Wisdom Quotes'}
        </p>
      </div>

      {/* Habits Tracker */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold flex items-center gap-2">
            <Flame className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <span>{isAr ? 'العادات اليومية' : 'Daily Habits'}</span>
          </h2>
          <span className="text-xs font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
            {state.habits.filter((h) => h.completedDates.includes(today)).length}/{state.habits.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {state.habits.map((h) => {
            const done = h.completedDates.includes(today);
            return (
              <div
                key={h.id}
                className="p-3 border flex items-center justify-between gap-2"
                style={{
                  backgroundColor: done ? 'var(--ds-surface-alt)' : 'transparent',
                  borderColor: done ? 'var(--ds-accent)' : 'var(--ds-border)',
                  borderRadius: '10px',
                }}
              >
                <button onClick={() => toggleHabitToday(h.id)} className="flex-1 text-start flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: done ? 'var(--ds-accent)' : 'var(--ds-muted)' }} />
                  <div>
                    <div className={`text-xs font-bold ${done ? 'line-through opacity-70' : ''}`}>{h.title}</div>
                    <div className="text-[11px] font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
                      {h.time} · {h.streak} {isAr ? 'أيام استمرارية' : 'day streak'}
                    </div>
                  </div>
                </button>
                <button onClick={() => deleteHabit(h.id)} className="p-1.5 text-rose-400" aria-label="Delete habit">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newHabitTitle.trim()) return;
            addHabit(newHabitTitle.trim(), newHabitTime, 'daily');
            setNewHabitTitle('');
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            value={newHabitTitle}
            onChange={(e) => setNewHabitTitle(e.target.value)}
            placeholder={isAr ? 'عادة يومية صغيرة جديدة...' : 'New daily habit...'}
            className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <input
            type="time"
            value={newHabitTime}
            onChange={(e) => setNewHabitTime(e.target.value)}
            className="min-h-[40px] px-3 border bg-transparent text-xs font-mono-tabular"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <button
            type="submit"
            className="min-h-[40px] px-4 text-xs font-semibold"
            style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
          >
            {isAr ? 'إضافة عادة' : 'Add Habit'}
          </button>
        </form>
      </section>

      {/* 140 Motivational Messages Spotlight */}
      <section
        className="border p-5 space-y-3"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold" style={{ color: 'var(--ds-accent)' }}>
            {isAr ? 'مكتبة 140 رسالة تشجيعية' : '140 Motivational Messages'}
          </h2>
          <span className="text-xs font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>140 / 140</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {MOTIVATIONAL_MESSAGES_140.slice(0, 6).map((m) => (
            <div
              key={m.id}
              className="p-3 border text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            >
              {m.text}
            </div>
          ))}
        </div>
      </section>

      {/* 500 Quotes Library */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-base font-bold">
            {isAr ? `مكتبة ${allQuotes.length} اقتباس وحكمة` : `${allQuotes.length} Wisdom Quotes`}
          </h2>
          <input
            type="text"
            value={quoteSearch}
            onChange={(e) => setQuoteSearch(e.target.value)}
            placeholder={isAr ? 'ابحث في الحكم...' : 'Search quotes...'}
            className="min-h-[38px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: isAr ? 'الكل (500)' : 'All' },
            { id: 'fav', label: isAr ? 'المفضلة' : 'Favorites' },
            { id: 'patience', label: isAr ? 'الصبر' : 'Patience' },
            { id: 'consistency', label: isAr ? 'الاستمرارية' : 'Consistency' },
            { id: 'learning', label: isAr ? 'التعلم' : 'Learning' },
            { id: 'rest', label: isAr ? 'الراحة' : 'Rest' },
            { id: 'discipline', label: isAr ? 'الانضباط' : 'Discipline' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setQuoteTopic(t.id as typeof quoteTopic)}
              className="min-h-[36px] px-3 text-xs border"
              style={{
                borderRadius: '8px',
                borderColor: quoteTopic === t.id ? 'var(--ds-accent)' : 'var(--ds-border)',
                color: quoteTopic === t.id ? 'var(--ds-accent)' : 'var(--ds-muted)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
          {displayedQuotes.map((q) => {
            const fav = state.favoriteQuotes.includes(q.id);
            return (
              <div
                key={q.id}
                className="p-3.5 border flex items-start justify-between gap-2"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div className="space-y-1">
                  <p className="text-xs leading-relaxed">“{q.text}”</p>
                  <p className="text-[11px]" style={{ color: 'var(--ds-muted)' }}>{q.author}</p>
                </div>
                <button onClick={() => toggleQuoteFavorite(q.id)} className="p-1.5 shrink-0" aria-label="Favorite quote">
                  <Star className="w-4 h-4" style={{ color: fav ? 'var(--ds-accent)' : 'var(--ds-muted)' }} fill={fav ? 'currentColor' : 'none'} />
                </button>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!customText.trim()) return;
            addCustomQuote(customText.trim(), customAuthor.trim(), 'learning');
            setCustomText('');
            setCustomAuthor('');
          }}
          className="flex flex-col sm:flex-row gap-2 pt-2 border-t"
          style={{ borderColor: 'var(--ds-border)' }}
        >
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder={isAr ? 'أضف اقتباسًا شخصيًا...' : 'Add personal quote...'}
            className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <input
            type="text"
            value={customAuthor}
            onChange={(e) => setCustomAuthor(e.target.value)}
            placeholder={isAr ? 'القائل (اختياري)' : 'Author'}
            className="sm:w-44 min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <button
            type="submit"
            className="min-h-[40px] px-4 text-xs font-semibold"
            style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
          >
            {isAr ? 'حفظ الاقتباس' : 'Save Quote'}
          </button>
        </form>
      </section>
    </div>
  );
};

/* ==========================================================================
   SECTION 14: ANALYTICS & PROGRESS REPORTS
   ========================================================================== */
export const AnalyticsView: React.FC = () => {
  const { state } = useDaySystem();
  const isAr = state.settings.language === 'ar';
  const today = getTodayStr();

  const subjectMetrics = useMemo(() => {
    return state.subjects.map((sub) => {
      const lecs = sub.units.flatMap((u) => u.lessons.flatMap((l) => l.lectures));
      const done = lecs.filter((l) => l.completed).length;
      const mins = lecs.filter((l) => l.completed).reduce((a, b) => a + b.durationMinutes, 0);
      const pct = lecs.length > 0 ? Math.round((done / lecs.length) * 100) : 0;
      return { id: sub.id, name: sub.name, total: lecs.length, done, mins, pct };
    });
  }, [state.subjects]);

  const totalLecs = subjectMetrics.reduce((a, b) => a + b.total, 0);
  const doneLecs = subjectMetrics.reduce((a, b) => a + b.done, 0);
  const totalStudyHours = (subjectMetrics.reduce((a, b) => a + b.mins, 0) / 60).toFixed(1);

  const dailyBars = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = addDaysStr(today, i - 6);
      const list = state.sessions.filter((s) => s.date === d);
      const done = list.filter((s) => s.completed).length;
      const pct = list.length > 0 ? Math.round((done / list.length) * 100) : 0;
      return { date: d.slice(5), pct };
    });
  }, [state.sessions, today]);

  const sortedByProgress = [...subjectMetrics].sort((a, b) => b.pct - a.pct);
  const topSubject = sortedByProgress[0];
  const needsAttention = sortedByProgress[sortedByProgress.length - 1];

  const handleExportReport = () => {
    const lines = [
      `DAY SYSTEM PROGRESS REPORT (${today})`,
      `Lectures Completed: ${doneLecs}/${totalLecs} (${totalStudyHours} hrs)`,
      `Books Read/Reading: ${state.books.length}`,
      `Fitness Logs: ${state.fitnessLogs.length}`,
      '',
      'Subjects:',
      ...subjectMetrics.map((m) => `- ${m.name}: ${m.done}/${m.total} (${m.pct}%)`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `day-system-report-${today}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'الإحصائيات وتقارير التقدم' : 'Analytics & Reports'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr
              ? 'إنجاز يومي وأسبوعي وشهري · ساعات التعلم · مقارنة المواد وتصدير التقارير'
              : 'Daily/Weekly/Monthly Progress · Study Hours · Subject Breakdown'}
          </p>
        </div>
        <button
          onClick={handleExportReport}
          className="min-h-[42px] px-4 py-2 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
        >
          <Download className="w-4 h-4" />
          <span>{isAr ? 'تصدير تقرير التقدم' : 'Export Report'}</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: isAr ? 'ساعات التعلم المنجزة' : 'Study Hours', val: `${totalStudyHours}h` },
          { label: isAr ? 'المحاضرات المكتملة' : 'Completed Lectures', val: `${doneLecs}/${totalLecs}` },
          { label: isAr ? 'جلسات اللياقة المسجلة' : 'Fitness Logs', val: String(state.fitnessLogs.length) },
          { label: isAr ? 'إجمالي الملاحظات' : 'Saved Notes', val: String(state.notes.length) },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="p-4 border space-y-1"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
          >
            <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>{kpi.label}</div>
            <div className="font-mono-tabular text-2xl font-bold" style={{ color: 'var(--ds-accent)' }}>{kpi.val}</div>
          </div>
        ))}
      </div>

      {/* 7-Day Completion Bar Chart */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold flex items-center gap-2">
            <BarChart3 className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <span>{isAr ? 'رسم بياني للإنجاز الأسبوعي' : '7-Day Completion Chart'}</span>
          </h2>
          <span className="text-xs" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'مقارنة آخر 7 أيام' : 'Last 7 Days'}</span>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-40 pt-4">
          {dailyBars.map((b) => (
            <div key={b.date} className="h-full flex flex-col items-center justify-end gap-1.5">
              <span className="font-mono-tabular text-[11px]">{b.pct}%</span>
              <div className="w-full max-w-[36px] flex-1 flex items-end rounded-md overflow-hidden" style={{ backgroundColor: 'var(--ds-surface-alt)' }}>
                <div
                  className="w-full transition-all rounded-t-md"
                  style={{ height: `${Math.max(6, b.pct)}%`, backgroundColor: 'var(--ds-accent)' }}
                />
              </div>
              <span className="font-mono-tabular text-[10px]" style={{ color: 'var(--ds-muted)' }}>{b.date}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Per-Subject Breakdown & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold">{isAr ? 'إحصائيات المواد الدراسية' : 'Subject Progress'}</h2>
          <div className="space-y-3">
            {subjectMetrics.map((m) => (
              <div key={m.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{m.name}</span>
                  <span className="font-mono-tabular" style={{ color: 'var(--ds-accent)' }}>
                    {m.done}/{m.total} · {m.pct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--ds-surface-alt)' }}>
                  <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: 'var(--ds-accent)' }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold">{isAr ? 'تحليل التوازن والأولويات' : 'Balance Insights'}</h2>
          {topSubject && (
            <div className="p-3.5 border space-y-1" style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}>
              <div className="text-xs" style={{ color: 'var(--ds-accent)' }}>{isAr ? 'أكثر مادة تقدمًا' : 'Strongest Subject'}</div>
              <div className="text-sm font-bold">{topSubject.name} ({topSubject.pct}%)</div>
            </div>
          )}
          {needsAttention && (
            <div className="p-3.5 border space-y-1" style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}>
              <div className="text-xs text-amber-300">{isAr ? 'مادة تحتاج اهتمامًا أكبر' : 'Needs Attention'}</div>
              <div className="text-sm font-bold">{needsAttention.name} ({needsAttention.pct}%)</div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

/* ==========================================================================
   SECTION 18: NOTES & JOURNAL VAULT
   ========================================================================== */
export const NotesView: React.FC = () => {
  const { state, addNote, updateNote, deleteNote } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('تعليم');
  const [linkedLabel, setLinkedLabel] = useState('');

  const filtered = useMemo(() => {
    const sorted = [...state.notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    if (!search.trim()) return sorted;
    const q = search.toLowerCase();
    return sorted.filter((n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q));
  }, [state.notes, search]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addNote({
      title: title.trim(),
      content: content.trim(),
      category,
      date: getTodayStr(),
      pinned: false,
      linkedLabel: linkedLabel.trim() || undefined,
    });
    setTitle('');
    setContent('');
    setLinkedLabel('');
  };

  const exportNotes = () => {
    const txt = state.notes
      .map((n) => `# ${n.title} (${n.date} - ${n.category})\n${n.content}\n`)
      .join('\n---\n\n');
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `day-system-notes-${getTodayStr()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'دفتر الملاحظات والمراجعات' : 'Notes & Review Vault'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr ? 'حفظ تلقائي · تثبيت الملاحظات المهمة · ربط بالمواد والكتب · تصدير' : 'Auto-saved · Pinned · Linked · Exportable'}
          </p>
        </div>
        <button
          onClick={exportNotes}
          className="min-h-[40px] px-4 text-xs font-semibold border flex items-center gap-1.5 self-start sm:self-auto"
          style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
        >
          <Download className="w-4 h-4" />
          <span>{isAr ? 'تصدير الملاحظات' : 'Export Notes'}</span>
        </button>
      </div>

      <form
        onSubmit={handleCreate}
        className="border p-5 space-y-3"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isAr ? 'عنوان الملاحظة' : 'Note title'}
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[40px] px-2 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          >
            <option value="تعليم">تعليم</option>
            <option value="أفكار مستقبلية">أفكار مستقبلية</option>
            <option value="مراجعة أسبوعية">مراجعة أسبوعية</option>
            <option value="مراجعة شهرية">مراجعة شهرية</option>
            <option value="قراءة">قراءة</option>
          </select>
          <input
            type="text"
            value={linkedLabel}
            onChange={(e) => setLinkedLabel(e.target.value)}
            placeholder={isAr ? 'ربط بمادة / كتاب / هدف (اختياري)' : 'Link to subject/book'}
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
        </div>
        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={isAr ? 'محتوى الملاحظة...' : 'Write note content...'}
          className="w-full p-3 border bg-transparent text-xs"
          style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
        />
        <button
          type="submit"
          className="min-h-[40px] px-4 text-xs font-semibold inline-flex items-center gap-1.5"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إنشاء ملاحظة' : 'Create Note'}</span>
        </button>
      </form>

      <div className="relative">
        <Search className="w-4 h-4 absolute top-3 start-3" style={{ color: 'var(--ds-muted)' }} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={isAr ? 'ابحث في الملاحظات...' : 'Search notes...'}
          className="w-full min-h-[42px] ps-9 pe-3 border bg-transparent text-sm"
          style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((n: NoteItem) => (
          <div
            key={n.id}
            className="border p-4 space-y-2.5"
            style={{
              backgroundColor: 'var(--ds-surface)',
              borderColor: n.pinned ? 'var(--ds-accent)' : 'var(--ds-border)',
              borderRadius: '12px',
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px]" style={{ color: 'var(--ds-muted)' }}>
                  {n.category} · {n.date} {n.linkedLabel ? `· ${n.linkedLabel}` : ''}
                </div>
                <h3 className="text-sm font-bold mt-0.5">{n.title}</h3>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateNote(n.id, { pinned: !n.pinned })}
                  className="p-1.5"
                  aria-label="Pin note"
                >
                  <Pin className="w-4 h-4" style={{ color: n.pinned ? 'var(--ds-accent)' : 'var(--ds-muted)' }} />
                </button>
                <button onClick={() => deleteNote(n.id)} className="p-1.5 text-rose-400" aria-label="Delete note">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-xs leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--ds-muted)' }}>
              {n.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
