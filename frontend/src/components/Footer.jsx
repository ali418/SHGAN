import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ settings }) {
  const { lang, t } = useLanguage();
  const getSetting = (key, fallbackAr, fallbackEn) =>
    settings?.[key]?.[lang] || (lang === 'ar' ? fallbackAr : fallbackEn);

  const email = getSetting('contact_email', 'selfhelp.shagn@gmail.com', 'selfhelp.shagn@gmail.com');
  const phones = getSetting(
    'contact_phones',
    '+249120598512 | +265766423485 | +249125392400',
    '+249120598512 | +265766423485 | +249125392400'
  );
  const address = getSetting(
    'hq_address',
    'حي النصر شرق، بالقرب من كبري سنجة، الدمازين، إقليم النيل الأزرق، السودان',
    'Al-Nasr East, near Senga Bridge, Ed Damazin, Blue Nile Region, Sudan'
  );
  const facebookUrl = getSetting(
    'facebook_url',
    'https://facebook.com/profile.php?id=61558757356032',
    'https://facebook.com/profile.php?id=61558757356032'
  );

  return (
    <footer className="bg-nile-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-white p-1.5 shadow-sm shrink-0">
                <img
                  src="/logo-shgan.png"
                  alt="SHGAN"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {t('منظمة مجموعة المساعدة الذاتية – شجن', 'Self Help Group Organization (SHGAN)')}
                </h3>
                <p className="text-xs text-ivory/80 mt-0.5">
                  {t('من البقاء الجماعي إلى القوة الجماعية', 'From Collective Survival to Collective Power.')}
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-md">
              {t(
                'منظمة مجتمع مدني نسوية سودانية قاعدية تأسست عام 2012 ومسجلة لدى مفوضية العون الإنساني (HAC)، تعمل مع النساء والفتيات المهمشات من أجل العدالة والكرامة والرعاية والسلام.',
                'A Sudanese women-led, grassroots feminist civil society organization established in 2012 and registered with HAC, working alongside marginalized women and girls for justice, dignity, care and peace.'
              )}
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs text-ivory/90">
              <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
              <span>
                {t(
                  'ملتزمون بضوابط الحماية والموافقة المستنيرة والسرية.',
                  'Committed to safeguarding, informed consent & confidentiality.'
                )}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold">
              {t('روابط سريعة', 'Quick Links')}
            </h4>
            <ul className="space-y-2 text-sm text-ivory/80">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {t('الهوية والرؤية والرسالة', 'Identity, Vision & Mission')}
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors">
                  {t('البرامج الاستراتيجية', 'Strategic Programmes')}
                </a>
              </li>
              <li>
                <a href="#initiatives" className="hover:text-white transition-colors">
                  {t('المبادرات والابتكار', 'Initiatives & Innovation')}
                </a>
              </li>
              <li>
                <a href="#presence" className="hover:text-white transition-colors">
                  {t('الحضور الجغرافي والعضوية', 'Geographical Presence')}
                </a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  {t('بوابة إدارة الموقع', 'Admin Dashboard Portal')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold">
              {t('بيانات التواصل', 'Headquarters & Contact')}
            </h4>
            <ul className="space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a href={`mailto:${email}`} className="hover:underline" dir="ltr">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0 mt-1" />
                <span dir="ltr" className="text-xs leading-relaxed">
                  {phones}
                </span>
              </li>
              <li>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                >
                  <span>{t('صفحة شجن على فيسبوك', 'SHGAN on Facebook')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>
            © {new Date().getFullYear()}{' '}
            {t('منظمة مجموعة المساعدة الذاتية (شجن) — جميع الحقوق محفوظة.', 'Self Help Group Organization (SHGAN). All rights reserved.')}
          </p>
          <p>{t('مسجلة لدى مفوضية العون الإنساني (HAC) – السودان', 'Registered with HAC – Sudan')}</p>
        </div>
      </div>
    </footer>
  );
}
