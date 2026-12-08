import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  ExternalLink,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { HISTORY_TIMELINE, MATH_FORMULAS } from '../data/curriculum';
import { useDaySystem } from '../store/useDaySystemStore';
import { Lecture, SubjectCourse, SubjectTrackId } from '../types/system';

interface EducationViewProps {
  initialTrack?: SubjectTrackId | 'all';
}

export const EducationView: React.FC<EducationViewProps> = ({ initialTrack = 'all' }) => {
  const {
    state,
    setState,
    toggleLectureComplete,
    toggleLectureReview,
    updateLectureNotes,
    addSubject,
    renameSubject,
    deleteSubject,
    addLectureToSubject,
    addGlossaryTerm,
    toggleGlossaryFlag,
  } = useDaySystem();

  const isAr = state.settings.language === 'ar';
  const [selectedTrack, setSelectedTrack] = useState<SubjectTrackId | 'all'>(initialTrack);
  const [activeLectureCtx, setActiveLectureCtx] = useState<{ subjectId: string; lecture: Lecture } | null>(null);
  const [lectureNoteDraft, setLectureNoteDraft] = useState('');
  const [searchGlossary, setSearchGlossary] = useState('');
  const [glossaryFilter, setGlossaryFilter] = useState<'all' | 'hard' | 'fav'>('all');
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubEn, setNewSubEn] = useState('');
  const [newSubLevel, setNewSubLevel] = useState<SubjectCourse['level']>('Beginner');
  const [newSubGoal, setNewSubGoal] = useState('');

  const [showAddLectureFor, setShowAddLectureFor] = useState<{
    subjectId: string;
    unitId: string;
    lessonId: string;
  } | null>(null);
  const [lecTitle, setLecTitle] = useState('');
  const [lecDesc, setLecDesc] = useState('');
  const [lecDur, setLecDur] = useState(40);
  const [lecDate, setLecDate] = useState(new Date().toISOString().slice(0, 10));
  const [lecTextUrl, setLecTextUrl] = useState('');
  const [lecVideoUrl, setLecVideoUrl] = useState('');

  const [newTermEn, setNewTermEn] = useState('');
  const [newTermAr, setNewTermAr] = useState('');
  const [newTermDef, setNewTermDef] = useState('');
  const [newTermSubj, setNewTermSubj] = useState('Heavy Equipment');

  const [newMathProb, setNewMathProb] = useState('');
  const [newMathFormula, setNewMathFormula] = useState('');
  const [errWrong, setErrWrong] = useState('');
  const [errCorrect, setErrCorrect] = useState('');
  const [errRule, setErrRule] = useState('');

  const filteredSubjects = useMemo(
    () =>
      selectedTrack === 'all'
        ? state.subjects
        : state.subjects.filter((s) => s.track === selectedTrack),
    [state.subjects, selectedTrack]
  );

  const reviewLectures = useMemo(() => {
    const items: { subject: SubjectCourse; lecture: Lecture }[] = [];
    for (const s of state.subjects) {
      for (const u of s.units) {
        for (const l of u.lessons) {
          for (const lec of l.lectures) {
            if (lec.needsReview) items.push({ subject: s, lecture: lec });
          }
        }
      }
    }
    return items;
  }, [state.subjects]);

  const filteredGlossary = useMemo(() => {
    return state.glossary.filter((g) => {
      if (glossaryFilter === 'hard' && !g.isHard) return false;
      if (glossaryFilter === 'fav' && !g.isFavorite) return false;
      if (searchGlossary.trim()) {
        const q = searchGlossary.toLowerCase();
        return (
          g.termEn.toLowerCase().includes(q) ||
          g.termAr.toLowerCase().includes(q) ||
          g.definition.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.glossary, glossaryFilter, searchGlossary]);

  const openLecture = (subjectId: string, lec: Lecture) => {
    setActiveLectureCtx({ subjectId, lecture: lec });
    setLectureNoteDraft(lec.notes);
  };

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;
    addSubject(newSubName.trim(), newSubEn.trim() || newSubName.trim(), newSubLevel, newSubGoal.trim());
    setNewSubName('');
    setNewSubEn('');
    setNewSubGoal('');
    setShowAddSubject(false);
  };

  const handleCreateLecture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showAddLectureFor || !lecTitle.trim()) return;
    addLectureToSubject(showAddLectureFor.subjectId, showAddLectureFor.unitId, showAddLectureFor.lessonId, {
      title: lecTitle.trim(),
      description: lecDesc.trim() || 'محاضرة مضافة إلى المسار التعليمي',
      objectives: ['فهم المفاهيم الأساسية للمحاضرة', 'تطبيق أمثلة عملية'],
      keyConcepts: [],
      examples: [],
      summary: lecDesc.trim(),
      notes: '',
      durationMinutes: Number(lecDur) || 40,
      scheduledDate: lecDate,
      completed: false,
      needsReview: false,
      textResourceUrl: lecTextUrl.trim() || undefined,
      videoResourceUrl: lecVideoUrl.trim() || undefined,
      attachments: [],
    });
    setLecTitle('');
    setLecDesc('');
    setLecTextUrl('');
    setLecVideoUrl('');
    setShowAddLectureFor(null);
  };

  const handleAddTerm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTermEn.trim() || !newTermAr.trim()) return;
    addGlossaryTerm({
      termEn: newTermEn.trim(),
      termAr: newTermAr.trim(),
      definition: newTermDef.trim() || newTermAr.trim(),
      subject: newTermSubj,
      isHard: false,
      isFavorite: false,
    });
    setNewTermEn('');
    setNewTermAr('');
    setNewTermDef('');
  };

  const trackTabs: { id: SubjectTrackId | 'all'; label: string }[] = [
    { id: 'all', label: isAr ? 'الكل' : 'All' },
    { id: 'heavy-diesel', label: isAr ? 'المعدات والديزل' : 'Heavy Diesel' },
    { id: 'math', label: isAr ? 'الرياضيات' : 'Math' },
    { id: 'science', label: isAr ? 'العلوم' : 'Science' },
    { id: 'english', label: isAr ? 'الإنجليزية' : 'English' },
    { id: 'history', label: isAr ? 'التاريخ' : 'History' },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Track Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'نظام التعليم والمسارات' : 'Education System'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr
              ? 'خطة تأسيسية 20 أسبوعًا + 5 أشهر · بدون اختبارات قسرية · تسجيل إنجاز كل محاضرة'
              : '20-week foundation + 5-month mastery · Self-paced lecture tracking'}
          </p>
        </div>
        <button
          onClick={() => setShowAddSubject(true)}
          className="min-h-[42px] px-4 py-2 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إضافة مادة جديدة' : 'Add Subject'}</span>
        </button>
      </div>

      {/* Segmented Track Filter */}
      <div
        className="flex items-center gap-1.5 p-1.5 overflow-x-auto border"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
      >
        {trackTabs.map((tab) => {
          const active = selectedTrack === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTrack(tab.id)}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
              style={{
                borderRadius: '8px',
                backgroundColor: active ? 'var(--ds-accent)' : 'transparent',
                color: active ? 'var(--ds-accent-fg)' : 'var(--ds-muted)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Heavy Equipment & Diesel Technical Banner + SVG Diagrams when viewing Heavy Diesel or All */}
      {selectedTrack === 'heavy-diesel' && (
        <section
          className="border overflow-hidden"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
            <div className="relative min-h-[200px]">
              <img
                src="/src/assets/images/heavy_equipment_hero_1796674365068.jpg"
                alt="Heavy Equipment and Diesel Engine Components"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {isAr ? 'مختبر المعدات الثقيلة ومحركات الديزل' : 'Heavy Equipment & Diesel Lab'}
                  </h2>
                  <p className="text-xs text-stone-300 mt-0.5">
                    {isAr ? 'الحفارات · اللوادر · البلدوزرات · الهيدروليك · دورة الديزل رباعية الأشواط' : 'Excavators · Hydraulics · 4-Stroke Diesel Cycle'}
                  </p>
                </div>
              </div>
            </div>

            {/* Built-in Interactive SVG Technical Diagram: 4-Stroke Diesel Cycle */}
            <div className="p-5 space-y-3">
              <h3 className="text-sm font-bold" style={{ color: 'var(--ds-accent)' }}>
                {isAr ? 'مخطط توضيحي: دورة محرك الديزل رباعية الأشواط' : '4-Stroke Diesel Cycle Diagram'}
              </h3>
              <svg viewBox="0 0 420 120" className="w-full h-auto">
                {[
                  { x: 10, title: '1. السحب', sub: 'Intake', note: 'هواء نقي فقط' },
                  { x: 112, title: '2. الضغط', sub: 'Compression', note: '18:1 · 550°C' },
                  { x: 214, title: '3. القدرة', sub: 'Power', note: 'حقن واشتعال' },
                  { x: 316, title: '4. العادم', sub: 'Exhaust', note: 'طرد الغازات' },
                ].map((st, idx) => (
                  <g key={st.title} transform={`translate(${st.x}, 8)`}>
                    <rect width="94" height="104" rx="8" fill="var(--ds-surface-alt)" stroke="var(--ds-border)" />
                    <rect x="33" y="18" width="28" height="38" rx="3" fill="none" stroke="var(--ds-accent)" strokeWidth="1.5" />
                    <rect
                      x="36"
                      y={idx === 0 || idx === 2 ? 36 : 22}
                      width="22"
                      height="14"
                      rx="2"
                      fill="var(--ds-accent)"
                      fillOpacity="0.8"
                    />
                    <text x="47" y="74" textAnchor="middle" fill="var(--ds-text)" fontSize="10" fontWeight="600">
                      {st.title}
                    </text>
                    <text x="47" y="88" textAnchor="middle" fill="var(--ds-muted)" fontSize="8">
                      {st.sub}
                    </text>
                    <text x="47" y="100" textAnchor="middle" fill="var(--ds-accent)" fontSize="8">
                      {st.note}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </section>
      )}

      {/* Track-specific Notebooks */}
      {selectedTrack === 'math' && (
        <section
          className="border p-5 space-y-4"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold" style={{ color: 'var(--ds-accent)' }}>
            {isAr ? 'دفتر قوانين الرياضيات وسجل المسائل للمراجعة' : 'Math Formulas & Review Problems'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MATH_FORMULAS.map((f) => (
              <div
                key={f.id}
                className="p-3 border space-y-1"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div className="text-xs font-medium">{f.title}</div>
                <div className="font-mono-tabular text-sm font-bold" style={{ color: 'var(--ds-accent)' }}>
                  {f.formula}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-2 space-y-2">
            <h3 className="text-xs font-bold" style={{ color: 'var(--ds-muted)' }}>
              {isAr ? 'سجل المسائل التي تحتاج مراجعة' : 'Problems for Review'}
            </h3>
            {state.mathReviewProblems.map((p) => (
              <button
                key={p.id}
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    mathReviewProblems: prev.mathReviewProblems.map((mp) =>
                      mp.id === p.id ? { ...mp, solved: !mp.solved } : mp
                    ),
                  }))
                }
                className="w-full min-h-[42px] px-3 py-2 border flex items-center justify-between text-start text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <span className={p.solved ? 'line-through opacity-70' : ''}>{p.title}</span>
                <span className="font-mono-tabular" style={{ color: 'var(--ds-accent)' }}>
                  {p.formula}
                </span>
              </button>
            ))}
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <input
                type="text"
                value={newMathProb}
                onChange={(e) => setNewMathProb(e.target.value)}
                placeholder={isAr ? 'أضف مسألة للمراجعة...' : 'Add math problem...'}
                className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <input
                type="text"
                value={newMathFormula}
                onChange={(e) => setNewMathFormula(e.target.value)}
                placeholder={isAr ? 'القانون أو الحل' : 'Solution/Formula'}
                className="sm:w-48 min-h-[40px] px-3 border bg-transparent text-xs font-mono-tabular"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <button
                onClick={() => {
                  if (!newMathProb.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    mathReviewProblems: [
                      ...prev.mathReviewProblems,
                      { id: `mr-${Date.now()}`, title: newMathProb.trim(), formula: newMathFormula.trim() || 'قيد الحل', solved: false },
                    ],
                  }));
                  setNewMathProb('');
                  setNewMathFormula('');
                }}
                className="min-h-[40px] px-4 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
              >
                {isAr ? 'إضافة' : 'Add'}
              </button>
            </div>
          </div>
        </section>
      )}

      {selectedTrack === 'english' && (
        <section
          className="border p-5 space-y-4"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold" style={{ color: 'var(--ds-accent)' }}>
            {isAr ? 'سجل الأخطاء اللغوية والقواعد' : 'English Error Log & Grammar Notes'}
          </h2>
          <div className="space-y-2">
            {state.englishErrors.map((er) => (
              <div
                key={er.id}
                className="p-3 border space-y-1 text-xs"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div className="flex flex-wrap gap-2">
                  <span className="line-through text-rose-400">{er.wrong}</span>
                  <span>→</span>
                  <span className="font-semibold text-emerald-400">{er.correct}</span>
                </div>
                <p style={{ color: 'var(--ds-muted)' }}>{er.rule}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={errWrong}
              onChange={(e) => setErrWrong(e.target.value)}
              placeholder="Wrong sentence"
              className="min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <input
              type="text"
              value={errCorrect}
              onChange={(e) => setErrCorrect(e.target.value)}
              placeholder="Correct sentence"
              className="min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={errRule}
                onChange={(e) => setErrRule(e.target.value)}
                placeholder={isAr ? 'القاعدة' : 'Rule'}
                className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <button
                onClick={() => {
                  if (!errWrong.trim() || !errCorrect.trim()) return;
                  setState((prev) => ({
                    ...prev,
                    englishErrors: [
                      { id: `ee-${Date.now()}`, wrong: errWrong.trim(), correct: errCorrect.trim(), rule: errRule.trim() },
                      ...prev.englishErrors,
                    ],
                  }));
                  setErrWrong('');
                  setErrCorrect('');
                  setErrRule('');
                }}
                className="min-h-[40px] px-3 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
              >
                {isAr ? 'حفظ' : 'Save'}
              </button>
            </div>
          </div>
        </section>
      )}

      {selectedTrack === 'history' && (
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold" style={{ color: 'var(--ds-accent)' }}>
            {isAr ? 'التسلسل الزمني لتاريخ العالم والحضارات' : 'World History & Civilizations Timeline'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {HISTORY_TIMELINE.map((item) => (
              <div
                key={item.era}
                className="p-3.5 border space-y-1"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div className="font-mono-tabular text-xs font-bold" style={{ color: 'var(--ds-accent)' }}>
                  {item.era}
                </div>
                <div className="text-sm font-bold">{item.title}</div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ds-muted)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Courses List (Units -> Lessons -> Numbered Lectures) */}
      <div className="space-y-5">
        {filteredSubjects.map((sub) => {
          const allLectures = sub.units.flatMap((u) => u.lessons.flatMap((l) => l.lectures));
          const completedCount = allLectures.filter((l) => l.completed).length;
          const pct = allLectures.length > 0 ? Math.round((completedCount / allLectures.length) * 100) : 0;

          return (
            <section
              key={sub.id}
              className="border p-5 space-y-4"
              style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--ds-border)' }}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--ds-muted)' }}>
                    <span>{sub.nameEn}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sub.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular" style={{ color: 'var(--ds-accent)' }}>{pct}%</span>
                  </div>
                  <h2 className="text-lg font-bold">{sub.name}</h2>
                  <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>{sub.goal}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      const next = window.prompt(isAr ? 'تعديل اسم المادة:' : 'Rename subject:', sub.name);
                      if (next && next.trim()) renameSubject(sub.id, next.trim());
                    }}
                    className="min-h-[38px] px-3 py-1.5 text-xs border flex items-center gap-1"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تعديل' : 'Rename'}</span>
                  </button>
                  {sub.track === 'custom' && (
                    <button
                      onClick={() => deleteSubject(sub.id)}
                      className="min-h-[38px] px-3 py-1.5 text-xs border text-rose-400"
                      style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {sub.units.map((unit) => {
                const unitLecs = unit.lessons.flatMap((l) => l.lectures);
                const unitDone = unitLecs.filter((l) => l.completed).length;
                const unitPct = unitLecs.length > 0 ? Math.round((unitDone / unitLecs.length) * 100) : 0;

                return (
                  <div key={unit.id} className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <h3 className="font-semibold">{unit.title}</h3>
                      <span className="font-mono-tabular text-xs" style={{ color: 'var(--ds-muted)' }}>
                        {unitDone}/{unitLecs.length} · {unitPct}%
                      </span>
                    </div>

                    {unit.lessons.map((lesson) => (
                      <div key={lesson.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium" style={{ color: 'var(--ds-muted)' }}>
                            {lesson.title}
                          </span>
                          <button
                            onClick={() =>
                              setShowAddLectureFor({ subjectId: sub.id, unitId: unit.id, lessonId: lesson.id })
                            }
                            className="text-xs font-medium flex items-center gap-1 hover:underline"
                            style={{ color: 'var(--ds-accent)' }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{isAr ? 'إضافة محاضرة' : 'Add Lecture'}</span>
                          </button>
                        </div>

                        <div className="divide-y border" style={{ borderColor: 'var(--ds-border)', borderRadius: '12px' }}>
                          {lesson.lectures.map((lec) => (
                            <div
                              key={lec.id}
                              className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <button
                                onClick={() => openLecture(sub.id, lec)}
                                className="flex-1 text-start flex items-start gap-3"
                              >
                                <span
                                  className="font-mono-tabular text-xs font-bold px-2 py-1 shrink-0"
                                  style={{
                                    backgroundColor: 'var(--ds-surface-alt)',
                                    color: lec.completed ? 'var(--ds-accent)' : 'var(--ds-text)',
                                    borderRadius: '6px',
                                  }}
                                >
                                  #{String(lec.number).padStart(2, '0')}
                                </span>
                                <div className="space-y-1">
                                  <div className={`text-sm font-medium ${lec.completed ? 'opacity-75' : ''}`}>
                                    {lec.title}
                                  </div>
                                  <div className="text-xs flex flex-wrap items-center gap-2" style={{ color: 'var(--ds-muted)' }}>
                                    <span className="font-mono-tabular">{lec.durationMinutes}m</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono-tabular">{lec.scheduledDate}</span>
                                    {lec.needsReview && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span style={{ color: 'var(--ds-accent)' }}>
                                          {isAr ? 'للمراجعة' : 'Needs Review'}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </button>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  onClick={() => toggleLectureReview(sub.id, lec.id)}
                                  className="min-h-[38px] px-2.5 text-xs border"
                                  style={{
                                    borderColor: lec.needsReview ? 'var(--ds-accent)' : 'var(--ds-border)',
                                    color: lec.needsReview ? 'var(--ds-accent)' : 'var(--ds-muted)',
                                    borderRadius: '8px',
                                  }}
                                  title={isAr ? 'إضافة للمراجعة' : 'Mark for review'}
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => toggleLectureComplete(sub.id, lec.id)}
                                  className="min-h-[38px] px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
                                  style={{
                                    backgroundColor: lec.completed ? 'var(--ds-surface-alt)' : 'var(--ds-accent)',
                                    color: lec.completed ? 'var(--ds-accent)' : 'var(--ds-accent-fg)',
                                    borderRadius: '8px',
                                  }}
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>{lec.completed ? (isAr ? 'مكتملة' : 'Done') : (isAr ? 'إتمام' : 'Complete')}</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>

      {/* Weekly Review Queue */}
      {reviewLectures.length > 0 && (
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <h2 className="text-base font-bold">{isAr ? 'قائمة المراجعة الأسبوعية' : 'Weekly Review Queue'}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {reviewLectures.map(({ subject, lecture }) => (
              <button
                key={lecture.id}
                onClick={() => openLecture(subject.id, lecture)}
                className="p-3 border text-start flex items-center justify-between gap-3"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                <div>
                  <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>{subject.name}</div>
                  <div className="text-sm font-medium">{lecture.title}</div>
                </div>
                {isAr ? <ChevronLeft className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Bilingual Glossary & Terminology Vault */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold">
              {isAr ? 'قاموس المصطلحات والمفاهيم الصعبة (عربي – إنجليزي)' : 'Bilingual Glossary & Hard Concepts'}
            </h2>
            <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>
              {isAr ? 'معدات ثقيلة · ديزل · علوم · رياضيات · إنجليزية' : 'Heavy Equipment · Diesel · Science · Math · English'}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(['all', 'fav', 'hard'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setGlossaryFilter(f)}
                className="min-h-[36px] px-3 text-xs font-medium border"
                style={{
                  borderColor: glossaryFilter === f ? 'var(--ds-accent)' : 'var(--ds-border)',
                  color: glossaryFilter === f ? 'var(--ds-accent)' : 'var(--ds-muted)',
                  borderRadius: '8px',
                }}
              >
                {f === 'all' ? (isAr ? 'الكل' : 'All') : f === 'fav' ? (isAr ? 'المفضلة' : 'Favorites') : (isAr ? 'الصعبة' : 'Hard')}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 absolute top-3 start-3" style={{ color: 'var(--ds-muted)' }} />
          <input
            type="text"
            value={searchGlossary}
            onChange={(e) => setSearchGlossary(e.target.value)}
            placeholder={isAr ? 'ابحث في المصطلحات العربية والإنجليزية...' : 'Search terms...'}
            className="w-full min-h-[42px] ps-9 pe-3 border bg-transparent text-sm"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredGlossary.map((term) => (
            <div
              key={term.id}
              className="p-3.5 border space-y-1.5"
              style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold">{term.termEn}</div>
                  <div className="text-xs font-semibold" style={{ color: 'var(--ds-accent)' }}>{term.termAr}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleGlossaryFlag(term.id, 'isFavorite')}
                    className="p-1.5"
                    aria-label="Favorite term"
                  >
                    <Star
                      className="w-4 h-4"
                      style={{ color: term.isFavorite ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
                      fill={term.isFavorite ? 'currentColor' : 'none'}
                    />
                  </button>
                  <button
                    onClick={() => toggleGlossaryFlag(term.id, 'isHard')}
                    className="px-2 py-1 text-[11px] border"
                    style={{
                      borderColor: term.isHard ? 'var(--ds-accent)' : 'var(--ds-border)',
                      color: term.isHard ? 'var(--ds-accent)' : 'var(--ds-muted)',
                      borderRadius: '6px',
                    }}
                  >
                    {isAr ? 'صعب' : 'Hard'}
                  </button>
                </div>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ds-muted)' }}>{term.definition}</p>
              {term.example && <p className="text-[11px] font-mono-tabular opacity-80">{term.example}</p>}
            </div>
          ))}
        </div>

        {/* Add New Term */}
        <form onSubmit={handleAddTerm} className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2">
          <input
            type="text"
            value={newTermEn}
            onChange={(e) => setNewTermEn(e.target.value)}
            placeholder="English term"
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <input
            type="text"
            value={newTermAr}
            onChange={(e) => setNewTermAr(e.target.value)}
            placeholder={isAr ? 'المصطلح بالعربية' : 'Arabic term'}
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <input
            type="text"
            value={newTermDef}
            onChange={(e) => setNewTermDef(e.target.value)}
            placeholder={isAr ? 'التعريف المختصر' : 'Definition'}
            className="min-h-[40px] px-3 border bg-transparent text-xs"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          />
          <div className="flex gap-2">
            <select
              value={newTermSubj}
              onChange={(e) => setNewTermSubj(e.target.value)}
              className="flex-1 min-h-[40px] px-2 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              <option value="Heavy Equipment">Heavy Equipment</option>
              <option value="Diesel Technology">Diesel</option>
              <option value="Science">Science</option>
              <option value="Mathematics">Math</option>
              <option value="English">English</option>
            </select>
            <button
              type="submit"
              className="min-h-[40px] px-3 text-xs font-semibold"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
            >
              {isAr ? 'إضافة' : 'Add'}
            </button>
          </div>
        </form>
      </section>

      {/* Lecture Detail Reader Modal */}
      {activeLectureCtx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto border p-6 space-y-4"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono-tabular" style={{ color: 'var(--ds-accent)' }}>
                  #{String(activeLectureCtx.lecture.number).padStart(2, '0')} · {activeLectureCtx.lecture.durationMinutes} min · {activeLectureCtx.lecture.scheduledDate}
                </div>
                <h3 className="text-lg font-bold mt-1">{activeLectureCtx.lecture.title}</h3>
              </div>
              <button
                onClick={() => setActiveLectureCtx(null)}
                className="min-h-[40px] px-3 text-xs border"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>

            <p className="text-sm leading-relaxed" style={{ color: 'var(--ds-muted)' }}>
              {activeLectureCtx.lecture.description}
            </p>

            {activeLectureCtx.lecture.objectives.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold" style={{ color: 'var(--ds-accent)' }}>
                  {isAr ? 'الأهداف التعليمية' : 'Learning Objectives'}
                </h4>
                <ul className="space-y-1 text-xs list-disc ps-5">
                  {activeLectureCtx.lecture.objectives.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeLectureCtx.lecture.examples.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold" style={{ color: 'var(--ds-accent)' }}>
                  {isAr ? 'أمثلة توضيحية' : 'Examples'}
                </h4>
                <ul className="space-y-1 text-xs list-disc ps-5">
                  {activeLectureCtx.lecture.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>
            )}

            <div
              className="p-3.5 border space-y-1"
              style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            >
              <h4 className="text-xs font-bold">{isAr ? 'ملخص الدرس' : 'Summary'}</h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ds-muted)' }}>
                {activeLectureCtx.lecture.summary}
              </p>
            </div>

            {(activeLectureCtx.lecture.textResourceUrl || activeLectureCtx.lecture.videoResourceUrl) && (
              <div className="flex flex-wrap gap-2">
                {activeLectureCtx.lecture.textResourceUrl && (
                  <a
                    href={activeLectureCtx.lecture.textResourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[38px] px-3 py-1.5 text-xs border inline-flex items-center gap-1.5"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px', color: 'var(--ds-accent)' }}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isAr ? 'مصدر نصي' : 'Text Resource'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {activeLectureCtx.lecture.videoResourceUrl && (
                  <a
                    href={activeLectureCtx.lecture.videoResourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[38px] px-3 py-1.5 text-xs border inline-flex items-center gap-1.5"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px', color: 'var(--ds-accent)' }}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{isAr ? 'فيديو اختياري' : 'Optional Video'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold block">{isAr ? 'ملاحظاتك على المحاضرة' : 'Your Lecture Notes'}</label>
              <textarea
                rows={3}
                value={lectureNoteDraft}
                onChange={(e) => setLectureNoteDraft(e.target.value)}
                placeholder={isAr ? 'اكتب ملاحظاتك أو أسئلتك هنا...' : 'Add notes...'}
                className="w-full p-3 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                onClick={() => {
                  toggleLectureComplete(activeLectureCtx.subjectId, activeLectureCtx.lecture.id);
                  setActiveLectureCtx(null);
                }}
                className="min-h-[42px] px-4 py-2 text-xs font-semibold border"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                {activeLectureCtx.lecture.completed
                  ? isAr ? 'إعادة فتح المحاضرة' : 'Reopen Lecture'
                  : isAr ? 'تسجيل كمكتملة' : 'Mark Complete'}
              </button>
              <button
                onClick={() => {
                  updateLectureNotes(activeLectureCtx.subjectId, activeLectureCtx.lecture.id, lectureNoteDraft);
                  setActiveLectureCtx(null);
                }}
                className="min-h-[42px] px-5 py-2 text-xs font-semibold"
                style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
              >
                {isAr ? 'حفظ الملاحظات' : 'Save Notes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Subject Modal */}
      {showAddSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleCreateSubject}
            className="w-full max-w-md border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <h3 className="text-base font-bold">{isAr ? 'إضافة مادة تعليمية جديدة' : 'New Subject'}</h3>
            <input
              type="text"
              required
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
              placeholder={isAr ? 'اسم المادة (مثال: أنظمة حقن الوقود)' : 'Subject Name'}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />
            <input
              type="text"
              value={newSubEn}
              onChange={(e) => setNewSubEn(e.target.value)}
              placeholder="English Name (optional)"
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />
            <select
              value={newSubLevel}
              onChange={(e) => setNewSubLevel(e.target.value as SubjectCourse['level'])}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <input
              type="text"
              value={newSubGoal}
              onChange={(e) => setNewSubGoal(e.target.value)}
              placeholder={isAr ? 'هدف المادة' : 'Subject Goal'}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddSubject(false)}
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
                {isAr ? 'إضافة' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Lecture Modal */}
      {showAddLectureFor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleCreateLecture}
            className="w-full max-w-md border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <h3 className="text-base font-bold">{isAr ? 'إنشاء محاضرة مرقمة تلقائيًا' : 'New Lecture'}</h3>
            <input
              type="text"
              required
              value={lecTitle}
              onChange={(e) => setLecTitle(e.target.value)}
              placeholder={isAr ? 'عنوان المحاضرة' : 'Lecture Title'}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />
            <textarea
              rows={3}
              value={lecDesc}
              onChange={(e) => setLecDesc(e.target.value)}
              placeholder={isAr ? 'وصف المحاضرة وملخصها' : 'Description'}
              className="w-full p-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={10}
                max={180}
                value={lecDur}
                onChange={(e) => setLecDur(Number(e.target.value))}
                className="min-h-[40px] px-3 border bg-transparent text-sm font-mono-tabular"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <input
                type="date"
                value={lecDate}
                onChange={(e) => setLecDate(e.target.value)}
                className="min-h-[40px] px-3 border bg-transparent text-sm font-mono-tabular"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
            </div>
            <input
              type="url"
              value={lecTextUrl}
              onChange={(e) => setLecTextUrl(e.target.value)}
              placeholder={isAr ? 'رابط شرح نصي (اختياري)' : 'Text URL (optional)'}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <input
              type="url"
              value={lecVideoUrl}
              onChange={(e) => setLecVideoUrl(e.target.value)}
              placeholder={isAr ? 'رابط فيديو تعليمي (اختياري)' : 'Video URL (optional)'}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddLectureFor(null)}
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
                {isAr ? 'حفظ المحاضرة' : 'Save Lecture'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
