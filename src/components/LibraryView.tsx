import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Plus, Search, Star, Trash2 } from 'lucide-react';
import { useDaySystem } from '../store/useDaySystemStore';
import { BookItem } from '../types/system';

export const LibraryView: React.FC = () => {
  const { state, addBook, updateBook, deleteBook } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  const [statusFilter, setStatusFilter] = useState<'all' | BookItem['status']>('all');
  const [catFilter, setCatFilter] = useState<'all' | BookItem['category']>('all');
  const [search, setSearch] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<BookItem['category']>('Translated');
  const [totalPages, setTotalPages] = useState(240);
  const [dailyGoal, setDailyGoal] = useState(15);
  const [legalUrl, setLegalUrl] = useState('https://www.hindawi.org');
  const [newQuote, setNewQuote] = useState('');
  const [newIdea, setNewIdea] = useState('');

  const filteredBooks = useMemo(() => {
    return state.books.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (catFilter !== 'all' && b.category !== catFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      }
      return true;
    });
  }, [state.books, statusFilter, catFilter, search]);

  const weeklyPick = state.books.find((b) => b.isWeeklyTranslatedPick) ?? state.books[0];

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addBook({
      title: title.trim(),
      author: author.trim() || 'مؤلف غير محدد',
      category,
      status: 'to-read',
      totalPages: Number(totalPages) || 200,
      currentPage: 0,
      dailyPageGoal: Number(dailyGoal) || 15,
      weeklyPageGoal: (Number(dailyGoal) || 15) * 7,
      notes: '',
      keyIdeas: [],
      quotes: [],
      legalSourceUrl: legalUrl.trim() || undefined,
    });
    setTitle('');
    setAuthor('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'المكتبة الرقمية ونظام القراءة' : 'Digital Library & Reading'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr
              ? 'كتاب أجنبي مترجم أسبوعيًا · الروايات العالمية · الفلسفة · العلوم والمعرفة · روابط مصادر قانونية'
              : 'Weekly Translated Book · World Novels · Philosophy · Science · Legal Sources'}
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="min-h-[42px] px-4 py-2 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إضافة كتاب جديد' : 'Add Book'}</span>
        </button>
      </div>

      {/* Weekly Translated Spotlight */}
      {weeklyPick && (
        <section
          className="border overflow-hidden"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
            <div className="relative min-h-[180px] md:col-span-1">
              <img
                src="/src/assets/images/library_reading_cover_1796674365750.jpg"
                alt="Classic Philosophy and Science Books"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 md:col-span-2 flex flex-col justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs font-semibold" style={{ color: 'var(--ds-accent)' }}>
                  {isAr ? 'كتاب الأسبوع الأجنبي المترجم' : 'Weekly Translated Spotlight'}
                </span>
                <h2 className="text-xl font-bold">{weeklyPick.title}</h2>
                <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>
                  {weeklyPick.author} · {weeklyPick.currentPage} / {weeklyPick.totalPages} {isAr ? 'صفحة' : 'pages'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() =>
                    updateBook(weeklyPick.id, {
                      currentPage: Math.min(weeklyPick.totalPages, weeklyPick.currentPage + 10),
                      status: weeklyPick.currentPage + 10 >= weeklyPick.totalPages ? 'completed' : 'reading',
                    })
                  }
                  className="min-h-[40px] px-4 text-xs font-semibold"
                  style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
                >
                  +10 {isAr ? 'صفحات اليوم' : 'pages'}
                </button>
                <button
                  onClick={() => setSelectedBook(weeklyPick)}
                  className="min-h-[40px] px-4 text-xs border"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                >
                  {isAr ? 'دفتر الكتاب والاقتباسات' : 'Book Notes & Quotes'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute top-3 start-3" style={{ color: 'var(--ds-muted)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? 'ابحث باسم الكتاب أو الكاتب...' : 'Search books or authors...'}
            className="w-full min-h-[42px] ps-9 pe-3 border bg-transparent text-sm"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'reading', 'to-read', 'completed'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className="min-h-[40px] px-3 text-xs font-medium border"
              style={{
                borderRadius: '8px',
                borderColor: statusFilter === st ? 'var(--ds-accent)' : 'var(--ds-border)',
                color: statusFilter === st ? 'var(--ds-accent)' : 'var(--ds-muted)',
              }}
            >
              {st === 'all' ? (isAr ? 'الكل' : 'All') : st === 'reading' ? (isAr ? 'أقرأه حاليًا' : 'Reading') : st === 'to-read' ? (isAr ? 'للقراءة' : 'To Read') : (isAr ? 'مكتمل' : 'Completed')}
            </button>
          ))}
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-1.5">
        {(['all', 'Novels', 'Philosophy', 'Science', 'History', 'Translated'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setCatFilter(cat)}
            className="min-h-[36px] px-3 text-xs border"
            style={{
              borderRadius: '8px',
              borderColor: catFilter === cat ? 'var(--ds-accent)' : 'var(--ds-border)',
              backgroundColor: catFilter === cat ? 'var(--ds-surface-alt)' : 'transparent',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredBooks.map((book) => {
          const pct = Math.round((book.currentPage / Math.max(1, book.totalPages)) * 100);
          return (
            <div
              key={book.id}
              className="border p-4 space-y-3"
              style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>
                    {book.category} · {book.author}
                  </div>
                  <h3 className="text-base font-bold mt-0.5">{book.title}</h3>
                </div>
                <button
                  onClick={() => deleteBook(book.id)}
                  className="p-1.5 text-rose-400"
                  aria-label="Delete book"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono-tabular">
                  <span>{book.currentPage} / {book.totalPages}</span>
                  <span style={{ color: 'var(--ds-accent)' }}>{pct}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--ds-surface-alt)' }}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: 'var(--ds-accent)' }} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      updateBook(book.id, {
                        currentPage: Math.min(book.totalPages, book.currentPage + 5),
                        status: book.currentPage + 5 >= book.totalPages ? 'completed' : 'reading',
                      })
                    }
                    className="min-h-[36px] px-2.5 text-xs border font-mono-tabular"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  >
                    +5
                  </button>
                  <button
                    onClick={() =>
                      updateBook(book.id, {
                        currentPage: Math.min(book.totalPages, book.currentPage + 15),
                        status: book.currentPage + 15 >= book.totalPages ? 'completed' : 'reading',
                      })
                    }
                    className="min-h-[36px] px-2.5 text-xs border font-mono-tabular"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  >
                    +15
                  </button>
                </div>

                <button
                  onClick={() => setSelectedBook(book)}
                  className="min-h-[36px] px-3 text-xs font-semibold"
                  style={{ backgroundColor: 'var(--ds-surface-alt)', color: 'var(--ds-accent)', borderRadius: '8px' }}
                >
                  {isAr ? 'ملاحظات ومراجعة' : 'Notes & Review'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legal Book Sources */}
      <section
        className="border p-5 space-y-2.5"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <h2 className="text-sm font-bold flex items-center gap-2">
          <BookOpen className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
          <span>{isAr ? 'مصادر الكتب القانونية والمجانية الموثوقة' : 'Legal & Open Book Sources'}</span>
        </h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { name: 'مؤسسة هنداوي (كتب عربية ومترجمة مجانية)', url: 'https://www.hindawi.org' },
            { name: 'Project Gutenberg', url: 'https://www.gutenberg.org' },
            { name: 'Standard Ebooks', url: 'https://standardebooks.org' },
            { name: 'Open Library', url: 'https://openlibrary.org' },
          ].map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="min-h-[38px] px-3 py-1.5 border inline-flex items-center gap-1.5"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px', color: 'var(--ds-accent)' }}
            >
              <span>{src.name}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </section>

      {/* Book Notebook & Review Modal */}
      {selectedBook && (() => {
        const live = state.books.find((b) => b.id === selectedBook.id) ?? selectedBook;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
            <div
              className="w-full max-w-lg max-h-[88vh] overflow-y-auto border p-5 space-y-4"
              style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold">{live.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>{live.author}</p>
                </div>
                <button
                  onClick={() => setSelectedBook(null)}
                  className="min-h-[38px] px-3 text-xs border"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'الصفحة الحالية' : 'Current Page'}</label>
                  <input
                    type="number"
                    min={0}
                    max={live.totalPages}
                    value={live.currentPage}
                    onChange={(e) => updateBook(live.id, { currentPage: Number(e.target.value) })}
                    className="w-full min-h-[40px] px-3 border bg-transparent text-sm font-mono-tabular"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  />
                </div>
                <div>
                  <label className="text-[11px] block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'الحالة' : 'Status'}</label>
                  <select
                    value={live.status}
                    onChange={(e) => updateBook(live.id, { status: e.target.value as BookItem['status'] })}
                    className="w-full min-h-[40px] px-2 border bg-transparent text-xs"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  >
                    <option value="to-read">{isAr ? 'للقراءة' : 'To Read'}</option>
                    <option value="reading">{isAr ? 'أقرأه حاليًا' : 'Reading'}</option>
                    <option value="completed">{isAr ? 'مكتمل' : 'Completed'}</option>
                  </select>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'التقييم:' : 'Rating:'}</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} onClick={() => updateBook(live.id, { rating: star })} className="p-1">
                    <Star
                      className="w-4 h-4"
                      style={{ color: (live.rating ?? 0) >= star ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
                      fill={(live.rating ?? 0) >= star ? 'currentColor' : 'none'}
                    />
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs font-bold block mb-1">{isAr ? 'دفتر ملاحظات ومراجعة الكتاب' : 'Notes & Review'}</label>
                <textarea
                  rows={3}
                  value={live.notes}
                  onChange={(e) => updateBook(live.id, { notes: e.target.value })}
                  className="w-full p-3 border bg-transparent text-xs"
                  style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                />
              </div>

              {/* Save Key Idea */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold">{isAr ? 'الأفكار المهمة' : 'Key Ideas'}</div>
                <ul className="text-xs list-disc ps-5 space-y-1" style={{ color: 'var(--ds-muted)' }}>
                  {live.keyIdeas.map((ki, idx) => <li key={idx}>{ki}</li>)}
                </ul>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newIdea}
                    onChange={(e) => setNewIdea(e.target.value)}
                    placeholder={isAr ? 'أضف فكرة مهمة...' : 'Add idea...'}
                    className="flex-1 min-h-[38px] px-3 border bg-transparent text-xs"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  />
                  <button
                    onClick={() => {
                      if (!newIdea.trim()) return;
                      updateBook(live.id, { keyIdeas: [...live.keyIdeas, newIdea.trim()] });
                      setNewIdea('');
                    }}
                    className="min-h-[38px] px-3 text-xs font-semibold"
                    style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
                  >
                    {isAr ? 'حفظ' : 'Add'}
                  </button>
                </div>
              </div>

              {/* Save Short Quote */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold">{isAr ? 'الاقتباسات المحفوظة' : 'Saved Quotes'}</div>
                {live.quotes.map((qt, idx) => (
                  <p key={idx} className="text-xs p-2 border" style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}>
                    “{qt}”
                  </p>
                ))}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newQuote}
                    onChange={(e) => setNewQuote(e.target.value)}
                    placeholder={isAr ? 'أضف اقتباسًا قصيرًا...' : 'Add quote...'}
                    className="flex-1 min-h-[38px] px-3 border bg-transparent text-xs"
                    style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
                  />
                  <button
                    onClick={() => {
                      if (!newQuote.trim()) return;
                      updateBook(live.id, { quotes: [...live.quotes, newQuote.trim()] });
                      setNewQuote('');
                    }}
                    className="min-h-[38px] px-3 text-xs font-semibold"
                    style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
                  >
                    {isAr ? 'حفظ' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Add Book Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleAddBook}
            className="w-full max-w-md border p-5 space-y-3"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <h3 className="text-base font-bold">{isAr ? 'إضافة كتاب للمكتبة' : 'Add New Book'}</h3>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isAr ? 'اسم الكتاب' : 'Book title'}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder={isAr ? 'اسم الكاتب' : 'Author'}
              className="w-full min-h-[42px] px-3 border bg-transparent text-sm"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BookItem['category'])}
                className="min-h-[40px] px-2 border bg-transparent text-xs"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <option value="Translated">Translated</option>
                <option value="Novels">Novels</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
              </select>
              <input
                type="number"
                value={totalPages}
                onChange={(e) => setTotalPages(Number(e.target.value))}
                placeholder="Pages"
                className="min-h-[40px] px-2 border bg-transparent text-xs font-mono-tabular"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
              <input
                type="number"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                placeholder="Daily"
                className="min-h-[40px] px-2 border bg-transparent text-xs font-mono-tabular"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              />
            </div>
            <input
              type="url"
              value={legalUrl}
              onChange={(e) => setLegalUrl(e.target.value)}
              placeholder="Legal Source URL"
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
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
                {isAr ? 'إضافة' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
