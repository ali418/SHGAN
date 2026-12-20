import React from 'react';
import { Camera, ImagePlus, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { resolveMediaUrl } from '../services/api';

const aspectClasses = {
  '16:10': 'aspect-[16/10]',
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '3:2': 'aspect-[3/2]',
  '1:1': 'aspect-square',
};

/**
 * Signature SHGAN PhotoFrame component.
 * Displays a refined, empty architectural frame when no photo is uploaded yet,
 * and seamlessly renders the real field photo once uploaded via the Admin Dashboard.
 */
export default function PhotoFrame({
  imageUrl,
  alt,
  title,
  hint,
  aspectRatio = '4:3',
  accentColor = '#164473',
  consentVerified = false,
  compact = false,
  className = '',
}) {
  const { t } = useLanguage();
  const resolved = resolveMediaUrl(imageUrl);
  const ratioClass = aspectClasses[aspectRatio] || 'aspect-[4/3]';

  if (resolved) {
    return (
      <figure className={`group relative overflow-hidden rounded-2xl bg-ivory-light border border-ivory-dark/70 shadow-sm ${className}`}>
        <div className={`relative w-full ${ratioClass} overflow-hidden bg-nile-50`}>
          <img
            src={resolved}
            alt={alt || title || 'SHGAN'}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {consentVerified && (
            <span
              className="absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-nile shadow-sm backdrop-blur-sm"
              title={t('تم التحقق من موافقة التصوير والحماية', 'Informed consent verified')}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-earth" />
              {t('موثّق أخلاقياً', 'Consent Verified')}
            </span>
          )}
        </div>
        {title && !compact && (
          <figcaption className="px-4 py-3 text-sm font-medium text-nile-dark bg-white border-t border-ivory-dark/50">
            {title}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-dashed border-nile/25 bg-ivory-light/90 shgan-frame-grid ${ratioClass} flex flex-col items-center justify-center text-center p-5 transition-colors hover:border-nile/45 ${className}`}
    >
      {/* Subtle architectural corner marks */}
      <span
        className="pointer-events-none absolute top-3 start-3 h-4 w-4 border-t-2 border-s-2 rounded-ts-sm opacity-60"
        style={{ borderColor: accentColor }}
      />
      <span
        className="pointer-events-none absolute top-3 end-3 h-4 w-4 border-t-2 border-e-2 rounded-te-sm opacity-60"
        style={{ borderColor: accentColor }}
      />
      <span
        className="pointer-events-none absolute bottom-3 start-3 h-4 w-4 border-b-2 border-s-2 rounded-bs-sm opacity-60"
        style={{ borderColor: accentColor }}
      />
      <span
        className="pointer-events-none absolute bottom-3 end-3 h-4 w-4 border-b-2 border-e-2 rounded-be-sm opacity-60"
        style={{ borderColor: accentColor }}
      />

      {/* Aspect ratio tag */}
      <span className="absolute top-3.5 inset-x-0 mx-auto w-fit rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-nile/70 border border-nile/10">
        {t('إطار صورة جاهز', 'Photo Frame')} · {aspectRatio}
      </span>

      <div
        className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm border border-nile/10"
        style={{ color: accentColor }}
      >
        {compact ? <Camera className="h-5 w-5" /> : <ImagePlus className="h-6 w-6" />}
      </div>

      {title && (
        <p className={`font-semibold text-nile-dark ${compact ? 'text-xs' : 'text-sm'} max-w-[260px]`}>
          {title}
        </p>
      )}

      {!compact && (
        <p className="mt-1.5 text-xs text-slate-500 max-w-[280px] leading-relaxed">
          {hint ||
            t(
              'مساحة محجوزة للصورة الميدانية — يمكن رفعها مباشرة من لوحة التحكم',
              'Reserved field photo frame — upload anytime from the Admin Dashboard'
            )}
        </p>
      )}
    </div>
  );
}
