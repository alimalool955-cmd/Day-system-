import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  Compass,
  Cpu,
  Download,
  Dumbbell,
  Flame,
  Globe,
  Grid,
  Home,
  Languages,
  Lock,
  Palette,
  Settings,
  Shield,
  Sparkles,
  StickyNote,
  Target,
  WifiOff,
  Wrench,
  X,
} from 'lucide-react';
import { getTranslations } from '../data/i18n';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { useDaySystem } from '../store/useDaySystemStore';
import { ActiveView, PrimaryTab, SecondarySection } from '../types/system';

interface ShellLayoutProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  children: React.ReactNode;
}

export const ALL_MODULES: {
  id: ActiveView;
  labelAr: string;
  labelEn: string;
  group: 'core' | 'tracks' | 'growth' | 'system';
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', group: 'core', icon: Home },
  { id: 'education', labelAr: 'نظام التعليم', labelEn: 'Education', group: 'core', icon: BookOpen },
  { id: 'planner', labelAr: 'تنظيم اليوم والجدول', labelEn: 'Day Planner', group: 'core', icon: Calendar },
  { id: 'fitness', labelAr: 'اللياقة البدنية', labelEn: 'Fitness', group: 'core', icon: Dumbbell },
  { id: 'library', labelAr: 'القراءة والمكتبة', labelEn: 'Library', group: 'core', icon: BookOpen },

  { id: 'heavy-diesel', labelAr: 'المعدات الثقيلة والديزل', labelEn: 'Heavy Equipment & Diesel', group: 'tracks', icon: Wrench },
  { id: 'math', labelAr: 'الرياضيات', labelEn: 'Mathematics', group: 'tracks', icon: Cpu },
  { id: 'science', labelAr: 'العلوم', labelEn: 'Science', group: 'tracks', icon: Activity },
  { id: 'english', labelAr: 'اللغة الإنجليزية', labelEn: 'English', group: 'tracks', icon: Languages },
  { id: 'history', labelAr: 'التاريخ والحضارات', labelEn: 'History & Civilization', group: 'tracks', icon: Globe },

  { id: 'discover', labelAr: 'استكشاف والسبت العشوائي', labelEn: 'Discover', group: 'growth', icon: Compass },
  { id: 'development', labelAr: 'تطوير الشخصية واليوميات', labelEn: 'Development', group: 'growth', icon: Target },
  { id: 'habits', labelAr: 'العادات والحكم والتحفيز', labelEn: 'Habits & Quotes', group: 'growth', icon: Flame },
  { id: 'analytics', labelAr: 'الإحصائيات والتقارير', labelEn: 'Analytics', group: 'growth', icon: BarChart3 },
  { id: 'notes', labelAr: 'دفتر الملاحظات', labelEn: 'Notes', group: 'growth', icon: StickyNote },

  { id: 'assistant', labelAr: 'المساعد الذكي وخطة 20 أسبوعًا', labelEn: 'Planner Assistant', group: 'system', icon: Sparkles },
  { id: 'notifications', labelAr: 'مركز الإشعارات', labelEn: 'Notifications', group: 'system', icon: Bell },
  { id: 'customization', labelAr: 'التخصيص والثيمات (22)', labelEn: 'Customization', group: 'system', icon: Palette },
  { id: 'languages', labelAr: 'اللغات والترجمة (10)', labelEn: 'Languages', group: 'system', icon: Languages },
  { id: 'system', labelAr: 'النظام والخصوصية وAPK', labelEn: 'System & APK', group: 'system', icon: Shield },
];

export const ShellLayout: React.FC<ShellLayoutProps> = ({ activeView, onNavigate, children }) => {
  const { state } = useDaySystem();
  const t = getTranslations(state.settings.language);
  const isAr = state.settings.language === 'ar';
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const bottomTabs: { id: PrimaryTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: t.navDashboard, icon: Home },
    { id: 'education', label: t.navEducation, icon: BookOpen },
    { id: 'planner', label: t.navPlanner, icon: Calendar },
    { id: 'fitness', label: t.navFitness, icon: Dumbbell },
    { id: 'library', label: t.navLibrary, icon: BookOpen },
  ];

  const handleSelectView = (view: ActiveView) => {
    onNavigate(view);
    setDrawerOpen(false);
  };

  const visibleModules = ALL_MODULES.filter(
    (m) => !state.settings.hiddenSections.includes(m.id as SecondarySection)
  );

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{ backgroundColor: 'var(--ds-bg)', color: 'var(--ds-text)' }}
    >
      {/* Desktop Sidebar Navigation */}
      <aside
        className="hidden lg:flex lg:w-64 xl:w-72 lg:flex-col lg:fixed lg:inset-y-0 lg:start-0 border-e z-30"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)' }}
      >
        <div className="px-6 py-5 border-b flex items-center justify-between" style={{ borderColor: 'var(--ds-border)' }}>
          <button
            onClick={() => handleSelectView('dashboard')}
            className="text-start focus-visible:outline-none"
          >
            <span className="font-display text-lg font-bold tracking-tight block" style={{ color: 'var(--ds-accent)' }}>
              DAY SYSTEM
            </span>
            <span className="text-xs" style={{ color: 'var(--ds-muted)' }}>
              Build Your Future.
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {visibleModules.map((mod) => {
            const Icon = mod.icon;
            const active = activeView === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => handleSelectView(mod.id)}
                className="w-full min-h-[42px] px-3 py-2 flex items-center gap-3 text-sm font-medium transition-colors text-start"
                style={{
                  borderRadius: '10px',
                  backgroundColor: active ? 'var(--ds-surface-alt)' : 'transparent',
                  color: active ? 'var(--ds-accent)' : 'var(--ds-text)',
                }}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{isAr ? mod.labelAr : mod.labelEn}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t space-y-2" style={{ borderColor: 'var(--ds-border)' }}>
          {!isInstalled && isInstallable && (
            <button
              onClick={install}
              className="w-full min-h-[44px] px-4 py-2 text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--ds-accent)',
                color: 'var(--ds-accent-fg)',
                borderRadius: '12px',
              }}
            >
              <Download className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{t.installApp}</span>
            </button>
          )}
          <button
            onClick={() => handleSelectView('system')}
            className="w-full min-h-[40px] px-3 py-2 text-xs flex items-center justify-between border transition-colors"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '10px', color: 'var(--ds-muted)' }}
          >
            <span>{isAr ? 'دليل تطبيق Android APK' : 'Android APK Guide'}</span>
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 lg:ps-64 xl:ps-72 flex flex-col min-h-screen">
        {/* Compact 3-Zone Top Bar */}
        <header
          className="sticky top-0 z-30 h-14 px-4 sm:px-6 border-b backdrop-blur-md flex items-center justify-between gap-4"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--ds-bg) 88%, transparent)',
            borderColor: 'var(--ds-border)',
          }}
        >
          {/* Zone 1: Wordmark */}
          <button
            onClick={() => handleSelectView('dashboard')}
            className="font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: 'var(--ds-accent)' }}
          >
            DAY SYSTEM
          </button>

          {/* Zone 2: Concise Top Nav Links (Desktop quick jump) */}
          <nav className="hidden md:flex items-center gap-6 text-sm" style={{ color: 'var(--ds-muted)' }}>
            <button
              onClick={() => handleSelectView('heavy-diesel')}
              className="hover:underline whitespace-nowrap shrink-0 transition-colors"
              style={{ color: activeView === 'heavy-diesel' ? 'var(--ds-accent)' : undefined }}
            >
              {isAr ? 'المعدات والديزل' : 'Heavy Diesel'}
            </button>
            <button
              onClick={() => handleSelectView('discover')}
              className="hover:underline whitespace-nowrap shrink-0 transition-colors"
              style={{ color: activeView === 'discover' ? 'var(--ds-accent)' : undefined }}
            >
              {isAr ? 'استكشاف' : 'Discover'}
            </button>
            <button
              onClick={() => handleSelectView('analytics')}
              className="hover:underline whitespace-nowrap shrink-0 transition-colors"
              style={{ color: activeView === 'analytics' ? 'var(--ds-accent)' : undefined }}
            >
              {isAr ? 'الإحصائيات' : 'Analytics'}
            </button>
            <button
              onClick={() => handleSelectView('assistant')}
              className="hover:underline whitespace-nowrap shrink-0 transition-colors"
              style={{ color: activeView === 'assistant' ? 'var(--ds-accent)' : undefined }}
            >
              {isAr ? 'المساعد' : 'Assistant'}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Modules Drawer */}
          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && isInstallable && (
              <button
                onClick={install}
                className="min-h-[38px] px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--ds-accent)',
                  color: 'var(--ds-accent-fg)',
                  borderRadius: '10px',
                }}
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.installApp}</span>
              </button>
            )}
            {!isInstalled && !isInstallable && isIOS && (
              <button
                onClick={() => setShowIOSGuide(true)}
                className="min-h-[38px] px-3 py-1.5 text-xs font-medium border whitespace-nowrap shrink-0"
                style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
              >
                {t.installApp}
              </button>
            )}
            <button
              onClick={() => handleSelectView('notifications')}
              aria-label="Notifications"
              className="relative min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors"
              style={{ color: activeView === 'notifications' ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span
                  className="absolute top-1.5 end-1.5 text-[10px] font-mono-tabular font-bold leading-none px-1 rounded"
                  style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)' }}
                >
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label={t.allSections}
              className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border"
              style={{ borderColor: 'var(--ds-border)', color: 'var(--ds-text)' }}
            >
              <Grid className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Offline Indicator (non-intrusive) */}
        {!isOnline && (
          <div
            className="px-4 py-2 text-xs flex items-center justify-center gap-2 border-b"
            style={{
              backgroundColor: 'var(--ds-surface-alt)',
              borderColor: 'var(--ds-border)',
              color: 'var(--ds-accent)',
            }}
          >
            <WifiOff className="w-3.5 h-3.5" />
            <span>{isAr ? 'الوضع المحلي دون إنترنت — جميع التعديلات محفوظة على جهازك.' : 'Offline Mode — Local storage active.'}</span>
          </div>
        )}

        {/* Main Viewport */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation (5 Core Tabs) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-md pb-safe"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--ds-surface) 92%, transparent)',
          borderColor: 'var(--ds-border)',
        }}
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {bottomTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleSelectView(tab.id)}
                className="min-h-[48px] flex flex-col items-center justify-center gap-1 px-1 transition-colors"
                style={{ color: isActive ? 'var(--ds-accent)' : 'var(--ds-muted)' }}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-[11px] font-medium whitespace-nowrap truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* All 20 Modules Drawer (Mobile / Quick Access) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4">
          <div
            className="w-full sm:max-w-lg max-h-[85vh] overflow-y-auto border p-5"
            style={{
              backgroundColor: 'var(--ds-surface)',
              borderColor: 'var(--ds-border)',
              borderRadius: '20px 20px 0 0',
            }}
          >
            <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--ds-border)' }}>
              <div>
                <h2 className="text-base font-bold">{t.allSections}</h2>
                <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>
                  {isAr ? 'جميع أقسام DAY SYSTEM الـ 20 متاحة من هنا' : 'All 20 DAY SYSTEM modules'}
                </p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border"
                style={{ borderColor: 'var(--ds-border)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-4">
              {visibleModules.map((mod) => {
                const Icon = mod.icon;
                const active = activeView === mod.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => handleSelectView(mod.id)}
                    className="min-h-[52px] p-3 border text-start flex items-center gap-2.5 transition-colors"
                    style={{
                      borderRadius: '12px',
                      borderColor: active ? 'var(--ds-accent)' : 'var(--ds-border)',
                      backgroundColor: active ? 'var(--ds-surface-alt)' : 'transparent',
                      color: active ? 'var(--ds-accent)' : 'var(--ds-text)',
                    }}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-medium leading-snug">
                      {isAr ? mod.labelAr : mod.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* iOS Safari Install Guide */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div
            className="w-full max-w-sm border p-6 space-y-4"
            style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
          >
            <h3 className="text-base font-bold">{isAr ? 'تثبيت DAY SYSTEM على الجهاز' : 'Install DAY SYSTEM'}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ds-muted)' }}>
              {isAr
                ? '1. اضغط على زر المشاركة (Share) في المتصفح.\n2. اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).'
                : '1. Tap Share in Safari.\n2. Tap Add to Home Screen.'}
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="w-full min-h-[44px] font-semibold text-sm"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
            >
              {isAr ? 'حسناً' : 'Done'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const PinLockGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useDaySystem();
  const [unlocked, setUnlocked] = useState(!state.settings.pinLockEnabled);
  const [pinInput, setPinInput] = useState('');
  const [err, setErr] = useState(false);

  if (!state.settings.pinLockEnabled || unlocked) {
    return <>{children}</>;
  }

  const submitPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === state.settings.pinCode) {
      setUnlocked(true);
      setErr(false);
    } else {
      setErr(true);
      setPinInput('');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: 'var(--ds-bg)', color: 'var(--ds-text)' }}
    >
      <form
        onSubmit={submitPin}
        className="w-full max-w-xs border p-6 space-y-4 text-center"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <Lock className="w-8 h-8 mx-auto" style={{ color: 'var(--ds-accent)' }} />
        <h1 className="font-display text-xl font-bold">DAY SYSTEM</h1>
        <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>
          أدخل رمز القفل لفتح التطبيق
        </p>
        <input
          type="password"
          inputMode="numeric"
          value={pinInput}
          onChange={(e) => setPinInput(e.target.value)}
          placeholder="••••"
          className="w-full min-h-[44px] text-center font-mono-tabular text-lg tracking-widest border px-3 bg-transparent"
          style={{ borderColor: 'var(--ds-border)', borderRadius: '10px' }}
        />
        {err && <p className="text-xs text-rose-400">الرمز غير صحيح</p>}
        <button
          type="submit"
          className="w-full min-h-[44px] font-semibold text-sm"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
        >
          فتح
        </button>
      </form>
    </div>
  );
};
