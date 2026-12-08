import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  Download,
  Github,
  Globe,
  HelpCircle,
  Lock,
  Palette,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { LANGUAGES } from '../data/i18n';
import { THEME_PRESETS } from '../data/themes';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { getTodayStr, useDaySystem } from '../store/useDaySystemStore';
import { LanguageCode } from '../types/system';

/* ==========================================================================
   SECTION 15: CUSTOMIZATION (22+ THEMES & LIVE PREVIEW)
   ========================================================================== */
export const CustomizationView: React.FC = () => {
  const { state, updateSettings, resetAllDefaults } = useDaySystem();
  const isAr = state.settings.language === 'ar';
  const [previewThemeId, setPreviewThemeId] = useState(state.settings.themeId);

  const previewTheme = THEME_PRESETS.find((t) => t.id === previewThemeId) ?? THEME_PRESETS[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{isAr ? 'التخصيص والثيمات (22 ثيمًا)' : 'Customization & 22 Themes'}</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
          {isAr
            ? 'أسود وذهبي · أسود وأزرق مائي · معاينة الثيم قبل تطبيقه · تخصيص الألوان والخط وشكل البطاقات'
            : 'Black & Gold · Black & Aqua · Live Theme Preview · Fonts & Card Geometry'}
        </p>
      </div>

      {/* Live Theme Preview Panel */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold flex items-center gap-2">
              <Palette className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
              <span>{isAr ? 'معاينة الثيم قبل تطبيقه' : 'Theme Preview'}</span>
            </h2>
            <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>{previewTheme.name}</p>
          </div>
          <button
            onClick={() => updateSettings({ themeId: previewTheme.id, customColors: undefined })}
            className="min-h-[40px] px-4 text-xs font-semibold"
            style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
          >
            {isAr ? 'تطبيق هذا الثيم' : 'Apply Theme'}
          </button>
        </div>

        <div
          className="p-4 border space-y-2"
          style={{
            backgroundColor: previewTheme.bg,
            borderColor: previewTheme.border,
            color: previewTheme.text,
            borderRadius: '12px',
          }}
        >
          <div className="text-xs" style={{ color: previewTheme.muted }}>DAY SYSTEM · Build Your Future</div>
          <div className="text-base font-bold">معاينة البطاقة والزر والنصوص</div>
          <div className="inline-block px-3 py-1.5 text-xs font-semibold rounded-md" style={{ backgroundColor: previewTheme.accent, color: previewTheme.accentFg }}>
            زر تفاعلي
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {THEME_PRESETS.map((th) => {
            const active = state.settings.themeId === th.id;
            const selected = previewThemeId === th.id;
            return (
              <button
                key={th.id}
                onClick={() => setPreviewThemeId(th.id)}
                className="p-3 border text-start space-y-2 transition-colors"
                style={{
                  borderRadius: '10px',
                  borderColor: selected ? 'var(--ds-accent)' : 'var(--ds-border)',
                  backgroundColor: 'var(--ds-surface-alt)',
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: th.bg, borderColor: 'rgba(255,255,255,0.2)' }} />
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: th.accent }} />
                  </div>
                  {active && <Check className="w-3.5 h-3.5" style={{ color: 'var(--ds-accent)' }} />}
                </div>
                <div className="text-[11px] font-medium truncate">{th.name}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Profile, Typography, Card Style, Custom Colors */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <h2 className="text-base font-bold">{isAr ? 'تخصيص الملف الشخصي والخطوط والألوان' : 'Profile, Fonts & Colors'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'اسم المستخدم' : 'User Name'}</label>
            <input
              type="text"
              value={state.settings.userName}
              onChange={(e) => updateSettings({ userName: e.target.value })}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'رسالة الترحيب اليومية' : 'Welcome Message'}</label>
            <input
              type="text"
              value={state.settings.welcomeMessage}
              onChange={(e) => updateSettings({ welcomeMessage: e.target.value })}
              className="w-full min-h-[40px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'حجم الخط' : 'Font Scale'}</label>
            <select
              value={state.settings.fontScale}
              onChange={(e) => updateSettings({ fontScale: Number(e.target.value) })}
              className="w-full min-h-[40px] px-2 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              <option value={0.9}>صغير (90%)</option>
              <option value={1}>متوازن (100%)</option>
              <option value={1.1}>كبير (110%)</option>
            </select>
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'نوع الخط' : 'Font Family'}</label>
            <select
              value={state.settings.fontFamily}
              onChange={(e) => updateSettings({ fontFamily: e.target.value as 'cairo' | 'outfit' | 'mono' })}
              className="w-full min-h-[40px] px-2 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              <option value="cairo">Cairo</option>
              <option value="outfit">Outfit</option>
              <option value="mono">JetBrains Mono</option>
            </select>
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'شكل البطاقات' : 'Card Shape'}</label>
            <select
              value={state.settings.cardStyle}
              onChange={(e) => updateSettings({ cardStyle: e.target.value as 'sharp' | 'rounded' | 'soft' })}
              className="w-full min-h-[40px] px-2 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              <option value="sharp">حواف حادة</option>
              <option value="rounded">دائري متوازن</option>
              <option value="soft">ناعم واسع</option>
            </select>
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--ds-muted)' }}>{isAr ? 'شكل الساعة' : 'Clock Style'}</label>
            <select
              value={state.settings.clockStyle}
              onChange={(e) => updateSettings({ clockStyle: e.target.value as '24h' | '12h' })}
              className="w-full min-h-[40px] px-2 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              <option value="24h">24 ساعة</option>
              <option value="12h">12 ساعة</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: 'var(--ds-border)' }}>
          <div className="flex items-center gap-3 text-xs">
            <label className="flex items-center gap-1.5">
              <span>{isAr ? 'لون التمييز:' : 'Accent:'}</span>
              <input
                type="color"
                value={state.settings.customColors?.accent ?? previewTheme.accent}
                onChange={(e) =>
                  updateSettings({ customColors: { ...(state.settings.customColors ?? {}), accent: e.target.value } })
                }
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span>{isAr ? 'الخلفية:' : 'Bg:'}</span>
              <input
                type="color"
                value={state.settings.customColors?.bg ?? previewTheme.bg}
                onChange={(e) =>
                  updateSettings({ customColors: { ...(state.settings.customColors ?? {}), bg: e.target.value } })
                }
              />
            </label>
          </div>

          <button
            onClick={() => {
              if (window.confirm(isAr ? 'هل تريد استعادة الإعدادات الافتراضية؟' : 'Reset defaults?')) {
                resetAllDefaults();
              }
            }}
            className="min-h-[38px] px-3 text-xs border flex items-center gap-1.5"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isAr ? 'إعادة الإعدادات الافتراضية' : 'Reset Defaults'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};

/* ==========================================================================
   SECTION 16: LANGUAGES (10 LANGUAGES + RTL/LTR + MULTILINGUAL TERMS)
   ========================================================================== */
export const LanguagesView: React.FC = () => {
  const { state, updateSettings } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{isAr ? 'اللغات والدعم متعدد اللغات (10 لغات)' : '10 Languages & RTL/LTR'}</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
          {isAr
            ? 'العربية (RTL) · الإنجليزية · الفرنسية · الروسية · الإسبانية · الألمانية · الإيطالية · البرتغالية · التركية · الصينية'
            : 'Arabic (RTL) · English · French · Russian · Spanish · German · Italian · Portuguese · Turkish · Chinese'}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {LANGUAGES.map((lang) => {
          const active = state.settings.language === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => updateSettings({ language: lang.code as LanguageCode })}
              className="p-4 border text-start space-y-1 transition-colors"
              style={{
                borderRadius: '12px',
                borderColor: active ? 'var(--ds-accent)' : 'var(--ds-border)',
                backgroundColor: active ? 'var(--ds-surface-alt)' : 'var(--ds-surface)',
              }}
            >
              <div className="flex items-center justify-between">
                <Globe className="w-4 h-4" style={{ color: active ? 'var(--ds-accent)' : 'var(--ds-muted)' }} />
                <span className="text-[10px] font-mono-tabular uppercase" style={{ color: 'var(--ds-muted)' }}>
                  {lang.dir}
                </span>
              </div>
              <div className="text-sm font-bold">{lang.nativeName}</div>
              <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>{lang.name}</div>
            </button>
          );
        })}
      </div>

      <section
        className="border p-5 space-y-3"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <h2 className="text-base font-bold">{isAr ? 'قاموس المصطلحات التعليمي السريع' : 'Multilingual Technical Terms'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {state.glossary.slice(0, 6).map((g) => (
            <div
              key={g.id}
              className="p-3 border flex items-center justify-between text-xs"
              style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '10px' }}
            >
              <span className="font-bold">{g.termEn}</span>
              <span style={{ color: 'var(--ds-accent)' }}>{g.termAr}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ==========================================================================
   SECTION 17: NOTIFICATIONS CENTER
   ========================================================================== */
export const NotificationsView: React.FC = () => {
  const { state, updateSettings, markNotificationRead, clearNotifications } = useDaySystem();
  const isAr = state.settings.language === 'ar';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{isAr ? 'مركز الإشعارات والتنبيهات' : 'Notifications Center'}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
            {isAr ? 'تنبيهات المحاضرات · المدرسة · القراءة · اللياقة · الراحة · عدم الإزعاج' : 'Lectures · School · Reading · Fitness · Rest · DND'}
          </p>
        </div>
        <button
          onClick={clearNotifications}
          className="min-h-[38px] px-3 text-xs border"
          style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
        >
          {isAr ? 'حذف الكل' : 'Clear All'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => updateSettings({ notificationsEnabled: !state.settings.notificationsEnabled })}
          className="p-4 border text-start space-y-1"
          style={{
            borderColor: state.settings.notificationsEnabled ? 'var(--ds-accent)' : 'var(--ds-border)',
            backgroundColor: 'var(--ds-surface)',
            borderRadius: '12px',
          }}
        >
          <div className="text-xs font-bold">{isAr ? 'حالة الإشعارات' : 'Notifications'}</div>
          <div className="text-xs" style={{ color: 'var(--ds-accent)' }}>
            {state.settings.notificationsEnabled ? (isAr ? 'مفعلة' : 'Enabled') : (isAr ? 'متوقفة' : 'Paused')}
          </div>
        </button>
        <button
          onClick={() => updateSettings({ doNotDisturb: !state.settings.doNotDisturb })}
          className="p-4 border text-start space-y-1"
          style={{
            borderColor: state.settings.doNotDisturb ? 'var(--ds-accent)' : 'var(--ds-border)',
            backgroundColor: 'var(--ds-surface)',
            borderRadius: '12px',
          }}
        >
          <div className="text-xs font-bold">{isAr ? 'وضع عدم الإزعاج' : 'Do Not Disturb'}</div>
          <div className="text-xs" style={{ color: 'var(--ds-muted)' }}>
            {state.settings.doNotDisturb ? (isAr ? 'مفعل' : 'On') : (isAr ? 'معطل' : 'Off')}
          </div>
        </button>
        <div
          className="p-4 border space-y-1"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}
        >
          <div className="text-xs font-bold">{isAr ? 'صوت التنبيه' : 'Sound'}</div>
          <select
            value={state.settings.notificationSound}
            onChange={(e) => updateSettings({ notificationSound: e.target.value as 'chime' | 'pulse' | 'silent' })}
            className="w-full min-h-[34px] border bg-transparent text-xs px-2"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '6px' }}
          >
            <option value="chime">نغمة هادئة</option>
            <option value="pulse">تنبيه سريع</option>
            <option value="silent">صامت</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5">
        {state.notifications.length === 0 ? (
          <p className="text-sm text-center py-8" style={{ color: 'var(--ds-muted)' }}>
            {isAr ? 'لا توجد إشعارات حاليًا.' : 'No notifications.'}
          </p>
        ) : (
          state.notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className="w-full p-4 border text-start flex items-start justify-between gap-3"
              style={{
                backgroundColor: n.read ? 'var(--ds-surface)' : 'var(--ds-surface-alt)',
                borderColor: n.read ? 'var(--ds-border)' : 'var(--ds-accent)',
                borderRadius: '12px',
              }}
            >
              <div className="space-y-1">
                <div className="text-sm font-bold flex items-center gap-2">
                  <Bell className="w-3.5 h-3.5" style={{ color: 'var(--ds-accent)' }} />
                  <span>{n.title}</span>
                </div>
                <p className="text-xs" style={{ color: 'var(--ds-muted)' }}>{n.body}</p>
              </div>
              <span className="font-mono-tabular text-xs shrink-0" style={{ color: 'var(--ds-muted)' }}>{n.time}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

/* ==========================================================================
   SECTION 19: SYSTEM, PRIVACY, BACKUP & ANDROID APK GITHUB GUIDE
   ========================================================================== */
export const SystemPrivacyView: React.FC = () => {
  const { state, updateSettings, exportBackupJson, importBackupJson, resetAllDefaults } = useDaySystem();
  const isAr = state.settings.language === 'ar';
  const { isInstallable, isInstalled, install } = usePWAInstall();

  const [pinInput, setPinInput] = useState(state.settings.pinCode);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const storageBytes = useMemo(() => new Blob([JSON.stringify(state)]).size, [state]);
  const storageKb = (storageBytes / 1024).toFixed(1);

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `day-system-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackupJson(String(reader.result ?? ''));
      setImportStatus(res.ok ? (isAr ? 'تمت استعادة النسخة الاحتياطية بنجاح.' : 'Backup restored.') : (res.error ?? 'Error'));
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{isAr ? 'النظام والخصوصية وتثبيت Android APK' : 'System, Privacy & Android APK'}</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
          {isAr
            ? 'حفظ محلي Offline-First · نسخ احتياطي واستعادة · قفل التطبيق · تحويل المشروع إلى APK عبر GitHub'
            : 'Local Offline DB · Backup & Restore · PIN Lock · GitHub Actions Android APK'}
        </p>
      </div>

      {/* Android Install + GitHub APK Steps */}
      <section
        className="border p-5 space-y-4"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-accent)', borderRadius: 'var(--ds-radius)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" style={{ color: 'var(--ds-accent)' }} />
            <h2 className="text-base font-bold">
              {isAr ? 'تثبيت DAY SYSTEM على الأندرويد (تطبيق فوري + APK عبر GitHub)' : 'Install on Android (PWA + GitHub APK)'}
            </h2>
          </div>
          {!isInstalled && isInstallable && (
            <button
              onClick={install}
              className="min-h-[42px] px-4 text-xs font-semibold"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '10px' }}
            >
              {isAr ? 'تثبيت كتطبيق الآن' : 'Install Now'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-4 border space-y-2" style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}>
            <div className="font-bold flex items-center gap-1.5" style={{ color: 'var(--ds-accent)' }}>
              <Smartphone className="w-4 h-4" />
              <span>الطريقة الأولى (فورية بدون كمبيوتر): تثبيت كتطبيق PWA</span>
            </div>
            <p style={{ color: 'var(--ds-muted)' }}>
              1. افتح رابط التطبيق في متصفح Chrome على هاتفك الأندرويد.
              <br />2. اضغط على زر "تثبيت التطبيق" بالأعلى أو قائمة (⋮) ثم "إضافة إلى الشاشة الرئيسية / تثبيت التطبيق".
              <br />3. سيعمل DAY SYSTEM كتطبيق أندرويد مستقل بأيقونته الخاصة وبدون إنترنت تمامًا.
            </p>
          </div>

          <div className="p-4 border space-y-2" style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '12px' }}>
            <div className="font-bold flex items-center gap-1.5" style={{ color: 'var(--ds-accent)' }}>
              <Github className="w-4 h-4" />
              <span>الطريقة الثانية: استخراج ملف APK حقيقي عبر GitHub</span>
            </div>
            <p style={{ color: 'var(--ds-muted)' }}>
              1. المشروع مزود بملف <code>capacitor.config.ts</code> وملف أتمتة <code>.github/workflows/build-apk.yml</code>.
              <br />2. ارفع ملفات المشروع إلى مستودع جديد على GitHub (فرع <code>main</code>).
              <br />3. ادخل إلى تبويب <strong>Actions</strong> في GitHub وشغّل <strong>Build DAY SYSTEM Android APK</strong>، ثم حمّل ملف <code>app-debug.apk</code> من Artifacts وثبته على هاتفك كأي تطبيق عادي.
            </p>
          </div>
        </div>
      </section>

      {/* Local Backup & Restore */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold flex items-center gap-2">
            <Shield className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <span>{isAr ? 'النسخ الاحتياطي وإدارة البيانات المحلية' : 'Backup & Local Storage'}</span>
          </h2>
          <p className="text-xs font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
            {isAr ? `حجم البيانات المحفوظة محليًا: ${storageKb} KB` : `Local DB Size: ${storageKb} KB`}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleDownloadBackup}
              className="min-h-[40px] px-4 text-xs font-semibold flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isAr ? 'تصدير نسخة احتياطية (JSON)' : 'Export JSON Backup'}</span>
            </button>

            <label
              className="min-h-[40px] px-4 text-xs font-medium border flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{isAr ? 'استيراد / استعادة' : 'Import Backup'}</span>
              <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
            </label>
          </div>
          {importStatus && <p className="text-xs" style={{ color: 'var(--ds-accent)' }}>{importStatus}</p>}
        </section>

        {/* PIN Lock & Biometric Readiness */}
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <h2 className="text-base font-bold flex items-center gap-2">
            <Lock className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <span>{isAr ? 'قفل التطبيق وحماية الخصوصية' : 'App PIN Lock & Privacy'}</span>
          </h2>
          <div className="flex items-center justify-between text-xs">
            <span>{isAr ? 'تفعيل قفل التطبيق برمز PIN' : 'Enable PIN Lock'}</span>
            <button
              onClick={() => updateSettings({ pinLockEnabled: !state.settings.pinLockEnabled })}
              className="min-h-[36px] px-3 font-semibold border"
              style={{
                borderColor: state.settings.pinLockEnabled ? 'var(--ds-accent)' : 'var(--ds-border)',
                color: state.settings.pinLockEnabled ? 'var(--ds-accent)' : 'var(--ds-muted)',
                borderRadius: '8px',
              }}
            >
              {state.settings.pinLockEnabled ? (isAr ? 'مفعل' : 'On') : (isAr ? 'معطل' : 'Off')}
            </button>
          </div>
          <div className="flex gap-2">
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="PIN (4 digits)"
              className="flex-1 min-h-[40px] px-3 border bg-transparent text-xs font-mono-tabular"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <button
              onClick={() => updateSettings({ pinCode: pinInput || '1234' })}
              className="min-h-[40px] px-4 text-xs font-semibold border"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              {isAr ? 'تحديث الرمز' : 'Update PIN'}
            </button>
          </div>
          <button
            onClick={() => {
              if (window.confirm(isAr ? 'تأكيد حذف جميع البيانات والبدء من جديد؟' : 'Confirm full data reset?')) {
                resetAllDefaults();
              }
            }}
            className="min-h-[38px] px-3 text-xs text-rose-400 border flex items-center gap-1.5"
            style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'مسح وإعادة ضبط قاعدة البيانات' : 'Reset Local Database'}</span>
          </button>
        </section>
      </div>

      {/* Help & Privacy Policy */}
      <section
        className="border p-5 space-y-2 text-xs leading-relaxed"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)', color: 'var(--ds-muted)' }}
      >
        <div className="font-bold flex items-center gap-2 text-sm" style={{ color: 'var(--ds-text)' }}>
          <HelpCircle className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
          <span>{isAr ? 'دليل الاستخدام وسياسة الخصوصية — DAY SYSTEM v1.0' : 'User Guide & Privacy Policy'}</span>
        </div>
        <p>
          {isAr
            ? 'جميع بياناتك الدراسية، جدولك اليومي، ملاحظاتك، وسجلات اللياقة تُخزن محليًا داخل جهازك (Offline-First) ولا يتم إرسالها إلى أي خادم خارجي. يمكنك تصدير نسخة احتياطية كاملة في أي وقت.'
            : 'All study data, schedules, notes, and fitness logs stay locally on your device.'}
        </p>
      </section>
    </div>
  );
};

/* ==========================================================================
   SECTION 20: ADVANCED SMART ASSISTANT & 20-WEEK PLAN TRACKER
   ========================================================================== */
export const AssistantView: React.FC = () => {
  const { state, updateSettings, addSession, detectScheduleConflicts } = useDaySystem();
  const isAr = state.settings.language === 'ar';
  const today = getTodayStr();
  const conflicts = detectScheduleConflicts(today);

  const [goalInput, setGoalInput] = useState('');
  const [newPhaseTitle, setNewPhaseTitle] = useState('');
  const [suggestionMsg, setSuggestionMsg] = useState<string | null>(null);

  const todaySessions = state.sessions.filter((s) => s.date === today);
  const prioritized = [...todaySessions]
    .filter((s) => !s.completed)
    .sort((a, b) => {
      const rank = { urgent: 0, high: 1, medium: 2, low: 3 };
      return rank[a.priority] - rank[b.priority];
    });

  const handleConvertGoalToTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;
    addSession({
      title: `خطوة تنفيذية: ${goalInput.trim()}`,
      description: 'مهمة مولدة من المساعد الداخلي لتحويل الهدف إلى خطوة صغيرة.',
      date: today,
      startTime: '19:45',
      endTime: '20:20',
      category: 'study',
      priority: 'high',
      completed: false,
      recurrence: 'none',
    });
    setSuggestionMsg(isAr ? 'تم تحويل الهدف إلى مهمة مجدولة اليوم (19:45 – 20:20).' : 'Goal added to today schedule.');
    setGoalInput('');
  };

  const suggestReviewSlot = () => {
    addSession({
      title: 'جلسة مراجعة واسترجاع مقترحة',
      description: 'مراجعة المصطلحات الصعبة ومحاضرات اليوم بهدوء.',
      date: today,
      startTime: '21:20',
      endTime: '21:50',
      category: 'study',
      priority: 'medium',
      completed: false,
      recurrence: 'none',
    });
    setSuggestionMsg(isAr ? 'تمت إضافة جلسة مراجعة مقترحة الساعة 21:20.' : 'Added review slot at 21:20.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{isAr ? 'المساعد الداخلي وخطة 20 أسبوعًا' : 'Smart Assistant & 20-Week Plan'}</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--ds-muted)' }}>
          {isAr
            ? 'ترتيب الأولويات · اكتشاف التعارض · اقتراح أوقات الدراسة والمراجعة والراحة · متابعة خطة 20 أسبوعًا + 5 أشهر'
            : 'Priority Order · Conflict Detection · Study/Rest Suggestions · 20-Week + 5-Month Plan'}
        </p>
      </div>

      {suggestionMsg && (
        <div
          className="p-3 border text-xs font-medium"
          style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-accent)', color: 'var(--ds-accent)', borderRadius: '10px' }}
        >
          {suggestionMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Smart Priority & Conflict Analyzer */}
        <section
          className="border p-5 space-y-3"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--ds-accent)' }} />
            <h2 className="text-base font-bold">{isAr ? 'ترتيب مهام اليوم حسب الأولوية' : 'Prioritized Today Queue'}</h2>
          </div>

          {conflicts.length > 0 ? (
            <div className="p-3 border text-xs flex items-center gap-2 text-amber-300" style={{ borderColor: '#f59e0b', borderRadius: '8px' }}>
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{isAr ? `يوجد ${conflicts.length} تعارض مواعيد اليوم — راجع صفحة اليوم.` : `${conflicts.length} conflicts today.`}</span>
            </div>
          ) : (
            <div className="text-xs text-emerald-400">
              {isAr ? 'لا يوجد أي تعارض في جدول اليوم.' : 'Zero schedule conflicts today.'}
            </div>
          )}

          <div className="space-y-2">
            {prioritized.map((p, idx) => (
              <div
                key={p.id}
                className="p-3 border flex items-center justify-between text-xs"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <span>
                  <strong style={{ color: 'var(--ds-accent)' }}>{idx + 1}.</strong> {p.title}
                </span>
                <span className="font-mono-tabular" style={{ color: 'var(--ds-muted)' }}>
                  {p.startTime} · {p.priority}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              onClick={suggestReviewSlot}
              className="min-h-[38px] px-3 text-xs font-semibold"
              style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
            >
              {isAr ? 'اقتراح وإضافة وقت مراجعة' : 'Suggest Review Slot'}
            </button>
          </div>
        </section>

        {/* 20-Week & 5-Month Plan Tracker */}
        <section
          className="border p-5 space-y-4"
          style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">{isAr ? 'متابعة خطة 20 أسبوعًا + 5 أشهر' : '20-Week & 5-Month Tracker'}</h2>
            <span className="font-mono-tabular text-xs font-bold" style={{ color: 'var(--ds-accent)' }}>
              {state.settings.planStartWeek} / 20
            </span>
          </div>

          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: 20 }, (_, i) => i + 1).map((wk) => {
              const active = wk <= state.settings.planStartWeek;
              return (
                <button
                  key={wk}
                  onClick={() => updateSettings({ planStartWeek: wk })}
                  className="min-h-[32px] text-[11px] font-mono-tabular font-bold border"
                  style={{
                    borderRadius: '6px',
                    borderColor: active ? 'var(--ds-accent)' : 'var(--ds-border)',
                    backgroundColor: active ? 'var(--ds-accent)' : 'transparent',
                    color: active ? 'var(--ds-accent-fg)' : 'var(--ds-muted)',
                  }}
                >
                  {wk}
                </button>
              );
            })}
          </div>

          <div className="space-y-2 pt-2">
            <div className="text-xs font-bold">{isAr ? 'مراحل التطوير المستقبلية' : 'Development Phases'}</div>
            {state.settings.futurePhases.map((fp) => (
              <div
                key={fp.id}
                className="p-2.5 border flex items-center justify-between text-xs"
                style={{ backgroundColor: 'var(--ds-surface-alt)', borderColor: 'var(--ds-border)', borderRadius: '8px' }}
              >
                <span>{fp.title}</span>
                <span style={{ color: 'var(--ds-accent)' }}>{fp.months} {isAr ? 'أشهر' : 'mo'}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newPhaseTitle}
              onChange={(e) => setNewPhaseTitle(e.target.value)}
              placeholder={isAr ? 'إضافة مرحلة تطوير مستقبلية...' : 'New future phase...'}
              className="flex-1 min-h-[38px] px-3 border bg-transparent text-xs"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            />
            <button
              onClick={() => {
                if (!newPhaseTitle.trim()) return;
                updateSettings({
                  futurePhases: [
                    ...state.settings.futurePhases,
                    { id: `fp-${Date.now()}`, title: newPhaseTitle.trim(), months: 3, status: 'planned' },
                  ],
                });
                setNewPhaseTitle('');
              }}
              className="min-h-[38px] px-3 text-xs font-semibold border"
              style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
            >
              {isAr ? 'إضافة' : 'Add'}
            </button>
          </div>
        </section>
      </div>

      {/* Convert Goal to Small Actionable Task */}
      <form
        onSubmit={handleConvertGoalToTask}
        className="border p-5 flex flex-col sm:flex-row gap-2"
        style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)', borderRadius: 'var(--ds-radius)' }}
      >
        <input
          type="text"
          value={goalInput}
          onChange={(e) => setGoalInput(e.target.value)}
          placeholder={isAr ? 'اكتب هدفًا كبيرًا لتحويله فورًا إلى مهمة صغيرة في جدول اليوم...' : 'Convert goal into today task...'}
          className="flex-1 min-h-[42px] px-3 border bg-transparent text-xs"
          style={{ borderColor: 'var(--ds-border)', borderRadius: '8px' }}
        />
        <button
          type="submit"
          className="min-h-[42px] px-4 text-xs font-semibold whitespace-nowrap"
          style={{ backgroundColor: 'var(--ds-accent)', color: 'var(--ds-accent-fg)', borderRadius: '8px' }}
        >
          {isAr ? 'تحويل لمهمة اليوم' : 'Convert to Task'}
        </button>
      </form>
    </div>
  );
};
