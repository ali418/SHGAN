import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coins,
  Compass,
  HandHeart,
  Heart,
  Mail,
  MapPin,
  Phone,
  Send,
  Shield,
  ShieldCheck,
  Sparkles,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PhotoFrame from '../components/PhotoFrame';
import SudanesePattern from '../components/SudanesePattern';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { fallbackSiteData } from '../data/fallbackSiteData';

const programIconMap = {
  coins: Coins,
  heart: Heart,
  sprout: Sprout,
  shield: Shield,
  'hand-heart': HandHeart,
  peace: Sparkles,
  users: Users,
};

export default function HomePage() {
  const { lang, isRtl, t, pick } = useLanguage();
  const [siteData, setSiteData] = useState(fallbackSiteData);
  const [contactForm, setContactForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/public/site-data')
      .then((res) => {
        if (active && res.data) {
          setSiteData((prev) => ({
            ...prev,
            ...res.data,
            settings: Object.keys(res.data.settings || {}).length ? res.data.settings : prev.settings,
            programs: res.data.programs?.length ? res.data.programs : prev.programs,
            initiatives: res.data.initiatives?.length ? res.data.initiatives : prev.initiatives,
            posts: res.data.posts?.length ? res.data.posts : prev.posts,
            regionalStats: res.data.regionalStats?.length ? res.data.regionalStats : prev.regionalStats,
            partners: res.data.partners?.length ? res.data.partners : prev.partners,
            mediaByKey: Object.keys(res.data.mediaByKey || {}).length
              ? res.data.mediaByKey
              : prev.mediaByKey,
            mediaSlots: res.data.mediaSlots?.length ? res.data.mediaSlots : prev.mediaSlots,
          }));
        }
      })
      .catch(() => {
        // Gracefully remain on authentic offline fallback data
      });
    return () => {
      active = false;
    };
  }, []);

  const getSetting = (key) => siteData.settings?.[key]?.[lang] || fallbackSiteData.settings[key]?.[lang] || '';
  const heroSlot = siteData.mediaByKey?.hero_main || fallbackSiteData.mediaByKey.hero_main;
  const aboutSlot = siteData.mediaByKey?.about_story || fallbackSiteData.mediaByKey.about_story;
  const gallerySlots = (siteData.mediaSlots || []).filter((s) => s.section === 'gallery');

  const totalSelfHelp = siteData.regionalStats.reduce((sum, r) => sum + (r.self_help_groups || 0), 0);
  const totalGirls = siteData.regionalStats.reduce((sum, r) => sum + (r.girls_groups || 0), 0);
  const totalCoops = siteData.regionalStats.reduce((sum, r) => sum + (r.cooperatives || 0), 0);
  const totalStructures = siteData.regionalStats.reduce((sum, r) => sum + (r.total_structures || 0), 0);

  const journeyMilestones = [
    {
      period: '2012 – 2023',
      title: t('بناء الأساس القاعدي في الخرطوم', 'Building the Foundations in Khartoum'),
      desc: t(
        'أسست شجن نموذجها القاعدي في أطراف الخرطوم مع الراحلة سعيدة يوسف تية عبر 22 مجموعة مساعدة ذاتية نسائية ومجموعة فتيات، وصلت لأكثر من 600 عضوة.',
        'Established in the outskirts of Khartoum alongside the late Saeeda Yousif Tia, growing to 22 women’s self-help groups and one girls’ group reaching over 600 members.'
      ),
      color: '#164473',
    },
    {
      period: '2023',
      title: t('النزوح والصمود وإعادة البناء في القضارف', 'Displacement & Resilience in Gedaref'),
      desc: t(
        'رغم اندلاع الحرب ونزوح الكوادر والمجموعات، أعادت شجن بناء حضورها في ولاية القضارف لإعادة وصل النساء ودعم التضامن والتعافي الاقتصادي.',
        'Following the outbreak of war, SHGAN rebuilt its presence in Gedaref State, reconnecting displaced women and sustaining collective solidarity and economic recovery.'
      ),
      color: '#B66B4F',
    },
    {
      period: '2024',
      title: t('التوسع في النيل الأزرق والقيادة الجماعية', 'Expansion into Blue Nile & Collective Leadership'),
      desc: t(
        'توسعت شجن في أغسطس 2024 بإقليم النيل الأزرق وأصبحت الدمازين مقرها التشغيلي الرئيسي. وبعد رحيل المؤسِسة في ديسمبر 2024، واصلت القيادة الجماعية المسيرة.',
        'Expanded into Blue Nile Region in August 2024 with Ed Damazin as its principal operational hub. Following the founder’s passing in December 2024, collective leadership carried the mission forward.'
      ),
      color: '#687C50',
    },
    {
      period: t('2025 وما بعدها', '2025 Onward'),
      title: t('التعافي والابتكار والتشبيك عبر الولايات', 'Recovery, Innovation & Cross-State Solidarity'),
      desc: t(
        'استئناف العمل في الخرطوم وتعزيز شبكات النيل الأزرق عبر ربط التعافي التعاوني والسيادة الغذائية واقتصاديات الرعاية والتمويل التضامني البديل.',
        'Resumed cooperative recovery in Khartoum and consolidated Blue Nile networks, connecting food sovereignty, economies of care, and solidarity financing across three states.'
      ),
      color: '#70405F',
    },
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      await api.post('/public/contact', contactForm);
      setSubmitStatus('success');
      setContactForm({ full_name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar />

      <main className="flex-1">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden bg-gradient-to-b from-ivory-light via-ivory/40 to-white pt-10 pb-16 lg:pt-16 lg:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Text Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-nile-50 border border-nile/15 px-4 py-1.5 text-xs font-semibold text-nile">
                  <span className="h-2 w-2 rounded-full bg-earth" />
                  <span>
                    {t(
                      'منظمة نسوية سودانية قاعدية • تأسست 2012',
                      'Sudanese Grassroots Feminist Organization • Est. 2012'
                    )}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-nile-dark leading-tight tracking-tight">
                  {getSetting('tagline')}
                </h1>

                <p className="text-lg sm:text-xl font-medium text-plum">
                  {getSetting('subtitle')}
                </p>

                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  {getSetting('who_we_are')}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#programs"
                    className="inline-flex items-center gap-2 rounded-xl bg-nile px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-nile-dark transition-colors"
                  >
                    <span>{t('استكشف برامجنا', 'Explore Programmes')}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-nile/25 bg-white px-6 py-3.5 text-sm font-semibold text-nile hover:border-nile hover:bg-nile-50 transition-colors"
                  >
                    <span>{t('تواصل وتضامن معنا', 'Connect With Us')}</span>
                  </a>
                </div>
              </div>

              {/* Hero Photo Frame Column */}
              <div className="lg:col-span-6">
                <div className="relative">
                  <div className="rounded-3xl bg-white p-3 shadow-xl shadow-nile/10 border border-ivory-dark/70">
                    <PhotoFrame
                      imageUrl={heroSlot?.image_url}
                      alt={pick(heroSlot, 'alt')}
                      title={pick(heroSlot, 'title')}
                      hint={pick(heroSlot, 'placeholder_hint')}
                      aspectRatio={heroSlot?.aspect_ratio || '16:10'}
                      accentColor="#164473"
                      consentVerified={heroSlot?.consent_verified}
                    />
                  </div>
                  {/* Floating institutional identity card */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:start-6 rounded-2xl bg-white px-4 py-3 shadow-lg border border-ivory-dark flex items-center gap-3">
                    <div className="h-11 w-11 rounded-xl bg-white p-1 border border-ivory-dark shrink-0">
                      <img src="/logo-shgan.png" alt="SHGAN" className="h-full w-full object-contain" />
                    </div>
                    <div className="text-xs leading-snug">
                      <div className="font-bold text-nile">
                        {t('المقر الرئيسي: الدمازين، النيل الأزرق', 'HQ: Ed Damazin, Blue Nile')}
                      </div>
                      <div className="text-slate-500">
                        {t('الخرطوم • القضارف • النيل الأزرق', 'Khartoum • Gedaref • Blue Nile')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Impact Numbers Strip */}
            <div className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  value: totalStructures || 90,
                  label: t('بنية قاعدية نسوية', 'Grassroots Structures'),
                  sub: t('في 3 ولايات سودانية', 'Across 3 Sudanese states'),
                  color: '#164473',
                },
                {
                  value: totalSelfHelp || 54,
                  label: t('مجموعة مساعدة ذاتية', 'Self-Help Groups'),
                  sub: t('ادخار وتضامن وقيادة', 'Savings, solidarity & leadership'),
                  color: '#70405F',
                },
                {
                  value: totalCoops || 24,
                  label: t('تعاونية بقيادة النساء', 'Women-Led Cooperatives'),
                  sub: t('ملكية جماعية وحوكمة ديمقراطية', 'Collective ownership & governance'),
                  color: '#687C50',
                },
                {
                  value: totalGirls || 12,
                  label: t('مجموعة للفتيات والشابات', 'Girls & Young Women Groups'),
                  sub: t('قيادة وتضامن بين الأجيال', 'Intergenerational leadership'),
                  color: '#B66B4F',
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white p-5 border border-ivory-dark/80 shadow-sm flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold" style={{ color: stat.color }}>
                      {stat.value}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: stat.color }}
                    />
                  </div>
                  <div className="mt-2">
                    <div className="text-sm font-bold text-nile-dark">{stat.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SudanesePattern />

        {/* ================= ABOUT, VISION & MISSION ================= */}
        <section id="about" className="py-16 lg:py-22 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Story Photo Frame */}
              <div className="lg:col-span-5 space-y-5">
                <PhotoFrame
                  imageUrl={aboutSlot?.image_url}
                  alt={pick(aboutSlot, 'alt')}
                  title={pick(aboutSlot, 'title')}
                  hint={pick(aboutSlot, 'placeholder_hint')}
                  aspectRatio={aboutSlot?.aspect_ratio || '4:3'}
                  accentColor="#70405F"
                  consentVerified={aboutSlot?.consent_verified}
                />
                <div className="rounded-2xl bg-ivory-light p-5 border border-ivory-dark">
                  <h4 className="text-sm font-bold text-nile mb-2">
                    {t('قصة التأسيس وإرث شجن', 'Our Founding Story')}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t(
                      'انبثقت شجن عام 2012 من تجارب النساء المهمشات والنازحات في أطراف الخرطوم بالتعاون مع الراحلة سعيدة يوسف تية، لتتحول مجموعات الادخار والمساعدة الذاتية إلى منصات للحقوق والقيادة واتخاذ القرار الجماعي. النساء لدينا صاحبات حقوق وفاعلات في التغيير، لا مجرد متلقيات للمساعدة.',
                      'SHGAN emerged in 2012 from marginalized and displaced women in the outskirts of Khartoum alongside the late Saeeda Yousif Tia. Self-help groups grew from collective savings into platforms for rights, leadership, and collective decision-making: women are rights holders and agents of change, not merely recipients of assistance.'
                    )}
                  </p>
                </div>
              </div>

              {/* Vision, Mission & Grassroots Model */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-plum">
                    {t('01 / الهوية المؤسسية', '01 / Institutional Identity')}
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                    {t('الرؤية والرسالة والنموذج القاعدي', 'Vision, Mission & Grassroots Model')}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-nile text-white p-6 shadow-sm">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 mb-4">
                      <Compass className="h-5 w-5 text-gold" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{t('الرؤية', 'Our Vision')}</h3>
                    <p className="text-sm text-ivory/90 leading-relaxed">{getSetting('vision')}</p>
                  </div>

                  <div className="rounded-2xl bg-ivory-light border border-ivory-dark p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-plum/10 text-plum mb-4">
                      <Target className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-nile-dark mb-2">{t('الرسالة', 'Our Mission')}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{getSetting('mission')}</p>
                  </div>
                </div>

                {/* 4 Pillars of Grassroots Model */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    {
                      title: t('مجموعات المساعدة الذاتية', 'Self-Help Groups'),
                      desc: t(
                        'الادخار الجماعي، التكافل، الوعي الحقوقي، التعلم المشترك والقيادة المجتمعية.',
                        'Collective savings, mutual assistance, rights awareness, shared learning and community leadership.'
                      ),
                      accent: '#164473',
                    },
                    {
                      title: t('التعاونيات بقيادة النساء', 'Women-Led Cooperatives'),
                      desc: t(
                        'مؤسسات اقتصادية ديمقراطية للملكية الجماعية والمساءلة المالية وتقاسم المنافع بعدالة.',
                        'Democratic economic institutions for collective ownership, financial accountability and equitable benefit-sharing.'
                      ),
                      accent: '#70405F',
                    },
                    {
                      title: t('مجموعات الفتيات والشابات', "Girls' & Young Women's Groups"),
                      desc: t(
                        'مساحات آمنة للقيادة المناسبة للعمر، والوعي الحقوقي، ودعم الأقران والثقافة والرياضة.',
                        'Dedicated spaces for age-appropriate leadership, rights awareness, peer support, sports and culture.'
                      ),
                      accent: '#B66B4F',
                    },
                    {
                      title: t('المرافقة النسوية', 'Feminist Accompaniment'),
                      desc: t(
                        'تيسير التعلم بين الأقران والدعم الفني مع احترام استقلالية المؤسسات القاعدية.',
                        'Peer learning and technical support while fully respecting the autonomy of grassroots institutions.'
                      ),
                      accent: '#687C50',
                    },
                  ].map((pillar, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-white p-4 hover:border-nile/30 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: pillar.accent }}
                        />
                        <h4 className="text-sm font-bold text-nile-dark">{pillar.title}</h4>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= OUR JOURNEY TIMELINE ================= */}
        <section id="journey" className="py-16 bg-ivory-light/70 border-y border-ivory-dark/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-earth-dark">
                {t('02 / مسيرة الصمود والتنظيم', '02 / Our Journey')}
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                {t('منذ 2012: مسار متواصل من البقاء إلى القوة الجماعية', 'Since 2012: From Survival to Collective Power')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {journeyMilestones.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white p-6 border border-ivory-dark/80 shadow-sm shgan-card-hover relative overflow-hidden"
                >
                  <div
                    className="absolute top-0 inset-x-0 h-1.5"
                    style={{ backgroundColor: item.color }}
                  />
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white mb-3"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.period}
                  </span>
                  <h3 className="text-base font-bold text-nile-dark mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= STRATEGIC PROGRAMMES ================= */}
        <section id="programs" className="py-16 lg:py-22 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-plum">
                  {t('03 / البرامج الاستراتيجية', '03 / Strategic Programme Areas')}
                </span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                  {t('ستة محاور متكاملة للعدالة والكرامة والسلام', 'Six Integrated Pillars for Justice, Dignity & Peace')}
                </h2>
              </div>
              <p className="text-sm text-slate-500 max-w-md">
                {t(
                  'يحمل كل برنامج مساحته البصرية المخصصة لتوثيق الأنشطة الميدانية فور رفع الصور من لوحة التحكم.',
                  'Each programme includes its dedicated photo frame ready to showcase field photography once uploaded via the Admin Dashboard.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteData.programs.map((prog) => {
                const IconComp = programIconMap[prog.icon_name] || Users;
                return (
                  <article
                    key={prog.id || prog.slug}
                    className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm shgan-card-hover flex flex-col"
                  >
                    {/* Program Photo Frame */}
                    <div className="p-3 pb-0">
                      <PhotoFrame
                        imageUrl={prog.image_url}
                        alt={pick(prog, 'title')}
                        title={pick(prog, 'image_caption') || pick(prog, 'title')}
                        aspectRatio="16:9"
                        accentColor={prog.accent_color || '#164473'}
                        compact
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="h-10 w-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
                          style={{ backgroundColor: prog.accent_color || '#164473' }}
                        >
                          <IconComp className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-bold text-nile-dark leading-snug">
                          {pick(prog, 'title')}
                        </h3>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed flex-1">
                        {pick(prog, 'summary')}
                      </p>

                      {pick(prog, 'description') && (
                        <p className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                          {pick(prog, 'description')}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <SudanesePattern />

        {/* ================= FLAGSHIP INITIATIVES ================= */}
        <section id="initiatives" className="py-16 bg-ivory-light/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta-dark">
                {t('04 / الخبرة والابتكار الميداني', '04 / Experience & Innovation')}
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                {t('المبادرات الرائدة والتمويل التضامني', 'Flagship Initiatives & Solidarity Models')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteData.initiatives.map((init) => (
                <div
                  key={init.id || init.slug}
                  className="rounded-2xl bg-white border border-ivory-dark p-5 sm:p-6 shadow-sm shgan-card-hover grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  <div className="sm:col-span-5">
                    <PhotoFrame
                      imageUrl={init.image_url}
                      alt={pick(init, 'title')}
                      title={pick(init, 'title')}
                      aspectRatio="4:3"
                      accentColor={init.accent_color || '#687C50'}
                      compact
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2.5">
                    {pick(init, 'status_badge') && (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-nile-dark bg-ivory border border-ivory-dark"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: init.accent_color || '#164473' }}
                        />
                        {pick(init, 'status_badge')}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-nile-dark">{pick(init, 'title')}</h3>
                    {pick(init, 'subtitle') && (
                      <p className="text-xs font-semibold text-plum">{pick(init, 'subtitle')}</p>
                    )}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pick(init, 'description')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= GEOGRAPHICAL PRESENCE ================= */}
        <section id="presence" className="py-16 lg:py-22 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-nile">
                {t('05 / الحضور الجغرافي والعضوية', '05 / Geographical Presence & Membership')}
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                {t('شبكة قاعدية ممتدة عبر ثلاث ولايات سودانية', 'A Grassroots Network Across Three Sudanese States')}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {siteData.regionalStats.map((reg) => (
                <div
                  key={reg.id || reg.region_key}
                  className={`rounded-2xl p-6 border shadow-sm flex flex-col justify-between ${
                    reg.is_hq
                      ? 'bg-nile text-white border-nile-dark'
                      : 'bg-ivory-light/70 text-slate-800 border-ivory-dark'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className={`text-xl font-bold ${reg.is_hq ? 'text-white' : 'text-nile-dark'}`}>
                        {pick(reg, 'region')}
                      </h3>
                      {reg.is_hq && (
                        <span className="rounded-full bg-gold px-3 py-0.5 text-[11px] font-bold text-nile-dark">
                          {t('المقر الرئيسي', 'Principal Hub')}
                        </span>
                      )}
                    </div>

                    <div
                      className={`flex items-center gap-1.5 text-xs mb-4 ${
                        reg.is_hq ? 'text-ivory/85' : 'text-slate-600'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{pick(reg, 'locations')}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 my-4">
                      <div
                        className={`rounded-xl p-3 text-center ${
                          reg.is_hq ? 'bg-white/10' : 'bg-white border border-ivory-dark'
                        }`}
                      >
                        <div className="text-xl font-extrabold">{reg.self_help_groups}</div>
                        <div className={`text-[11px] mt-0.5 ${reg.is_hq ? 'text-ivory/80' : 'text-slate-500'}`}>
                          {t('مساعدة ذاتية', 'Self-Help')}
                        </div>
                      </div>
                      <div
                        className={`rounded-xl p-3 text-center ${
                          reg.is_hq ? 'bg-white/10' : 'bg-white border border-ivory-dark'
                        }`}
                      >
                        <div className="text-xl font-extrabold">{reg.girls_groups}</div>
                        <div className={`text-[11px] mt-0.5 ${reg.is_hq ? 'text-ivory/80' : 'text-slate-500'}`}>
                          {t('فتيات وشابات', 'Girls Groups')}
                        </div>
                      </div>
                      <div
                        className={`rounded-xl p-3 text-center ${
                          reg.is_hq ? 'bg-white/10' : 'bg-white border border-ivory-dark'
                        }`}
                      >
                        <div className="text-xl font-extrabold">
                          {reg.cooperatives !== null && reg.cooperatives !== undefined
                            ? reg.cooperatives
                            : '—'}
                        </div>
                        <div className={`text-[11px] mt-0.5 ${reg.is_hq ? 'text-ivory/80' : 'text-slate-500'}`}>
                          {t('تعاونيات', 'Coops')}
                        </div>
                      </div>
                    </div>

                    <p className={`text-xs leading-relaxed ${reg.is_hq ? 'text-ivory/85' : 'text-slate-600'}`}>
                      {pick(reg, 'notes')}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t flex items-center justify-between text-xs font-bold ${
                      reg.is_hq ? 'border-white/15 text-gold' : 'border-ivory-dark text-nile'
                    }`}
                  >
                    <span>{t('إجمالي البنى المبلّغ عنها', 'Reported Structures')}</span>
                    <span className="text-base">{reg.total_structures}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-nile-50/70 border border-nile/15 p-4 text-xs sm:text-sm text-nile-dark leading-relaxed">
              <strong>{t('ملاحظة منهجية حول بيانات العضوية:', 'Membership Data Note:')}</strong>{' '}
              {t(
                'تشير الأرقام المتاحة إلى 914 عضوة تعاونية في الخرطوم، وحوالي 612 عضوية تعاونية و750 امرأة وفتاة في مجموعات قاعدية أخرى بالنيل الأزرق (بمجموع جزئي يبلغ 2,276 عضوية مُبلغ عنها ومُقدّرة، مع استمرار التحقق الميداني في القضارف ومجموعات الخرطوم الأخرى).',
                'Available figures indicate 914 reported cooperative members in Khartoum, approx. 612 cooperative memberships and approx. 750 women and girls in other grassroots groups in Blue Nile (a partial combined figure of 2,276 reported and estimated memberships; renewed verification in Gedaref and other Khartoum groups is ongoing).'
              )}
            </div>
          </div>
        </section>

        {/* ================= RESERVED PHOTO GALLERY FRAMES ================= */}
        <section id="gallery" className="py-16 bg-ivory-light/70 border-y border-ivory-dark/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-earth-dark">
                  {t('06 / التوثيق البصري الميداني', '06 / Visual Field Documentation')}
                </span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                  {t('معرض الصور الميدانية', 'Field Photo Gallery')}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {t(
                    'إطارات مخصصة وجاهزة لاستقبال الصور الميدانية للنساء القائدات وعضوات التعاونيات فور توفرها ورفعها من لوحة التحكم.',
                    'Dedicated frames ready to display verified field photography of women leaders and cooperative members once uploaded via the Admin Dashboard.'
                  )}
                </p>
              </div>
              <div className="inline-flex items-start gap-2.5 rounded-2xl bg-white border border-earth/25 px-4 py-3 text-xs text-slate-600 max-w-md shadow-xs">
                <ShieldCheck className="h-5 w-5 text-earth shrink-0 mt-0.5" />
                <span>
                  {t(
                    'تلتزم شجن بالسرد البصري الأخلاقي: الموافقة المستنيرة والطوعية، حماية الأطفال، عدم كشف هوية الناجيات، وحذف بيانات الموقع الجغرافي.',
                    'SHGAN upholds ethical visual storytelling: voluntary informed consent, child safeguarding, survivor anonymity, and GPS EXIF removal.'
                  )}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {(gallerySlots.length ? gallerySlots : Object.values(fallbackSiteData.mediaByKey).filter((s) => s.section === 'gallery')).map(
                (slot) => (
                  <PhotoFrame
                    key={slot.id || slot.slot_key}
                    imageUrl={slot.image_url}
                    alt={pick(slot, 'alt')}
                    title={pick(slot, 'title')}
                    hint={pick(slot, 'placeholder_hint')}
                    aspectRatio={slot.aspect_ratio || '4:3'}
                    accentColor="#687C50"
                    consentVerified={slot.consent_verified}
                  />
                )
              )}
            </div>
          </div>
        </section>

        {/* ================= NEWS & FIELD STORIES ================= */}
        <section id="updates" className="py-16 lg:py-22 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-nile">
                {t('07 / الأخبار والقصص والتقارير', '07 / News, Stories & Announcements')}
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                {t('آخر المستجدات من الميدان', 'Latest Updates from the Field')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siteData.posts.slice(0, 6).map((post) => {
                const catLabels = {
                  news: t('خبر', 'News'),
                  story: t('قصة ميدانية', 'Field Story'),
                  report: t('تقرير', 'Report'),
                  announcement: t('إعلان', 'Announcement'),
                };
                return (
                  <article
                    key={post.id || post.slug}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm shgan-card-hover flex flex-col"
                  >
                    <div className="p-3 pb-0">
                      <PhotoFrame
                        imageUrl={post.image_url}
                        alt={pick(post, 'title')}
                        title={pick(post, 'image_caption') || catLabels[post.category]}
                        aspectRatio="16:9"
                        accentColor="#164473"
                        compact
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                        <span className="rounded-full bg-nile-50 px-2.5 py-0.5 font-semibold text-nile">
                          {catLabels[post.category] || post.category}
                        </span>
                        {post.published_at && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(post.published_at).toLocaleDateString(lang === 'ar' ? 'ar-SD' : 'en-GB', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-nile-dark leading-snug mb-2">
                        {pick(post, 'title')}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed flex-1">
                        {pick(post, 'excerpt') || pick(post, 'content')?.slice(0, 150)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= PARTNERS & SOLIDARITY ALLIES ================= */}
        <section id="partners" className="py-14 bg-ivory-light/70 border-y border-ivory-dark/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-plum">
                {t('08 / الشراكات والتضامن', '08 / Partnerships & Solidarity')}
              </span>
              <h2 className="mt-1.5 text-2xl font-bold text-nile-dark">
                {t('شركاء التمويل والتنفيذ والتضامن', 'Funding, Implementation & Solidarity Partners')}
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {siteData.partners.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-xl bg-white border border-ivory-dark px-4 py-4 text-center flex items-center justify-center min-h-[76px] shadow-2xs hover:border-nile/30 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-semibold text-nile-dark leading-snug">
                    {pick(partner, 'name')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="py-16 lg:py-22 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Contact Information */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-nile">
                    {t('09 / تواصل معنا', '09 / Contact SHGAN')}
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-nile-dark">
                    {t('نرحب بالشراكات والتضامن والاستفسارات', 'Partner, Connect & Stand in Solidarity')}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {t(
                      'تُرسل جميع الرسائل مباشرة إلى لوحة تحكم فريق شجن للرد والمتابعة.',
                      'All messages are delivered directly to the SHGAN team inbox in the Admin Dashboard.'
                    )}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-ivory-light p-4 border border-ivory-dark flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-nile shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-bold text-nile-dark">{t('المقر الرئيسي', 'Headquarters')}</div>
                      <div className="text-slate-600 mt-0.5">{getSetting('hq_address')}</div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-ivory-light p-4 border border-ivory-dark flex items-start gap-3">
                    <Mail className="h-5 w-5 text-plum shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-bold text-nile-dark">{t('البريد الإلكتروني', 'Email')}</div>
                      <a
                        href={`mailto:${getSetting('contact_email')}`}
                        className="text-slate-600 hover:text-nile"
                        dir="ltr"
                      >
                        {getSetting('contact_email')}
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-ivory-light p-4 border border-ivory-dark flex items-start gap-3">
                    <Phone className="h-5 w-5 text-earth shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-bold text-nile-dark">{t('أرقام الهاتف', 'Phone Numbers')}</div>
                      <div className="text-slate-600 mt-0.5" dir="ltr">
                        {getSetting('contact_phones')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-3xl bg-ivory-light/60 border border-ivory-dark p-6 sm:p-8 space-y-5 shadow-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-nile-dark mb-1.5">
                        {t('الاسم الكامل *', 'Full Name *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.full_name}
                        onChange={(e) => setContactForm({ ...contactForm, full_name: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                        placeholder={t('أدخل اسمك الكامل', 'Enter your full name')}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-nile-dark mb-1.5">
                        {t('البريد الإلكتروني *', 'Email Address *')}
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                        placeholder="name@example.org"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-nile-dark mb-1.5">
                        {t('رقم الهاتف (اختياري)', 'Phone (Optional)')}
                      </label>
                      <input
                        type="text"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                        placeholder="+249..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-nile-dark mb-1.5">
                        {t('الموضوع *', 'Subject *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                        placeholder={t('شراكة، استفسار، تضامن...', 'Partnership, inquiry, solidarity...')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-nile-dark mb-1.5">
                      {t('الرسالة *', 'Message *')}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                      placeholder={t('اكتب رسالتك هنا...', 'Write your message here...')}
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <div className="flex items-center gap-2 rounded-xl bg-earth/10 border border-earth/30 px-4 py-3 text-sm text-earth-dark font-medium">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span>
                        {t(
                          'تم استلام رسالتك بنجاح! سيتواصل معك فريق شجن قريباً.',
                          'Your message has been received! The SHGAN team will respond shortly.'
                        )}
                      </span>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      {t(
                        'تعذّر إرسال الرسالة حالياً. يرجى التأكد من تشغيل الخادم أو التواصل عبر البريد الإلكتروني.',
                        'Unable to send right now. Please verify the API server is running or email us directly.'
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-nile px-6 py-3 text-sm font-semibold text-white hover:bg-nile-dark disabled:opacity-60 transition-colors shadow-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting
                        ? t('جارٍ الإرسال...', 'Sending...')
                        : t('إرسال الرسالة', 'Send Message')}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={siteData.settings} />
    </div>
  );
}
