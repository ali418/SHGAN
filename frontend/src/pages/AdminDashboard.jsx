import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  Handshake,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api, { resolveMediaUrl } from '../services/api';

const BRAND_COLORS = [
  { label: 'Nile Blue', value: '#164473' },
  { label: 'Feminist Plum', value: '#70405F' },
  { label: 'Earth Green', value: '#687C50' },
  { label: 'Terracotta', value: '#B66B4F' },
  { label: 'Solidarity Gold', value: '#D5AC57' },
];

const BUILTIN_MEDIA_LIBRARY = [
  { labelAr: 'ورشة القيادة النسوية', labelEn: 'Leadership Workshop', url: '/media/hero-leadership-workshop.jpg' },
  { labelAr: 'تجمع نسوي قاعدي', labelEn: 'Grassroots Gathering', url: '/media/about-grassroots-gathering.jpg' },
  { labelAr: 'التعاونيات والعدالة الاقتصادية', labelEn: 'Cooperatives Workshop', url: '/media/program-economic-justice.jpg' },
  { labelAr: 'الرعاية والتعافي الجماعي', labelEn: 'Collective Care Circle', url: '/media/program-economies-of-care.jpg' },
  { labelAr: 'توزيع سلال غذائية (لافتة شجن)', labelEn: 'Humanitarian Response Banner', url: '/media/program-humanitarian-response.jpg' },
  { labelAr: 'توزيع السلال الغذائية الميدانية', labelEn: 'Food Basket Distribution', url: '/media/field-food-distribution.jpg' },
  { labelAr: 'جلسة الحماية بالسترات الرسمية', labelEn: 'Protection Session', url: '/media/program-protection-autonomy.jpg' },
  { labelAr: 'منتدى القيادة النسوية والسلام', labelEn: 'Leadership & Peace Forum', url: '/media/program-leadership-peace.jpg' },
  { labelAr: 'مساحات الفتيات والشابات', labelEn: 'Girls & Young Women Space', url: '/media/gallery-girls-young-women.jpg' },
  { labelAr: 'حقائب الكرامة والدعم', labelEn: 'Dignity Assistance', url: '/media/gallery-dignity-assistance.jpg' },
  { labelAr: 'التعبئة المجتمعية (راكوبة)', labelEn: 'Community Mobilization', url: '/media/gallery-community-rakuba.jpg' },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const [overview, setOverview] = useState(null);
  const [mediaSlots, setMediaSlots] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [initiatives, setInitiatives] = useState([]);
  const [posts, setPosts] = useState([]);
  const [regionalStats, setRegionalStats] = useState([]);
  const [partners, setPartners] = useState([]);
  const [messages, setMessages] = useState([]);
  const [settings, setSettings] = useState([]);

  // Quick creation forms
  const [newPost, setNewPost] = useState({
    category: 'news',
    title_ar: '',
    title_en: '',
    excerpt_ar: '',
    excerpt_en: '',
    content_ar: '',
    content_en: '',
    image_url: '',
  });

  const [newProgram, setNewProgram] = useState({
    title_ar: '',
    title_en: '',
    summary_ar: '',
    summary_en: '',
    accent_color: '#164473',
    icon_name: 'users',
  });

  const [newPartner, setNewPartner] = useState({
    name_ar: '',
    name_en: '',
    category: 'implementation',
  });

  const [newSlot, setNewSlot] = useState({
    title_ar: '',
    title_en: '',
    image_url: '',
  });

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [ov, ms, pr, ini, po, rs, pt, msg, st] = await Promise.all([
        api.get('/admin/overview'),
        api.get('/admin/media-slots'),
        api.get('/admin/programs'),
        api.get('/admin/initiatives'),
        api.get('/admin/posts'),
        api.get('/admin/regional-stats'),
        api.get('/admin/partners'),
        api.get('/admin/messages'),
        api.get('/admin/settings'),
      ]);
      setOverview(ov.data.counts);
      setMediaSlots(ms.data);
      setPrograms(pr.data);
      setInitiatives(ini.data);
      setPosts(po.data);
      setRegionalStats(rs.data);
      setPartners(pt.data);
      setMessages(msg.data);
      setSettings(st.data);
    } catch (err) {
      showToast(t('تعذّر تحميل البيانات من الخادم', 'Failed to load dashboard data'), 'error');
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await api.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.url;
  };

  // Media Slot handlers
  const handleSlotUpload = async (slot, file) => {
    if (!file) return;
    try {
      const url = await uploadFile(file);
      const res = await api.put(`/admin/media-slots/${slot.id}`, { image_url: url });
      setMediaSlots((prev) => prev.map((s) => (s.id === slot.id ? res.data : s)));
      showToast(t('تم رفع الصورة وربطها بالإطار بنجاح', 'Photo uploaded and linked to frame'));
    } catch {
      showToast(t('فشل رفع الصورة (الحد الأقصى 5MB - JPG/PNG/WEBP)', 'Image upload failed (max 5MB JPG/PNG/WEBP)'), 'error');
    }
  };

  const handleSlotUpdate = async (slot) => {
    try {
      const res = await api.put(`/admin/media-slots/${slot.id}`, slot);
      setMediaSlots((prev) => prev.map((s) => (s.id === slot.id ? res.data : s)));
      showToast(t('تم حفظ بيانات الإطار', 'Frame metadata saved'));
    } catch {
      showToast(t('تعذّر الحفظ', 'Failed to save'), 'error');
    }
  };

  const handleClearSlotImage = async (slotId) => {
    try {
      const res = await api.delete(`/admin/media-slots/${slotId}/image`);
      setMediaSlots((prev) => prev.map((s) => (s.id === slotId ? res.data : s)));
      showToast(t('تم تفريغ الإطار بنجاح', 'Photo removed — frame is now empty'));
    } catch {
      showToast(t('تعذّر التفريغ', 'Failed to clear image'), 'error');
    }
  };

  const handleCreateMediaSlot = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/media-slots', {
        ...newSlot,
        section: 'gallery',
        aspect_ratio: '4:3',
        display_order: mediaSlots.length + 1,
      });
      setMediaSlots((prev) => [...prev, res.data]);
      setNewSlot({ title_ar: '', title_en: '', image_url: '' });
      showToast(t('تمت إضافة إطار صورة جديد للمعرض', 'New gallery photo frame added'));
    } catch {
      showToast(t('تعذّرت الإضافة', 'Failed to add photo frame'), 'error');
    }
  };

  const handleDeleteMediaSlot = async (slotId) => {
    try {
      await api.delete(`/admin/media-slots/${slotId}`);
      setMediaSlots((prev) => prev.filter((s) => s.id !== slotId));
      showToast(t('تم حذف الإطار من المعرض', 'Gallery frame deleted'));
    } catch {
      showToast(t('تعذّر الحذف', 'Failed to delete frame'), 'error');
    }
  };

  const handleClearProgramImage = async (prog) => {
    try {
      const res = await api.put(`/admin/programs/${prog.id}`, { image_url: null });
      setPrograms((prev) => prev.map((p) => (p.id === prog.id ? res.data : p)));
      showToast(t('تم تفريغ صورة البرنامج', 'Programme photo cleared'));
    } catch {
      showToast(t('تعذّر التفريغ', 'Failed to clear photo'), 'error');
    }
  };

  const handleClearInitiativeImage = async (init) => {
    try {
      const res = await api.put(`/admin/initiatives/${init.id}`, { image_url: null });
      setInitiatives((prev) => prev.map((i) => (i.id === init.id ? res.data : i)));
      showToast(t('تم تفريغ صورة المبادرة', 'Initiative photo cleared'));
    } catch {
      showToast(t('تعذّر التفريغ', 'Failed to clear photo'), 'error');
    }
  };

  const handlePostImageUpload = async (post, file) => {
    if (!file) return;
    try {
      const url = await uploadFile(file);
      const res = await api.put(`/admin/posts/${post.id}`, { image_url: url });
      setPosts((prev) => prev.map((p) => (p.id === post.id ? res.data : p)));
      showToast(t('تم تحديث صورة الخبر', 'Post photo updated'));
    } catch {
      showToast(t('فشل رفع الصورة', 'Upload failed'), 'error');
    }
  };

  const handleClearPostImage = async (post) => {
    try {
      const res = await api.put(`/admin/posts/${post.id}`, { image_url: null });
      setPosts((prev) => prev.map((p) => (p.id === post.id ? res.data : p)));
      showToast(t('تم تفريغ صورة الخبر', 'Post photo cleared'));
    } catch {
      showToast(t('تعذّر التفريغ', 'Failed to clear photo'), 'error');
    }
  };

  // Program handlers
  const handleProgramImageUpload = async (prog, file) => {
    if (!file) return;
    try {
      const url = await uploadFile(file);
      const res = await api.put(`/admin/programs/${prog.id}`, { image_url: url });
      setPrograms((prev) => prev.map((p) => (p.id === prog.id ? res.data : p)));
      showToast(t('تم تحديث صورة البرنامج', 'Programme photo updated'));
    } catch {
      showToast(t('فشل رفع الصورة', 'Upload failed'), 'error');
    }
  };

  const handleCreateProgram = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/programs', {
        ...newProgram,
        display_order: programs.length + 1,
      });
      setPrograms((prev) => [...prev, res.data]);
      setNewProgram({
        title_ar: '',
        title_en: '',
        summary_ar: '',
        summary_en: '',
        accent_color: '#164473',
        icon_name: 'users',
      });
      showToast(t('تمت إضافة البرنامج', 'Programme added'));
    } catch {
      showToast(t('تعذّرت إضافة البرنامج', 'Failed to add programme'), 'error');
    }
  };

  const handleDeleteProgram = async (id) => {
    try {
      await api.delete(`/admin/programs/${id}`);
      setPrograms((prev) => prev.filter((p) => p.id !== id));
      showToast(t('تم حذف البرنامج', 'Programme deleted'));
    } catch {
      showToast(t('فشل الحذف', 'Delete failed'), 'error');
    }
  };

  // Initiative image upload & save
  const handleInitiativeImageUpload = async (init, file) => {
    if (!file) return;
    try {
      const url = await uploadFile(file);
      const res = await api.put(`/admin/initiatives/${init.id}`, { image_url: url });
      setInitiatives((prev) => prev.map((i) => (i.id === init.id ? res.data : i)));
      showToast(t('تم تحديث صورة المبادرة', 'Initiative photo updated'));
    } catch {
      showToast(t('فشل رفع الصورة', 'Upload failed'), 'error');
    }
  };

  const handleSaveInitiative = async (init) => {
    try {
      const res = await api.put(`/admin/initiatives/${init.id}`, init);
      setInitiatives((prev) => prev.map((i) => (i.id === init.id ? res.data : i)));
      showToast(t('تم حفظ التعديلات', 'Initiative saved'));
    } catch {
      showToast(t('تعذّر الحفظ', 'Save failed'), 'error');
    }
  };

  // Posts handlers
  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/posts', {
        ...newPost,
        image_url: newPost.image_url || null,
      });
      setPosts((prev) => [res.data, ...prev]);
      setNewPost({
        category: 'news',
        title_ar: '',
        title_en: '',
        excerpt_ar: '',
        excerpt_en: '',
        content_ar: '',
        content_en: '',
        image_url: '',
      });
      showToast(t('تم نشر المحتوى بنجاح', 'Post published'));
    } catch {
      showToast(t('تعذّر النشر', 'Failed to publish post'), 'error');
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await api.delete(`/admin/posts/${id}`);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      showToast(t('تم حذف المنشور', 'Post deleted'));
    } catch {
      showToast(t('فشل الحذف', 'Delete failed'), 'error');
    }
  };

  // Regional stats save
  const handleSaveRegion = async (reg) => {
    try {
      const res = await api.put(`/admin/regional-stats/${reg.id}`, reg);
      setRegionalStats((prev) => prev.map((r) => (r.id === reg.id ? res.data : r)));
      showToast(t('تم تحديث بيانات الولاية', 'Regional stats updated'));
    } catch {
      showToast(t('تعذّر التحديث', 'Update failed'), 'error');
    }
  };

  // Partners handlers
  const handleCreatePartner = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/partners', {
        ...newPartner,
        display_order: partners.length + 1,
      });
      setPartners((prev) => [...prev, res.data]);
      setNewPartner({ name_ar: '', name_en: '', category: 'implementation' });
      showToast(t('تمت إضافة الشريك', 'Partner added'));
    } catch {
      showToast(t('تعذّرت الإضافة', 'Failed to add partner'), 'error');
    }
  };

  const handleDeletePartner = async (id) => {
    try {
      await api.delete(`/admin/partners/${id}`);
      setPartners((prev) => prev.filter((p) => p.id !== id));
      showToast(t('تم حذف الشريك', 'Partner deleted'));
    } catch {
      showToast(t('فشل الحذف', 'Delete failed'), 'error');
    }
  };

  // Messages handlers
  const handleUpdateMessageStatus = async (msg, status) => {
    try {
      const res = await api.patch(`/admin/messages/${msg.id}`, { status });
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? res.data : m)));
      showToast(t('تم تحديث حالة الرسالة', 'Message status updated'));
    } catch {
      showToast(t('تعذّر التحديث', 'Update failed'), 'error');
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      await api.delete(`/admin/messages/${id}`);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      showToast(t('تم حذف الرسالة', 'Message deleted'));
    } catch {
      showToast(t('فشل الحذف', 'Delete failed'), 'error');
    }
  };

  // Settings save
  const handleSaveSetting = async (item) => {
    try {
      const res = await api.put(`/admin/settings/${item.key}`, {
        value_ar: item.value_ar,
        value_en: item.value_en,
      });
      setSettings((prev) => prev.map((s) => (s.key === item.key ? res.data : s)));
      showToast(t('تم حفظ الإعداد', 'Setting saved'));
    } catch {
      showToast(t('تعذّر الحفظ', 'Save failed'), 'error');
    }
  };

  const tabs = [
    { id: 'overview', label: t('نظرة عامة', 'Overview'), icon: LayoutDashboard },
    { id: 'media', label: t('إطارات الصور', 'Photo Frames'), icon: ImageIcon },
    { id: 'programs', label: t('البرامج', 'Programmes'), icon: Briefcase },
    { id: 'initiatives', label: t('المبادرات', 'Initiatives'), icon: Sparkles },
    { id: 'posts', label: t('الأخبار والقصص', 'News & Stories'), icon: FileText },
    { id: 'stats', label: t('الحضور الميداني', 'Regional Stats'), icon: MapPin },
    { id: 'partners', label: t('الشركاء', 'Partners'), icon: Handshake },
    {
      id: 'messages',
      label: t('الرسائل الواردة', 'Inbox'),
      icon: Inbox,
      badge: messages.filter((m) => m.status === 'unread').length,
    },
    { id: 'settings', label: t('إعدادات الموقع', 'Site Settings'), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-72 bg-nile-dark text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-white p-1 shrink-0">
              <img src="/logo-shgan.png" alt="SHGAN" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-sm">{t('لوحة تحكم شجن', 'SHGAN Admin')}</div>
              <div className="text-[11px] text-ivory/70 truncate max-w-[160px]">{user?.email}</div>
            </div>
          </div>

          <nav className="p-3 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active ? 'bg-white text-nile-dark font-bold shadow-sm' : 'text-ivory/85 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.badge > 0 && (
                    <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-nile-dark">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{t('معاينة الموقع', 'View Public Site')}</span>
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-100 hover:bg-red-500/35"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t('خروج', 'Logout')}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-nile-dark">
              {tabs.find((x) => x.id === activeTab)?.label}
            </h1>
            <p className="text-xs text-slate-500">
              {t('إدارة محتوى منظمة مجموعة المساعدة الذاتية – شجن', 'Self Help Group Organization (SHGAN) CMS')}
            </p>
          </div>
          <button
            type="button"
            onClick={fetchAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-nile hover:bg-nile-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{t('تحديث', 'Refresh')}</span>
          </button>
        </header>

        {toast && (
          <div
            className={`mx-6 mt-4 rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2 ${
              toast.type === 'error'
                ? 'bg-red-50 text-red-700 border border-red-200'
                : 'bg-earth/10 text-earth-dark border border-earth/30'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.msg}</span>
          </div>
        )}

        <main className="p-6 flex-1 space-y-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: t('إطارات الصور الجاهزة (فارغة)', 'Empty Photo Frames'),
                    value: overview?.mediaSlotsEmpty ?? mediaSlots.filter((m) => !m.image_url).length,
                    color: '#B66B4F',
                  },
                  {
                    label: t('الصور المرفوعة', 'Uploaded Photos'),
                    value: overview?.mediaSlotsFilled ?? mediaSlots.filter((m) => m.image_url).length,
                    color: '#687C50',
                  },
                  {
                    label: t('البرامج الاستراتيجية', 'Strategic Programmes'),
                    value: overview?.programs ?? programs.length,
                    color: '#70405F',
                  },
                  {
                    label: t('رسائل غير مقروءة', 'Unread Messages'),
                    value: overview?.unreadMessages ?? messages.filter((m) => m.status === 'unread').length,
                    color: '#164473',
                  },
                ].map((card, i) => (
                  <div key={i} className="rounded-2xl bg-white p-5 border border-slate-200 shadow-xs">
                    <div className="text-xs font-semibold text-slate-500">{card.label}</div>
                    <div className="mt-2 text-3xl font-extrabold" style={{ color: card.color }}>
                      {card.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-ivory-light border border-ivory-dark p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-base font-bold text-nile-dark flex items-center gap-2">
                    <ImageIcon className="h-5 w-5 text-nile" />
                    {t('هل وصلت الصور الميدانية الجديدة؟', 'Ready to populate the empty photo frames?')}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {t(
                      'يمكنك رفع الصور مباشرة لكل إطار في الموقع مع توثيق الموافقة المستنيرة وضوابط الحماية.',
                      'Upload field photos directly into each reserved page frame with informed consent & safeguarding verification.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('media')}
                  className="rounded-xl bg-nile px-4 py-2.5 text-xs font-semibold text-white hover:bg-nile-dark shrink-0"
                >
                  {t('إدارة إطارات الصور', 'Open Photo Frames')}
                </button>
              </div>
            </div>
          )}

          {/* MEDIA SLOTS (PHOTO FRAMES) */}
          {activeTab === 'media' && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-nile-50 border border-nile/15 p-4 flex items-start gap-3 text-xs sm:text-sm text-nile-dark">
                <ShieldCheck className="h-5 w-5 text-earth shrink-0 mt-0.5" />
                <div>
                  <strong>{t('تذكير بضوابط الحماية قبل رفع الصور:', 'Safeguarding Checklist Before Uploading:')}</strong>{' '}
                  {t(
                    'تأكد من الحصول على موافقة مستنيرة وطوعية، وعدم كشف هوية الناجيات أو المواقع الحساسة، وحذف بيانات الموقع (GPS EXIF) قبل النشر.',
                    'Verify voluntary informed consent, protect survivor identities and sensitive locations, and strip GPS EXIF metadata before publishing.'
                  )}
                </div>
              </div>

              <form
                onSubmit={handleCreateMediaSlot}
                className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-xs"
              >
                <h3 className="text-sm font-bold text-nile-dark flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  {t('إضافة إطار صورة جديد إلى معرض الصور', 'Add New Photo Frame to Gallery')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <input
                    required
                    value={newSlot.title_ar}
                    onChange={(e) => setNewSlot({ ...newSlot, title_ar: e.target.value })}
                    placeholder={t('عنوان الصورة بالعربية', 'Photo Title (Arabic)')}
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <input
                    required
                    value={newSlot.title_en}
                    onChange={(e) => setNewSlot({ ...newSlot, title_en: e.target.value })}
                    placeholder="Photo Title (English)"
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <div className="flex items-center gap-2">
                    <label className="flex-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-ivory-light border border-ivory-dark px-3 py-2 font-semibold text-nile">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{newSlot.image_url ? t('تم رفع الصورة', 'Uploaded') : t('رفع صورة', 'Upload')}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const url = await uploadFile(file);
                            setNewSlot((prev) => ({ ...prev, image_url: url }));
                            showToast(t('تم رفع الصورة وجاهزة للإضافة', 'Photo uploaded'));
                          } catch {
                            showToast(t('فشل الرفع', 'Upload failed'), 'error');
                          }
                        }}
                      />
                    </label>
                    <button
                      type="submit"
                      className="rounded-xl bg-nile px-4 py-2 font-semibold text-white hover:bg-nile-dark"
                    >
                      {t('إضافة', 'Add')}
                    </button>
                  </div>
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {mediaSlots.map((slot) => (
                  <div key={slot.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {slot.slot_key} · {slot.aspect_ratio}
                        </span>
                        <h3 className="text-sm font-bold text-nile-dark">
                          {lang === 'ar' ? slot.title_ar : slot.title_en}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            slot.image_url
                              ? 'bg-earth/15 text-earth-dark'
                              : 'bg-terracotta/15 text-terracotta-dark'
                          }`}
                        >
                          {slot.image_url ? t('صورة مرفوعة', 'Populated') : t('إطار فارغ', 'Empty Frame')}
                        </span>
                        {slot.section === 'gallery' && !['gallery_1', 'gallery_2', 'gallery_3', 'gallery_4'].includes(slot.slot_key) && (
                          <button
                            type="button"
                            onClick={() => handleDeleteMediaSlot(slot.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title={t('حذف الإطار', 'Delete frame')}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Preview */}
                    <div className="aspect-[16/9] rounded-xl overflow-hidden border-2 border-dashed border-nile/20 bg-ivory-light flex items-center justify-center">
                      {slot.image_url ? (
                        <img
                          src={resolveMediaUrl(slot.image_url)}
                          alt={slot.alt_en || slot.title_en}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-4 text-xs text-slate-500">
                          <ImageIcon className="h-7 w-7 mx-auto text-nile/40 mb-1.5" />
                          {t('إطار فارغ جاهز لاستقبال الصورة', 'Empty frame ready for upload')}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-nile px-3.5 py-2 text-xs font-semibold text-white hover:bg-nile-dark">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{t('رفع من جهازك', 'Upload Photo')}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handleSlotUpload(slot, e.target.files?.[0])}
                        />
                      </label>

                      <select
                        value=""
                        onChange={(e) => {
                          if (!e.target.value) return;
                          const updated = { ...slot, image_url: e.target.value };
                          setMediaSlots((prev) => prev.map((s) => (s.id === slot.id ? updated : s)));
                          handleSlotUpdate(updated);
                        }}
                        className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-nile-dark"
                      >
                        <option value="">{t('اختر من مكتبة شجن...', 'Pick from SHGAN library...')}</option>
                        {BUILTIN_MEDIA_LIBRARY.map((item) => (
                          <option key={item.url} value={item.url}>
                            {lang === 'ar' ? item.labelAr : item.labelEn}
                          </option>
                        ))}
                      </select>

                      {slot.image_url && (
                        <button
                          type="button"
                          onClick={() => handleClearSlotImage(slot.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t('تفريغ الإطار', 'Clear Frame')}</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-xs">
                      <input
                        type="text"
                        value={slot.image_url || ''}
                        onChange={(e) =>
                          setMediaSlots((prev) =>
                            prev.map((s) => (s.id === slot.id ? { ...s, image_url: e.target.value } : s))
                          )
                        }
                        placeholder={t('أو الصق رابط صورة خارجي / مسار (مثل /media/...)', 'Or paste external image URL / path')}
                        className="rounded-lg border border-slate-300 px-3 py-2"
                        dir="ltr"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <input
                        type="text"
                        value={slot.title_ar || ''}
                        onChange={(e) =>
                          setMediaSlots((prev) =>
                            prev.map((s) => (s.id === slot.id ? { ...s, title_ar: e.target.value } : s))
                          )
                        }
                        placeholder={t('العنوان بالعربية', 'Arabic Title')}
                        className="rounded-lg border border-slate-300 px-3 py-2"
                      />
                      <input
                        type="text"
                        value={slot.title_en || ''}
                        onChange={(e) =>
                          setMediaSlots((prev) =>
                            prev.map((s) => (s.id === slot.id ? { ...s, title_en: e.target.value } : s))
                          )
                        }
                        placeholder="English Title"
                        className="rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(slot.consent_verified)}
                          onChange={(e) =>
                            setMediaSlots((prev) =>
                              prev.map((s) =>
                                s.id === slot.id ? { ...s, consent_verified: e.target.checked } : s
                              )
                            )
                          }
                          className="rounded border-slate-300 text-earth focus:ring-earth"
                        />
                        <span>{t('تم التحقق من موافقة التصوير والحماية', 'Informed consent verified')}</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => handleSlotUpdate(slot)}
                        className="inline-flex items-center gap-1 rounded-lg bg-earth px-3 py-1.5 text-xs font-semibold text-white hover:bg-earth-dark"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>{t('حفظ', 'Save')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROGRAMS */}
          {activeTab === 'programs' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateProgram}
                className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs"
              >
                <h3 className="text-sm font-bold text-nile-dark flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  {t('إضافة برنامج استراتيجي جديد', 'Add New Strategic Programme')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <input
                    required
                    value={newProgram.title_ar}
                    onChange={(e) => setNewProgram({ ...newProgram, title_ar: e.target.value })}
                    placeholder={t('اسم البرنامج (عربي)', 'Title (Arabic)')}
                    className="rounded-xl border border-slate-300 px-3.5 py-2"
                  />
                  <input
                    required
                    value={newProgram.title_en}
                    onChange={(e) => setNewProgram({ ...newProgram, title_en: e.target.value })}
                    placeholder="Programme Title (English)"
                    className="rounded-xl border border-slate-300 px-3.5 py-2"
                  />
                  <textarea
                    required
                    rows={2}
                    value={newProgram.summary_ar}
                    onChange={(e) => setNewProgram({ ...newProgram, summary_ar: e.target.value })}
                    placeholder={t('ملخص البرنامج (عربي)', 'Summary (Arabic)')}
                    className="rounded-xl border border-slate-300 px-3.5 py-2"
                  />
                  <textarea
                    required
                    rows={2}
                    value={newProgram.summary_en}
                    onChange={(e) => setNewProgram({ ...newProgram, summary_en: e.target.value })}
                    placeholder="Summary (English)"
                    className="rounded-xl border border-slate-300 px-3.5 py-2"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-600">{t('اللون المميز:', 'Brand Accent:')}</span>
                    {BRAND_COLORS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setNewProgram({ ...newProgram, accent_color: c.value })}
                        className={`h-6 w-6 rounded-full border-2 ${
                          newProgram.accent_color === c.value ? 'border-slate-900 scale-110' : 'border-white'
                        }`}
                        style={{ backgroundColor: c.value }}
                        title={c.label}
                      />
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-nile px-4 py-2 text-xs font-semibold text-white hover:bg-nile-dark"
                  >
                    {t('إضافة البرنامج', 'Add Programme')}
                  </button>
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {programs.map((prog) => (
                  <div key={prog.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full me-2"
                          style={{ backgroundColor: prog.accent_color }}
                        />
                        <span className="font-bold text-sm text-nile-dark">
                          {lang === 'ar' ? prog.title_ar : prog.title_en}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteProgram(prog.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-ivory-light flex items-center justify-center">
                      {prog.image_url ? (
                        <img src={resolveMediaUrl(prog.image_url)} alt={prog.title_en} className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-xs text-slate-400">{t('إطار فارغ', 'Empty frame')}</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600">{lang === 'ar' ? prog.summary_ar : prog.summary_en}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-nile-50 px-3 py-1.5 text-xs font-semibold text-nile hover:bg-nile hover:text-white transition-colors">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{prog.image_url ? t('تغيير الصورة', 'Change Photo') : t('رفع صورة', 'Upload Photo')}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handleProgramImageUpload(prog, e.target.files?.[0])}
                        />
                      </label>
                      {prog.image_url && (
                        <button
                          type="button"
                          onClick={() => handleClearProgramImage(prog)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t('تفريغ', 'Clear')}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INITIATIVES */}
          {activeTab === 'initiatives' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {initiatives.map((init) => (
                <div key={init.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-ivory-light flex items-center justify-center">
                    {init.image_url ? (
                      <img src={resolveMediaUrl(init.image_url)} alt={init.title_en} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-xs text-slate-400">{t('إطار فارغ', 'Empty frame')}</span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 text-xs">
                    <input
                      value={init.title_ar}
                      onChange={(e) =>
                        setInitiatives((prev) =>
                          prev.map((i) => (i.id === init.id ? { ...i, title_ar: e.target.value } : i))
                        )
                      }
                      className="rounded-lg border border-slate-300 px-3 py-2 font-bold"
                    />
                    <input
                      value={init.title_en}
                      onChange={(e) =>
                        setInitiatives((prev) =>
                          prev.map((i) => (i.id === init.id ? { ...i, title_en: e.target.value } : i))
                        )
                      }
                      className="rounded-lg border border-slate-300 px-3 py-2 font-semibold"
                    />
                    <textarea
                      rows={3}
                      value={lang === 'ar' ? init.description_ar : init.description_en}
                      onChange={(e) =>
                        setInitiatives((prev) =>
                          prev.map((i) =>
                            i.id === init.id
                              ? { ...i, [lang === 'ar' ? 'description_ar' : 'description_en']: e.target.value }
                              : i
                          )
                        )
                      }
                      className="rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-nile-50 px-3 py-1.5 text-xs font-semibold text-nile">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{init.image_url ? t('تغيير الصورة', 'Change Photo') : t('رفع صورة', 'Upload Photo')}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handleInitiativeImageUpload(init, e.target.files?.[0])}
                        />
                      </label>
                      {init.image_url && (
                        <button
                          type="button"
                          onClick={() => handleClearInitiativeImage(init)}
                          className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                        >
                          {t('تفريغ', 'Clear')}
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSaveInitiative(init)}
                      className="inline-flex items-center gap-1 rounded-lg bg-earth px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{t('حفظ', 'Save')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* NEWS & STORIES */}
          {activeTab === 'posts' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreatePost}
                className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4"
              >
                <h3 className="text-sm font-bold text-nile-dark flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  {t('نشر خبر أو قصة ميدانية جديدة', 'Publish News / Field Story')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  >
                    <option value="news">{t('خبر', 'News')}</option>
                    <option value="story">{t('قصة ميدانية', 'Field Story')}</option>
                    <option value="report">{t('تقرير', 'Report')}</option>
                    <option value="announcement">{t('إعلان', 'Announcement')}</option>
                  </select>
                  <input
                    required
                    value={newPost.title_ar}
                    onChange={(e) => setNewPost({ ...newPost, title_ar: e.target.value })}
                    placeholder={t('العنوان (عربي)', 'Title (Arabic)')}
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <input
                    required
                    value={newPost.title_en}
                    onChange={(e) => setNewPost({ ...newPost, title_en: e.target.value })}
                    placeholder="Title (English)"
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <textarea
                    required
                    rows={3}
                    value={newPost.content_ar}
                    onChange={(e) =>
                      setNewPost({ ...newPost, content_ar: e.target.value, excerpt_ar: e.target.value.slice(0, 160) })
                    }
                    placeholder={t('المحتوى بالعربية...', 'Arabic content...')}
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  />
                  <textarea
                    required
                    rows={3}
                    value={newPost.content_en}
                    onChange={(e) =>
                      setNewPost({ ...newPost, content_en: e.target.value, excerpt_en: e.target.value.slice(0, 160) })
                    }
                    placeholder="English content..."
                    className="rounded-xl border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-ivory-light border border-ivory-dark px-3.5 py-2 text-xs font-semibold text-nile">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{newPost.image_url ? t('تم رفع الصورة', 'Photo Attached') : t('إرفاق صورة (اختياري)', 'Attach Photo (Optional)')}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const url = await uploadFile(file);
                          setNewPost((prev) => ({ ...prev, image_url: url }));
                          showToast(t('تم رفع صورة المنشور', 'Post photo uploaded'));
                        } catch {
                          showToast(t('فشل الرفع', 'Upload failed'), 'error');
                        }
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    className="rounded-xl bg-nile px-5 py-2 text-xs font-semibold text-white hover:bg-nile-dark"
                  >
                    {t('نشر الآن', 'Publish')}
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-16 w-24 rounded-xl overflow-hidden border border-slate-200 bg-ivory-light shrink-0 flex items-center justify-center">
                        {post.image_url ? (
                          <img src={resolveMediaUrl(post.image_url)} alt={post.title_en} className="h-full w-full object-cover" />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-slate-300" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase text-plum">{post.category}</span>
                        <h4 className="text-sm font-bold text-nile-dark truncate">
                          {lang === 'ar' ? post.title_ar : post.title_en}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {lang === 'ar' ? post.excerpt_ar : post.excerpt_en}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-nile-50 px-2.5 py-1.5 text-xs font-semibold text-nile hover:bg-nile hover:text-white">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{t('صورة', 'Photo')}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handlePostImageUpload(post, e.target.files?.[0])}
                        />
                      </label>
                      {post.image_url && (
                        <button
                          type="button"
                          onClick={() => handleClearPostImage(post)}
                          className="rounded-lg bg-ivory-light px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-ivory-dark"
                        >
                          {t('تفريغ', 'Clear')}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REGIONAL STATS */}
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {regionalStats.map((reg) => (
                <div key={reg.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <h3 className="text-base font-bold text-nile-dark">
                    {lang === 'ar' ? reg.region_ar : reg.region_en}
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <label>
                      <span className="block text-slate-500 mb-1">{t('مجموعات مساعدة ذاتية', 'Self-Help Groups')}</span>
                      <input
                        type="number"
                        value={reg.self_help_groups}
                        onChange={(e) =>
                          setRegionalStats((prev) =>
                            prev.map((r) =>
                              r.id === reg.id ? { ...r, self_help_groups: Number(e.target.value) } : r
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </label>
                    <label>
                      <span className="block text-slate-500 mb-1">{t('مجموعات الفتيات', 'Girls Groups')}</span>
                      <input
                        type="number"
                        value={reg.girls_groups}
                        onChange={(e) =>
                          setRegionalStats((prev) =>
                            prev.map((r) =>
                              r.id === reg.id ? { ...r, girls_groups: Number(e.target.value) } : r
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </label>
                    <label>
                      <span className="block text-slate-500 mb-1">{t('التعاونيات', 'Cooperatives')}</span>
                      <input
                        type="number"
                        value={reg.cooperatives ?? ''}
                        onChange={(e) =>
                          setRegionalStats((prev) =>
                            prev.map((r) =>
                              r.id === reg.id
                                ? { ...r, cooperatives: e.target.value === '' ? null : Number(e.target.value) }
                                : r
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </label>
                    <label>
                      <span className="block text-slate-500 mb-1">{t('الإجمالي', 'Total Structures')}</span>
                      <input
                        type="number"
                        value={reg.total_structures}
                        onChange={(e) =>
                          setRegionalStats((prev) =>
                            prev.map((r) =>
                              r.id === reg.id ? { ...r, total_structures: Number(e.target.value) } : r
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSaveRegion(reg)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-nile py-2 text-xs font-semibold text-white hover:bg-nile-dark"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{t('حفظ الأرقام', 'Save Figures')}</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* PARTNERS */}
          {activeTab === 'partners' && (
            <div className="space-y-5">
              <form
                onSubmit={handleCreatePartner}
                className="rounded-2xl bg-white border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-4 gap-3 text-sm"
              >
                <input
                  required
                  value={newPartner.name_ar}
                  onChange={(e) => setNewPartner({ ...newPartner, name_ar: e.target.value })}
                  placeholder={t('اسم الشريك (عربي)', 'Partner Name (Arabic)')}
                  className="rounded-xl border border-slate-300 px-3 py-2"
                />
                <input
                  required
                  value={newPartner.name_en}
                  onChange={(e) => setNewPartner({ ...newPartner, name_en: e.target.value })}
                  placeholder="Partner Name (English)"
                  className="rounded-xl border border-slate-300 px-3 py-2"
                />
                <select
                  value={newPartner.category}
                  onChange={(e) => setNewPartner({ ...newPartner, category: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2"
                >
                  <option value="funding">{t('تمويل', 'Funding')}</option>
                  <option value="implementation">{t('تنفيذ', 'Implementation')}</option>
                  <option value="solidarity">{t('تضامن', 'Solidarity')}</option>
                </select>
                <button
                  type="submit"
                  className="rounded-xl bg-nile px-4 py-2 text-xs font-semibold text-white hover:bg-nile-dark"
                >
                  {t('إضافة شريك', 'Add Partner')}
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {partners.map((pt) => (
                  <div
                    key={pt.id}
                    className="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-bold text-nile-dark">
                        {lang === 'ar' ? pt.name_ar : pt.name_en}
                      </div>
                      <div className="text-[11px] text-slate-500">{pt.category}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeletePartner(pt.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MESSAGES INBOX */}
          {activeTab === 'messages' && (
            <div className="space-y-3">
              {messages.length === 0 ? (
                <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                  {t('لا توجد رسائل واردة بعد.', 'No contact messages yet.')}
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-bold text-sm text-nile-dark">{msg.full_name}</span>
                        <span className="mx-2 text-xs text-slate-400">·</span>
                        <span className="text-xs text-slate-600" dir="ltr">
                          {msg.email}
                        </span>
                        {msg.phone && (
                          <span className="ms-2 text-xs text-slate-500" dir="ltr">
                            ({msg.phone})
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={msg.status}
                          onChange={(e) => handleUpdateMessageStatus(msg, e.target.value)}
                          className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs"
                        >
                          <option value="unread">{t('غير مقروءة', 'Unread')}</option>
                          <option value="read">{t('مقروءة', 'Read')}</option>
                          <option value="replied">{t('تم الرد', 'Replied')}</option>
                          <option value="archived">{t('مؤرشفة', 'Archived')}</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-plum">{msg.subject}</div>
                    <p className="text-sm text-slate-700 whitespace-pre-line">{msg.message}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* SITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-4">
              {settings.map((item) => (
                <div key={item.id || item.key} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-nile">{item.key}</span>
                    <button
                      type="button"
                      onClick={() => handleSaveSetting(item)}
                      className="inline-flex items-center gap-1 rounded-lg bg-nile px-3 py-1.5 text-xs font-semibold text-white hover:bg-nile-dark"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{t('حفظ', 'Save')}</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-slate-500 mb-1">{t('النص بالعربية', 'Arabic Value')}</label>
                      <textarea
                        rows={2}
                        value={item.value_ar || ''}
                        onChange={(e) =>
                          setSettings((prev) =>
                            prev.map((s) => (s.key === item.key ? { ...s, value_ar: e.target.value } : s))
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">English Value</label>
                      <textarea
                        rows={2}
                        value={item.value_en || ''}
                        onChange={(e) =>
                          setSettings((prev) =>
                            prev.map((s) => (s.key === item.key ? { ...s, value_en: e.target.value } : s))
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
