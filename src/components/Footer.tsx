import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

export default function Footer() {
  const { lang, t } = useLanguage();
  const { clinicInfo } = useSiteData();

  return (
    <footer className="border-t border-gold-500/30 bg-forest-950 text-cream-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo
              alt="Smile Wellness Center"
              sizePx={Math.max(48, Math.min(72, clinicInfo.logo.size + 8))}
              borderClassName="border-2 border-gold-400"
            />
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                {t(clinicInfo.name)}
              </h3>
              <p className="text-xs font-medium tracking-wider text-gold-400 uppercase">
                {t(clinicInfo.motto)}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream-100/80">
            {t(clinicInfo.tagline)}
          </p>
          <p className="mt-2 text-xs text-gold-400/90">
            {t(clinicInfo.secondaryTagline)}
          </p>
        </div>

        {/* Pages */}
        <div>
          <h4 className="font-display text-base font-semibold text-gold-400">
            {lang === 'en' ? 'Explore' : 'பக்கங்கள்'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-100/85">
            <li>
              <Link to="/" className="transition hover:text-gold-400">
                {lang === 'en' ? 'Home' : 'முகப்பு'}
              </Link>
            </li>
            <li>
              <Link to="/therapies" className="transition hover:text-gold-400">
                {lang === 'en' ? 'Our Therapies' : 'சிகிச்சை முறைகள்'}
              </Link>
            </li>
            <li>
              <Link to="/conditions" className="transition hover:text-gold-400">
                {lang === 'en' ? 'Pain Conditions' : 'வலிகள் & தீர்வுகள்'}
              </Link>
            </li>
            <li>
              <Link to="/programs" className="transition hover:text-gold-400">
                {lang === 'en' ? 'Wellness Programs' : 'நலத் திட்டங்கள்'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Clinic Links */}
        <div>
          <h4 className="font-display text-base font-semibold text-gold-400">
            {lang === 'en' ? 'Clinic' : 'மையம்'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-100/85">
            <li>
              <Link to="/about" className="transition hover:text-gold-400">
                {lang === 'en' ? 'About Smile Wellness' : 'எங்களைப் பற்றி'}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-gold-400">
                {lang === 'en' ? 'Contact & Location' : 'தொடர்பு மற்றும் முகவரி'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display text-base font-semibold text-gold-400">
            {lang === 'en' ? 'Visit Us' : 'முகவரி & தொடர்பு'}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-cream-100/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>{t(clinicInfo.address)}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold-400" />
              <a href={clinicInfo.phoneHref} className="font-semibold text-white hover:text-gold-400">
                {clinicInfo.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span className="text-xs leading-relaxed">{t(clinicInfo.hours)}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-cream-100/60">
        © {new Date().getFullYear()} {t(clinicInfo.name)} • Sivakasi.{' '}
        {lang === 'en' ? 'All rights reserved.' : 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'}
      </div>
    </footer>
  );
}
