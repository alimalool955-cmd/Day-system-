import { BookItem, DiscoverTopic, ExerciseItem, HabitItem, PersonalGoal, QuoteItem } from '../types/system';

export const INITIAL_BOOKS: BookItem[] = [
  {
    id: 'bk-1',
    title: 'تأملات (Meditations) — مترجم',
    author: 'ماركوس أوريليوس',
    category: 'Philosophy',
    status: 'reading',
    totalPages: 254,
    currentPage: 118,
    startDate: new Date(Date.now() - 5 * 86400000).toISOString().slice(0, 10),
    dailyPageGoal: 15,
    weeklyPageGoal: 100,
    rating: 5,
    notes: 'التركيز على ما يقع تحت سيطرتك فقط، وبناء الهدوء الذهني في المواقف الصعبة.',
    keyIdeas: ['التحكم بالانفعالات', 'الانضباط اليومي', 'المثابرة الهادئة'],
    quotes: ['العائق أمام الفعل يدفع الفعل للأمام؛ ما يقف في الطريق يصبح هو الطريق.'],
    legalSourceUrl: 'https://www.hindawi.org',
    isWeeklyTranslatedPick: true,
  },
  {
    id: 'bk-2',
    title: 'الكون (Cosmos) — مترجم',
    author: 'كارل ساغان',
    category: 'Science',
    status: 'to-read',
    totalPages: 380,
    currentPage: 0,
    dailyPageGoal: 15,
    weeklyPageGoal: 105,
    notes: '',
    keyIdeas: ['تاريخ الفلك', 'المنهج العلمي'],
    quotes: [],
    legalSourceUrl: 'https://www.hindawi.org',
  },
  {
    id: 'bk-3',
    title: 'العادات الذرية — مترجم',
    author: 'جيمس كلير',
    category: 'Translated',
    status: 'completed',
    totalPages: 320,
    currentPage: 320,
    startDate: '2026-10-01',
    endDate: '2026-10-25',
    dailyPageGoal: 15,
    weeklyPageGoal: 100,
    rating: 5,
    review: 'نظام عملي ممتاز لتحويل الأهداف الكبيرة إلى عادات يومية بنسبة تحسن 1%.',
    notes: 'الأنظمة أهم من الأهداف المنفردة.',
    keyIdeas: ['قانون 1% يوميًا', 'تكديس العادات', 'تصميم البيئة'],
    quotes: ['أنت لا ترتقي إلى مستوى أهدافك، بل تهبط إلى مستوى أنظمتك.'],
    legalSourceUrl: 'https://www.gutenberg.org',
  },
  {
    id: 'bk-4',
    title: 'الجريمة والعقاب — مترجم',
    author: 'فيودور دوستويفسكي',
    category: 'Novels',
    status: 'to-read',
    totalPages: 560,
    currentPage: 0,
    dailyPageGoal: 20,
    weeklyPageGoal: 140,
    notes: '',
    keyIdeas: ['علم النفس الأخلاقي', 'الأدب الروسي الكلاسيكي'],
    quotes: [],
    legalSourceUrl: 'https://www.hindawi.org',
  },
];

export const DISCOVER_CATEGORIES = [
  'الدحيح',
  'اكتشاف',
  'النظريات',
  'العلوم الغريبة',
  'الظواهر الطبيعية',
  'علم النفس والتعلم',
  'الذاكرة',
  'الدماغ',
  'الفضاء والفلك',
  'التكنولوجيا',
  'الاختراعات',
  'الفلسفة',
  'الحضارات',
  'الجغرافيا',
  'الاقتصاد',
  'الثقافة العامة',
  'الشخصيات المؤثرة',
];

export const INITIAL_DISCOVER_TOPICS: DiscoverTopic[] = [
  { id: 'dis-1', category: 'الدحيح', title: 'لماذا لا تتجمد مياه البحيرات العميقة من القاع إلى السطح؟', summary: 'ظاهرة شذوذ الماء عند 4 درجات مئوية تحمي الحياة المائية في الشتاء القارس.', source: 'موسوعة الفيزياء الطبيعية', studied: true, saved: true, notes: 'كثافة الجليد أقل من كثافة الماء السائل.', studiedDate: new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10) },
  { id: 'dis-2', category: 'علم النفس والتعلم', title: 'منحنى النسيان لإيبينغهاوس والتكرار المتباعد', summary: 'كيف يضاعف الاسترجاع النشط بعد 24 ساعة و7 أيام تثبيت المعلومات في الذاكرة طويلة المدى.', source: 'أبحاث علم النفس المعرفي', studied: false, saved: true, notes: '' },
  { id: 'dis-3', category: 'الاختراعات', title: 'قصة رودولف ديزل ومحرك الكفاءة الحرارية العالية', summary: 'كيف تغلب المهندس الألماني على انفجارات الضغط المبكرة ليصنع المحرك الأكثر اعتمادية للصناعة.', source: 'تاريخ الهندسة الميكانيكية', studied: false, saved: false, notes: '' },
  { id: 'dis-4', category: 'الفضاء والفلك', title: 'الموجات الثقالية وكيف تلتقطها مراصد الليزر', summary: 'تموجات الزمكان التي تنبأ بها أينشتاين وتم رصدها بدقة تفوق عرض البروتون.', source: 'LIGO Science', studied: false, saved: false, notes: '' },
  { id: 'dis-5', category: 'الدماغ', title: 'المرونة العصبية (Neuroplasticity) وتعلم المهارات المعقدة', summary: 'إعادة تشكيل الروابط العصبية عند ممارسة مهارة جديدة بتركيز وهدوء يوميًا.', source: 'Neuroscience Review', studied: false, saved: false, notes: '' },
  { id: 'dis-6', category: 'النظريات', title: 'نظرية الألعاب واتخاذ القرار الاستراتيجي', summary: 'توازن ناش وكيف تتخذ قرارًا عقلانيًا عندما تعتمد النتيجة على قرارات الآخرين.', source: 'اقتصاديات القرار', studied: false, saved: false, notes: '' },
  { id: 'dis-7', category: 'الظواهر الطبيعية', title: 'التيارات المحيطية العميقة وتأثيرها على مناخ الأرض', summary: 'الحزام الناقل الحراري الذي ينقل الحرارة من خط الاستواء إلى القطبين.', source: 'علوم الأرض', studied: false, saved: false, notes: '' },
  { id: 'dis-8', category: 'الحضارات', title: 'آلية أنتيكيثيرا: أقدم حاسوب ميكانيكي إغريقي', summary: 'مجموعة تروس برونزية دقيقة لحساب الخسوف والكسوف وحركة الكواكب.', source: 'متحف أثينا', studied: false, saved: false, notes: '' },
];

export const INITIAL_EXERCISES: ExerciseItem[] = [
  { id: 'ex-1', name: 'Dynamic Joint Warm-up', nameAr: 'إحماء المفاصل والرقبة والكتفين', category: 'warmup', durationMinutes: 6, setsReps: '6 دقائق مستمرة', safetyNote: 'حركات بطيئة دون شد مفاجئ — توقف فورًا عند أي ألم حاد.', completedToday: true },
  { id: 'ex-2', name: 'Hip & Thoracic Mobility', nameAr: 'تمارين الحركة للورك والعمود الفقري', category: 'mobility', durationMinutes: 8, setsReps: '3 مجموعات × 10 تكرارات', safetyNote: 'حافظ على تنفس منتظم وعمود فقري مستقر.', completedToday: false },
  { id: 'ex-3', name: 'Single-Leg Balance Hold', nameAr: 'التوازن والثبات على قدم واحدة', category: 'balance', durationMinutes: 5, setsReps: '3 × 30 ثانية لكل قدم', safetyNote: 'قف بجانب جدار للدعم عند الحاجة.', completedToday: false },
  { id: 'ex-4', name: 'Hamstring & Shoulder Flexibility', nameAr: 'إطالة العضلات والمرونة الأساسية', category: 'flexibility', durationMinutes: 7, setsReps: '30 ثانية لكل وضعية', safetyNote: 'إطالة مريحة دون ارتداد.', completedToday: false },
  { id: 'ex-5', name: 'Footwork & Hand-Eye Coordination', nameAr: 'التنسيق الحركي وحركة القدمين', category: 'coordination', durationMinutes: 8, setsReps: '4 جولات × دقيقتين', safetyNote: 'ركّز على الدقة قبل السرعة.', completedToday: false },
  { id: 'ex-6', name: 'Non-Contact Shadow Boxing', nameAr: 'Shadow Boxing غير احتكاكي (لياقة وتنفس)', category: 'shadowboxing', durationMinutes: 12, setsReps: '4 جولات × 3 دقائق (راحة دقيقة)', safetyNote: 'تدريب فردي غير احتكاكي تمامًا في الهواء مع إشراف وتقنية سليمة.', completedToday: false },
  { id: 'ex-7', name: 'Progressive Bodyweight Strength', nameAr: 'تمارين القوة الأساسية (ضغط، سكوات، بلانك)', category: 'strength', durationMinutes: 12, setsReps: '3 مجموعات حسب القدرة', safetyNote: 'لا تجبر جسمك على التدريب عند الإرهاق أو الألم.', completedToday: false },
  { id: 'ex-8', name: 'Progressive Cardio Endurance', nameAr: 'التحمل التدريجي في المكان', category: 'endurance', durationMinutes: 10, setsReps: '10 دقائق بوتيرة متوسطة', safetyNote: 'اشرب الماء وتنفس بانتظام.', completedToday: false },
  { id: 'ex-9', name: 'Deep Breathing Cool-down', nameAr: 'تهدئة وإطالة ختامية', category: 'cooldown', durationMinutes: 5, setsReps: '5 دقائق تنفس هادئ', safetyNote: 'اخفض نبض القلب تدريجيًا قبل إنهاء الجلسة.', completedToday: false },
];

export const INITIAL_HABITS: HabitItem[] = [
  { id: 'hab-1', title: 'تحديد أولويات اليوم صباحًا', time: '07:30', frequency: 'daily', streak: 9, completedDates: [new Date().toISOString().slice(0, 10)] },
  { id: 'hab-2', title: 'قراءة 15 صفحة من كتاب الأسبوع', time: '20:30', frequency: 'daily', streak: 6, completedDates: [] },
  { id: 'hab-3', title: 'مراجعة 10 مصطلحات إنجليزية وميكانيكية', time: '17:30', frequency: 'daily', streak: 12, completedDates: [new Date().toISOString().slice(0, 10)] },
  { id: 'hab-4', title: 'الهدوء وضبط التنفس 5 دقائق', time: '21:30', frequency: 'daily', streak: 4, completedDates: [] },
];

export const INITIAL_GOALS: PersonalGoal[] = [
  {
    id: 'goal-1',
    title: 'إتمام المسار التأسيسي في المعدات الثقيلة والديزل (20 أسبوعًا)',
    horizon: 'long',
    category: 'التعليم المهني',
    deadline: '2027-04-30',
    steps: [
      { id: 'gs-1', title: 'إتقان تصنيف المعدات الثقيلة ومكوناتها', done: true },
      { id: 'gs-2', title: 'دراسة النظام الهيدروليكي ونقل الحركة', done: false },
      { id: 'gs-3', title: 'إتمام دورة الديزل رباعية الأشواط ونظام الوقود', done: false },
    ],
  },
  {
    id: 'goal-2',
    title: 'قراءة كتاب أجنبي مترجم أسبوعيًا وتلخيصه',
    horizon: 'short',
    category: 'القراءة والمعرفة',
    deadline: '2026-12-31',
    steps: [
      { id: 'gs-4', title: 'إنهاء كتاب تأملات — ماركوس أوريليوس', done: false },
      { id: 'gs-5', title: 'استخراج 5 أفكار رئيسية لكل كتاب', done: true },
    ],
  },
];

// 140 Categorized Motivational Messages
const MOTIVATIONAL_STEMS = [
  'خطوة هادئة ومنضبطة اليوم تبني مهارة تخدمك سنوات قادمة.',
  'الانضباط لا يعني القسوة على النفس، بل يعني احترام وعدك لنفسك.',
  'كل ساعة تدرسها في الأساسيات تجعل القمة أسهل وأكثر ثباتًا.',
  'الاستمرارية الهادئة تهزم الحماس المتقطع في كل سباق طويل.',
  'الراحة المخطط لها يوم الجمعة هي وقود الإنجاز لبقية الأسبوع.',
  'أنت لا تبني جدولًا ليوم واحد، أنت تبني نظام حياة متماسكًا.',
  'التركيز في محاضرة واحدة كاملة أفضل من تشتيت الانتباه في عشر.',
  'المعرفة التقنية مع الإنجليزية والرياضيات تصنع مهندسًا متكاملًا.',
  'إذا تعبت فاسترح بوعي، ولا تنسحب من المسار.',
  'كل مصطلح جديد تحفظه اليوم يفتح لك بابًا في مصادر العالم غدًا.',
  'الجسم القوي المتوازن يحمل ذهنًا صافيًا وقدرة أعلى على التحصيل.',
  'راجع أخطاءك بهدوء الباحث لا بقسوة الناقد.',
  'النظام الواضح يزيل الحيرة ويوفر طاقتك للتنفيذ الحقيقي.',
  'بناء المستقبل يبدأ من احترام الساعات القليلة المتاحة اليوم.',
];

const MOTIVATIONAL_ENDINGS = [
  'استمر بثبات.',
  'ركز على الجودة.',
  'خطوة تلو خطوة.',
  'اصنع تقدمًا حقيقيًا.',
  'تقدمك الصامت يصنع الفارق.',
  'وقتك أمانة فاستثمره.',
  'التوازن سر البقاء.',
  'تعلم بفضول وشغف.',
  'لا تستعجل النضج.',
  'أنجز مهمة واحدة بإتقان.',
];

export const MOTIVATIONAL_MESSAGES_140: { id: string; text: string; topic: QuoteItem['topic'] }[] = Array.from(
  { length: 140 },
  (_, idx) => {
    const stem = MOTIVATIONAL_STEMS[idx % MOTIVATIONAL_STEMS.length];
    const ending = MOTIVATIONAL_ENDINGS[Math.floor(idx / MOTIVATIONAL_STEMS.length) % MOTIVATIONAL_ENDINGS.length];
    const topics: QuoteItem['topic'][] = ['patience', 'consistency', 'learning', 'rest', 'discipline'];
    return {
      id: `mot-${idx + 1}`,
      text: `${stem} ${ending}`,
      topic: topics[idx % topics.length],
    };
  }
);

// 500 Wisdom Quotes Library (Core classics + structured thematic expansion = 500 unique entries)
const CORE_QUOTES: Omit<QuoteItem, 'id'>[] = [
  { text: 'العائق أمام الفعل يدفع الفعل للأمام؛ ما يقف في الطريق يصبح هو الطريق.', author: 'ماركوس أوريليوس', topic: 'patience' },
  { text: 'نحن نتشكل بما نكرره باستمرار؛ فالتميز إذن ليس فعلًا بل عادة.', author: 'أرسطو', topic: 'consistency' },
  { text: 'العلم في الصغر كالنقش على الحجر، والصبر عليه يثمر حكمةً.', author: 'حكمة عربية', topic: 'learning' },
  { text: 'أعطِ نفسك حقها من الراحة حتى لا يسرق الإرهاق صفاء تفكيرك.', author: 'حكمة في التوازن', topic: 'rest' },
  { text: 'الانضباط هو الجسر الذي يربط بين الأهداف وإنجازها على أرض الواقع.', author: 'جيم رون', topic: 'discipline' },
  { text: 'قليلٌ دائم خيرٌ من كثيرٍ منقطع.', author: 'مبدأ الاستمرارية', topic: 'consistency' },
  { text: 'من لم يذق ذل التعلم ساعةً، تجرع كأس الجهل طول حياته.', author: 'الإمام الشافعي', topic: 'learning' },
  { text: 'الهدوء عند الضغط هو العلامة الأولى للنضج العقلي والمهني.', author: 'حكمة عملية', topic: 'patience' },
  { text: 'لا تقس يومك فقط بما أنجزته، بل بالبذور التي غرستها للمستقبل.', author: 'روبرت لويس ستيفنسون', topic: 'patience' },
  { text: 'الفهم العميق للمبادئ يغنيك عن حفظ آلاف التفاصيل العشوائية.', author: 'رالف والدو إيمرسون', topic: 'learning' },
];

const QUOTE_PREFIXES: Record<QuoteItem['topic'], string[]> = {
  patience: ['الصبر في البدايات', 'الثبات على المبدأ', 'الهدوء أمام التعقيد', 'طول النفس في العمل', 'السكينة مع الاجتهاد'],
  consistency: ['الخطوة اليومية الثابتة', 'الالتزام الهادئ', 'التراكم المنظم', 'المواظبة بلا انقطاع', 'العادة الصغيرة المتكررة'],
  learning: ['طلب الفهم الحقيقي', 'طرح الأسئلة الذكية', 'الجمع بين النظرية والتطبيق', 'القراءة الواعية', 'ربط المعارف ببعضها'],
  rest: ['الراحة الواعية', 'إعادة شحن الذهن', 'التوقف المنظم للتأمل', 'توازن الجهد والاسترخاء', 'حفظ الصحة قبل السباق'],
  discipline: ['احترام الوقت', 'البدء بالمهمة الأصعب', 'تنظيم الأولويات', 'الوفاء بالخطة', 'ترتيب الفكر والجدول'],
};

const QUOTE_SUFFIXES: string[] = [
  'يبني حصنًا من المهارة لا تهزه الظروف.',
  'يحول الجهد العادي إلى خبرة استثنائية مع الوقت.',
  'يمنح العقل وضوحًا ورؤية تتجاوز ضجيج اللحظة.',
  'يصنع الفارق بين من يتمنى النجاح ومن يبنيه فعليًا.',
  'يرتقي بصاحبه درجةً بعد درجة نحو الإتقان.',
  'يجعل الصعب مألوفًا والمستحيل قابلًا للتحليل.',
  'يحفظ طاقتك للوصول إلى خط النهاية بكفاءة.',
  'يفتح آفاقًا جديدة في الفهم والعمل.',
  'يرسخ الثقة بالنفس عبر الإنجاز الحقيقي.',
  'يثمر نتائج مضاعفة في الأسابيع والأشهر القادمة.',
  'يزرع طمأنينة الإنجاز في نهاية كل أسبوع.',
  'يرفع جودة قراراتك في الدراسة والحياة.',
  'يحمي مسارك من التشتت والانطفاء السريع.',
  'يعيد تشكيل قدراتك الذهنية والبدنية بهدوء.',
  'يجعل خطتك العشرينية واقعًا ملموسًا.',
  'يؤكد أن النظام المتقن أقوى من الاندفاع المؤقت.',
  'يدربك على قيادة يومك بدل الانجراف وراء الطوارئ.',
  'يبقيك على المسار الصحيح حتى في الأيام المزدحمة.',
  'يكشف لك جمال التدرج في بناء المعرفة.',
  'يجعل المستقبل نتيجة طبيعية لانضباط اليوم.',
];

export const QUOTES_500: QuoteItem[] = Array.from({ length: 500 }, (_, i) => {
  if (i < CORE_QUOTES.length) {
    return { id: `qt-${i + 1}`, ...CORE_QUOTES[i] };
  }
  const topics: QuoteItem['topic'][] = ['patience', 'consistency', 'learning', 'rest', 'discipline'];
  const topic = topics[i % topics.length];
  const prefixes = QUOTE_PREFIXES[topic];
  const pIdx = Math.floor(i / topics.length) % prefixes.length;
  const sIdx = Math.floor(i / (topics.length * prefixes.length)) % QUOTE_SUFFIXES.length;
  return {
    id: `qt-${i + 1}`,
    text: `${prefixes[pIdx]} ${QUOTE_SUFFIXES[sIdx]}`,
    author: 'مكتبة حكمة DAY SYSTEM',
    topic,
  };
});
