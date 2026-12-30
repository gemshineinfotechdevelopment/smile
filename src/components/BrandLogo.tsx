import type { CSSProperties, SyntheticEvent } from 'react';
import defaultLogoImg from '../assets/smile-logo.jpg';
import { useSiteData, type LogoSettingsData } from '../context/SiteDataContext';

const SHAPE_CLASS: Record<LogoSettingsData['shape'], string> = {
  circle: 'rounded-full',
  rounded: 'rounded-xl',
  square: 'rounded-none',
};

export default function BrandLogo({
  alt = 'Smile Wellness Center',
  className = '',
  sizePx,
  overrideLogo,
  borderClassName = 'border-2 border-gold-500/60',
  mobileScale = 0.82,
}: {
  alt?: string;
  className?: string;
  /** Optional explicit base pixel size (defaults to saved admin logo.size). */
  sizePx?: number;
  /** Optional live preview logo config (used inside Admin Settings). */
  overrideLogo?: LogoSettingsData;
  borderClassName?: string;
  /** Scale factor applied via CSS clamp on narrow viewports. */
  mobileScale?: number;
}) {
  const { clinicInfo } = useSiteData();
  const logo = overrideLogo ?? clinicInfo.logo;
  const src = logo.url?.trim() || defaultLogoImg;
  const baseSize = Math.min(80, Math.max(32, Number(sizePx ?? logo.size) || 48));
  const minMobileSize = Math.max(32, Math.round(baseSize * mobileScale));

  const style: CSSProperties = {
    width: `clamp(${minMobileSize}px, 10vw, ${baseSize}px)`,
    height: `clamp(${minMobileSize}px, 10vw, ${baseSize}px)`,
    minWidth: `${minMobileSize}px`,
    minHeight: `${minMobileSize}px`,
  };

  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = defaultLogoImg;
  };

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      onError={handleError}
      className={`block shrink-0 object-cover shadow-sm ${SHAPE_CLASS[logo.shape]} ${
        logo.showBorder ? borderClassName : ''
      } ${className}`}
    />
  );
}
