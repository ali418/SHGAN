import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Globe, LayoutDashboard, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  const navLinks = [
    { href: '#about', label: t('من نحن', 'About') },
    { href: '#journey', label: t('مسيرتنا', 'Journey') },
    { href: '#programs', label: t('البرامج', 'Programmes') },
    { href: '#initiatives', label: t('المبادرات', 'Initiatives') },
    { href: '#presence', label: t('الحضور الميداني', 'Presence') },
    { href: '#gallery', label: t('معرض الصور', 'Gallery') },
    { href: '#updates', label: t('الأخبار', 'Updates') },
    { href: '#contact', label: t('تواصل معنا', 'Contact') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-ivory-dark/80 shadow-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Official SHGAN Emblem with generous clear space on white background */}
          <a href="#top" className="flex items-center gap-3 shrink-0">
            <div className="h-14 w-14 rounded-full bg-white p-1 flex items-center justify-center">
              <img
                src="/logo-shgan.png"
                alt={t('شعار منظمة مجموعة المساعدة الذاتية – شجن', 'SHGAN Official Logo')}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-base font-bold text-nile tracking-tight">
                {t('منظمة شجن', 'SHGAN')}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                {t('مجموعة المساعدة الذاتية – السودان', 'Self Help Group Organization')}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-nile-50 hover:text-nile transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Language Switcher, PWA Install, Admin Dashboard */}
          <div className="flex items-center gap-2">
            {deferredPrompt && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-earth/10 px-3 py-2 text-xs font-semibold text-earth-dark hover:bg-earth/20 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                {t('تثبيت التطبيق', 'Install App')}
              </button>
            )}

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-nile/20 bg-ivory-light px-3 py-2 text-xs font-semibold text-nile hover:bg-nile hover:text-white transition-colors"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl bg-nile px-3.5 py-2 text-xs font-semibold text-white hover:bg-nile-dark transition-colors shadow-sm"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('لوحة التحكم', 'Dashboard')}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-nile hover:bg-nile-50"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-ivory-dark bg-white px-4 pb-5 pt-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-ivory-light hover:text-nile"
              >
                {item.label}
              </a>
            ))}
          </div>
          {deferredPrompt && (
            <button
              type="button"
              onClick={handleInstallPwa}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-earth text-white py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              {t('تثبيت تطبيق شجن (PWA)', 'Install SHGAN App (PWA)')}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
