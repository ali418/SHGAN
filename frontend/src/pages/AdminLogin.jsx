import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Globe, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const { lang, isRtl, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@shgan.org');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.error ||
          t('فشل تسجيل الدخول. تأكد من البريد وكلمة المرور وتشغيل الخادم.', 'Login failed. Please check credentials and ensure the API server is running.')
      );
    } finally {
      setLoading(false);
    }
  };

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-ivory-light flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-nile hover:underline"
          >
            <BackIcon className="h-4 w-4" />
            <span>{t('العودة للموقع الرئيسي', 'Back to Website')}</span>
          </Link>
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-xl border border-nile/20 bg-white px-3 py-1.5 text-xs font-semibold text-nile hover:bg-nile hover:text-white transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-xl shadow-nile/10 border border-ivory-dark">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="h-20 w-20 rounded-2xl bg-white p-1.5 border border-ivory-dark shadow-xs mb-3">
              <img src="/logo-shgan.png" alt="SHGAN" className="h-full w-full object-contain" />
            </div>
            <h1 className="text-xl font-bold text-nile-dark">
              {t('لوحة تحكم منظمة شجن', 'SHGAN Admin Dashboard')}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {t('إدارة المحتوى، إطارات الصور، البرامج والرسائل', 'Manage bilingual content, photo frames, programmes & inbox')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-nile-dark mb-1.5">
                {t('البريد الإلكتروني', 'Email Address')}
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute top-3 start-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 ps-10 pe-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-nile-dark mb-1.5">
                {t('كلمة المرور', 'Password')}
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute top-3 start-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 ps-10 pe-4 py-2.5 text-sm focus:border-nile focus:outline-none focus:ring-2 focus:ring-nile/15"
                  dir="ltr"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-nile py-3 text-sm font-semibold text-white hover:bg-nile-dark disabled:opacity-60 transition-colors shadow-sm"
            >
              {loading ? t('جارٍ الدخول...', 'Signing in...') : t('تسجيل الدخول', 'Sign In')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
