import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import chiropracticImg from '../assets/therapy-chiropractic.jpg';
import type { BiText } from './LanguageContext';
import { CLINIC_INFO, WHY_CHOOSE_US } from '../data/clinicData';
import {
  PAIN_CONDITIONS,
  type ConditionCategory,
} from '../data/conditionsData';
import { WELLNESS_PROGRAMS } from '../data/programsData';
import {
  THERAPIES,
  THERAPY_IMAGE_PRESETS,
  type Therapy,
} from '../data/therapiesData';

export interface ManagedTherapy extends Therapy {
  imageKey?: string;
  imageUrl?: string;
}

export interface ManagedCondition {
  id: string;
  order: number;
  name: BiText;
  category: ConditionCategory;
  recommendedTherapies: string[];
}

export interface ManagedProgram {
  id: string;
  slug: string;
  title: BiText;
  subtitle: BiText;
  focusAreas: BiText[];
  includedTherapies: string[];
  recommendedFor: BiText;
}

export interface AboutValueItem {
  title: BiText;
  desc: BiText;
}

export interface WhyChooseItem {
  title: BiText;
  description: BiText;
}

export interface AboutContentData {
  badge: BiText;
  introParagraph1: BiText;
  introParagraph2: BiText;
  sanctuaryQuote: BiText;
  values: AboutValueItem[];
  whyChooseUs: WhyChooseItem[];
}

export interface LogoSettingsData {
  url: string;
  size: number;
  shape: 'circle' | 'rounded' | 'square';
  showBorder: boolean;
}

export interface ClinicSettingsData {
  name: BiText;
  motto: BiText;
  tagline: BiText;
  secondaryTagline: BiText;
  address: BiText;
  phoneDisplay: string;
  whatsappNumber: string;
  hours: BiText;
  logo?: LogoSettingsData;
  about?: AboutContentData;
}

export interface LiveClinicInfo extends ClinicSettingsData {
  logo: LogoSettingsData;
  phoneHref: string;
  whatsappHref: string;
}

export interface TherapyInput {
  slug?: string;
  imageKey: string;
  imageUrl?: string;
  name: BiText;
  badge?: BiText;
  shortDesc: BiText;
  whatIsIt: BiText;
  benefits: BiText[];
  suitableFor: BiText[];
  helpsWith: BiText[];
  priorBookingRequired?: boolean;
  highlight?: boolean;
}

export interface ConditionInput {
  order?: number;
  name: BiText;
  category: ConditionCategory;
  recommendedTherapies: string[];
}

export interface ProgramInput {
  slug?: string;
  title: BiText;
  subtitle: BiText;
  focusAreas: BiText[];
  includedTherapies: string[];
  recommendedFor: BiText;
}

interface SiteDataContextValue {
  therapies: ManagedTherapy[];
  conditions: ManagedCondition[];
  programs: ManagedProgram[];
  about: AboutContentData;
  clinicInfo: LiveClinicInfo;
  dbConnected: boolean;
  refreshSiteData: () => Promise<void>;
  addTherapy: (
    input: TherapyInput,
    authHeaders: Record<string, string>
  ) => Promise<{ savedTo: 'database' | 'local'; therapy: ManagedTherapy }>;
  updateTherapy: (
    id: string,
    input: Partial<TherapyInput>,
    authHeaders: Record<string, string>
  ) => Promise<{ savedTo: 'database' | 'local' }>;
  deleteTherapy: (
    id: string,
    authHeaders: Record<string, string>
  ) => Promise<{ savedTo: 'database' | 'local' }>;
  addCondition: (
    input: ConditionInput,
    authHeaders: Record<string, string>
  ) => Promise<{ condition: ManagedCondition }>;
  updateCondition: (
    id: string,
    input: Partial<ConditionInput>,
    authHeaders: Record<string, string>
  ) => Promise<void>;
  deleteCondition: (
    id: string,
    authHeaders: Record<string, string>
  ) => Promise<void>;
  addProgram: (
    input: ProgramInput,
    authHeaders: Record<string, string>
  ) => Promise<{ program: ManagedProgram }>;
  updateProgram: (
    slug: string,
    input: Partial<ProgramInput>,
    authHeaders: Record<string, string>
  ) => Promise<void>;
  deleteProgram: (
    slug: string,
    authHeaders: Record<string, string>
  ) => Promise<void>;
  saveSettings: (
    input: ClinicSettingsData,
    authHeaders: Record<string, string>
  ) => Promise<{ savedTo: 'database' | 'local' }>;
  saveAbout: (
    aboutData: AboutContentData,
    authHeaders: Record<string, string>
  ) => Promise<{ savedTo: 'database' | 'local' }>;
}

const LOCAL_THERAPIES_KEY = 'smile_local_therapies_v1';
const LOCAL_SETTINGS_KEY = 'smile_local_settings_v1';

// eslint-disable-next-line react-refresh/only-export-components
export const DEFAULT_LOGO_SETTINGS: LogoSettingsData = {
  url: '',
  size: 48,
  shape: 'circle',
  showBorder: true,
};

const DEFAULT_ABOUT_CONTENT: AboutContentData = {
  badge: { en: 'About Smile Wellness Center', ta: 'Smile Wellness Center பற்றி' },
  introParagraph1: {
    en: 'Located in Solai Colony, Sivakasi, Smile Wellness Center is dedicated to helping individuals and families overcome chronic pain, nerve compression, stress, and mobility limitations without relying on heavy medications or invasive procedures.',
    ta: 'சிவகாசி சோலை காலனியில் அமைந்துள்ள Smile Wellness Center, மருந்துகள் மற்றும் அறுவை சிகிச்சைகள் இன்றி நாள்பட்ட வலிகள், நரம்பு அழுத்தம், மன அழுத்தம் மற்றும் உடல் இயக்கச் சிரமங்களிலிருந்து விடுபட உதவும் இயற்கை நல மையமாகும்.',
  },
  introParagraph2: {
    en: 'We are proud to bring Sivakasi’s first specialized Chiropractic Therapy alongside ancient royal Tamil Raja Varma, Acupuncture, Scalp Acupuncture, Foot Reflexology, Cupping, and Sujok Six Ki under one caring roof.',
    ta: 'சிவகாசியில் முதல்முறையாக கைரோபிராக்டிக் தெரபியுடன், பாரம்பரிய ராஜ வர்ம சிகிச்சை, அக்குபஞ்சர், ஸ்கால்ப் அக்குபஞ்சர், பாத அழுத்த சிகிச்சை, கப்பிங் மற்றும் சுஜோக் சிக்ஸ் கி ஆகியவற்றை ஒரே இடத்தில் வழங்குகிறோம்.',
  },
  sanctuaryQuote: {
    en: 'Your Health Is Our Primary Goal',
    ta: 'உங்கள் ஆரோக்கியமே எங்கள் முதன்மை குறிக்கோள்',
  },
  values: [
    {
      title: { en: 'Safe & Natural Care', ta: 'பாதுகாப்பான இயற்கை சிகிச்சை' },
      desc: {
        en: 'Suitable across age groups — from working adults to senior citizens and diabetic patients.',
        ta: 'பணியாளர்கள் முதல் மூத்தவர்கள் மற்றும் நீரிழிவு நோயாளிகள் வரை அனைவருக்கும் பாதுகாப்பானது.',
      },
    },
    {
      title: { en: 'Ancient + Modern Synergy', ta: 'பாரம்பரியமும் நவீனமும்' },
      desc: {
        en: 'Royal Raja Varma & Reflexology paired with modern spinal alignment and Scalp Acupuncture.',
        ta: 'மன்னர்கள் பயன்படுத்திய வர்ம மருத்துவமும் நவீன முதுகுத்தண்டு சீரமைப்பும் இணைந்த சிகிச்சை.',
      },
    },
    {
      title: { en: 'Root-Cause Relief', ta: 'மூல காரணத்திற்குத் தீர்வு' },
      desc: {
        en: 'We focus on nervous system balance, circulation, posture, and quality sleep — not temporary masking.',
        ta: 'தற்காலிக நிவாரணமல்லாது நரம்பு சமநிலை, இரத்த ஓட்டம் மற்றும் நல்ல தூக்கத்தை உறுதி செய்கிறோம்.',
      },
    },
  ],
  whyChooseUs: WHY_CHOOSE_US,
};

const DEFAULT_SETTINGS: ClinicSettingsData = {
  name: CLINIC_INFO.name,
  motto: CLINIC_INFO.motto,
  tagline: CLINIC_INFO.tagline,
  secondaryTagline: CLINIC_INFO.secondaryTagline,
  address: CLINIC_INFO.address,
  phoneDisplay: CLINIC_INFO.phoneDisplay,
  whatsappNumber: '919087908081',
  hours: CLINIC_INFO.hours,
  logo: DEFAULT_LOGO_SETTINGS,
  about: DEFAULT_ABOUT_CONTENT,
};

function resolveImage(imageKey?: string, imageUrl?: string): string {
  if (imageUrl && imageUrl.trim()) return imageUrl.trim();
  const found = THERAPY_IMAGE_PRESETS.find((p) => p.key === imageKey);
  return found ? found.src : chiropracticImg;
}

function normalizeServerTherapy(raw: Record<string, unknown>): ManagedTherapy {
  const id = String(raw.slug || raw.id || raw._id || '');
  const imageKey = typeof raw.imageKey === 'string' ? raw.imageKey : id;
  const imageUrl = typeof raw.imageUrl === 'string' ? raw.imageUrl : '';
  return {
    id,
    imageKey,
    imageUrl,
    image: resolveImage(imageKey, imageUrl),
    name: (raw.name as BiText) || { en: id, ta: id },
    badge:
      raw.badge && ((raw.badge as BiText).en || (raw.badge as BiText).ta)
        ? (raw.badge as BiText)
        : undefined,
    shortDesc: (raw.shortDesc as BiText) || { en: '', ta: '' },
    whatIsIt: (raw.whatIsIt as BiText) || (raw.shortDesc as BiText) || { en: '', ta: '' },
    benefits: Array.isArray(raw.benefits) ? (raw.benefits as BiText[]) : [],
    suitableFor: Array.isArray(raw.suitableFor) ? (raw.suitableFor as BiText[]) : [],
    helpsWith: Array.isArray(raw.helpsWith) ? (raw.helpsWith as BiText[]) : [],
    priorBookingRequired: Boolean(raw.priorBookingRequired),
    highlight: Boolean(raw.highlight),
  };
}

function normalizeServerCondition(raw: Record<string, unknown>, idx: number): ManagedCondition {
  return {
    id: String(raw._id || raw.id || idx + 1),
    order: typeof raw.order === 'number' && !Number.isNaN(raw.order) ? raw.order : idx + 1,
    name: (raw.name as BiText) || { en: '', ta: '' },
    category: (raw.category as ConditionCategory) || 'spine',
    recommendedTherapies: Array.isArray(raw.recommendedTherapies)
      ? (raw.recommendedTherapies as string[])
      : [],
  };
}

function normalizeServerProgram(raw: Record<string, unknown>): ManagedProgram {
  const slug = String(raw.slug || raw.id || raw._id || '');
  return {
    id: slug,
    slug,
    title: (raw.title as BiText) || { en: slug, ta: slug },
    subtitle: (raw.subtitle as BiText) || { en: '', ta: '' },
    focusAreas: Array.isArray(raw.focusAreas) ? (raw.focusAreas as BiText[]) : [],
    includedTherapies: Array.isArray(raw.includedTherapies)
      ? (raw.includedTherapies as string[])
      : [],
    recommendedFor: (raw.recommendedFor as BiText) || { en: '', ta: '' },
  };
}

function getInitialTherapies(): ManagedTherapy[] {
  try {
    const cached = localStorage.getItem(LOCAL_THERAPIES_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as Array<Record<string, unknown>>;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(normalizeServerTherapy);
      }
    }
  } catch {
    // ignore storage read error
  }
  return THERAPIES.map((t) => ({ ...t, imageKey: t.id }));
}

function getInitialConditions(): ManagedCondition[] {
  return PAIN_CONDITIONS.map((c) => ({
    id: String(c.id),
    order: c.id,
    name: c.name,
    category: c.category,
    recommendedTherapies: c.recommendedTherapies,
  }));
}

function getInitialPrograms(): ManagedProgram[] {
  return WELLNESS_PROGRAMS.map((p) => ({
    id: p.id,
    slug: p.id,
    title: p.title,
    subtitle: p.subtitle,
    focusAreas: p.focusAreas,
    includedTherapies: p.includedTherapies,
    recommendedFor: p.recommendedFor,
  }));
}

function getInitialSettings(): ClinicSettingsData {
  try {
    const cached = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (cached) {
      return { ...DEFAULT_SETTINGS, ...(JSON.parse(cached) as Partial<ClinicSettingsData>) };
    }
  } catch {
    // ignore storage read error
  }
  return DEFAULT_SETTINGS;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [therapies, setTherapies] = useState<ManagedTherapy[]>(getInitialTherapies);
  const [conditions, setConditions] = useState<ManagedCondition[]>(getInitialConditions);
  const [programs, setPrograms] = useState<ManagedProgram[]>(getInitialPrograms);
  const [settings, setSettings] = useState<ClinicSettingsData>(getInitialSettings);
  const [dbConnected, setDbConnected] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const applyResponses = useCallback(
    async (
      tRes: Response,
      cRes: Response,
      pRes: Response,
      sRes: Response,
      isCancelled: () => boolean = () => false
    ) => {
      if (tRes.ok) {
        const tData = await tRes.json();
        if (!isCancelled() && tData.source === 'database' && Array.isArray(tData.therapies)) {
          setDbConnected(true);
          setTherapies(tData.therapies.map(normalizeServerTherapy));
        } else if (!isCancelled()) {
          setDbConnected(false);
        }
      }

      if (cRes.ok) {
        const cData = await cRes.json();
        if (!isCancelled() && Array.isArray(cData.conditions)) {
          setConditions(
            cData.conditions.map((item: Record<string, unknown>, i: number) =>
              normalizeServerCondition(item, i)
            )
          );
        }
      }

      if (pRes.ok) {
        const pData = await pRes.json();
        if (!isCancelled() && Array.isArray(pData.programs)) {
          setPrograms(pData.programs.map(normalizeServerProgram));
        }
      }

      if (sRes.ok) {
        const sData = await sRes.json();
        if (!isCancelled() && sData.source === 'database' && sData.settings) {
          setSettings({ ...DEFAULT_SETTINGS, ...sData.settings });
        }
      }
    },
    []
  );

  const refreshSiteData = useCallback(async () => {
    try {
      const [tRes, cRes, pRes, sRes] = await Promise.all([
        fetch(`${apiUrl}/therapies`),
        fetch(`${apiUrl}/conditions`),
        fetch(`${apiUrl}/programs`),
        fetch(`${apiUrl}/settings`),
      ]);
      await applyResponses(tRes, cRes, pRes, sRes);
    } catch {
      setDbConnected(false);
    }
  }, [apiUrl, applyResponses]);

  useEffect(() => {
    let cancelled = false;
    async function loadInitial() {
      try {
        const [tRes, cRes, pRes, sRes] = await Promise.all([
          fetch(`${apiUrl}/therapies`),
          fetch(`${apiUrl}/conditions`),
          fetch(`${apiUrl}/programs`),
          fetch(`${apiUrl}/settings`),
        ]);
        if (cancelled) return;
        await applyResponses(tRes, cRes, pRes, sRes, () => cancelled);
      } catch {
        if (!cancelled) setDbConnected(false);
      }
    }
    void loadInitial();
    return () => {
      cancelled = true;
    };
  }, [apiUrl, applyResponses]);

  // --- Therapies CRUD ---
  const addTherapy = useCallback(
    async (input: TherapyInput, authHeaders: Record<string, string>) => {
      const slugBase = (input.slug || input.name.en)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      try {
        const res = await fetch(`${apiUrl}/therapies`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify(input),
        });
        if (res.status === 401) throw new Error('Unauthorized: invalid admin credentials.');
        if (res.ok) {
          const data = await res.json();
          const created = normalizeServerTherapy(data.therapy);
          setTherapies((prev) => [...prev, created]);
          setDbConnected(true);
          return { savedTo: 'database' as const, therapy: created };
        }
      } catch (err) {
        if (err instanceof Error && err.message === 'Unauthorized: invalid admin credentials.') {
          throw err;
        }
      }

      const localTherapy: ManagedTherapy = {
        id: slugBase || `therapy-${Date.now()}`,
        imageKey: input.imageKey,
        imageUrl: input.imageUrl || '',
        image: resolveImage(input.imageKey, input.imageUrl),
        name: input.name,
        badge: input.badge?.en ? input.badge : undefined,
        shortDesc: input.shortDesc,
        whatIsIt: input.whatIsIt,
        benefits: input.benefits,
        suitableFor: input.suitableFor,
        helpsWith: input.helpsWith,
        priorBookingRequired: Boolean(input.priorBookingRequired),
        highlight: Boolean(input.highlight),
      };
      setTherapies((prev) => {
        const next = [...prev, localTherapy];
        localStorage.setItem(
          LOCAL_THERAPIES_KEY,
          JSON.stringify(next.map((item) => ({ ...item, slug: item.id })))
        );
        return next;
      });
      return { savedTo: 'local' as const, therapy: localTherapy };
    },
    [apiUrl]
  );

  const updateTherapy = useCallback(
    async (id: string, input: Partial<TherapyInput>, authHeaders: Record<string, string>) => {
      try {
        const res = await fetch(`${apiUrl}/therapies/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify(input),
        });
        if (res.status === 401) throw new Error('Unauthorized: invalid admin credentials.');
        if (res.ok) {
          const data = await res.json();
          const updated = normalizeServerTherapy(data.therapy);
          setTherapies((prev) => prev.map((t) => (t.id === id ? updated : t)));
          return { savedTo: 'database' as const };
        }
      } catch (err) {
        if (err instanceof Error && err.message === 'Unauthorized: invalid admin credentials.') {
          throw err;
        }
      }

      setTherapies((prev) => {
        const next = prev.map((t) =>
          t.id === id
            ? {
                ...t,
                ...input,
                image: resolveImage(input.imageKey ?? t.imageKey, input.imageUrl ?? t.imageUrl),
              }
            : t
        );
        localStorage.setItem(
          LOCAL_THERAPIES_KEY,
          JSON.stringify(next.map((item) => ({ ...item, slug: item.id })))
        );
        return next;
      });
      return { savedTo: 'local' as const };
    },
    [apiUrl]
  );

  const deleteTherapy = useCallback(
    async (id: string, authHeaders: Record<string, string>) => {
      try {
        const res = await fetch(`${apiUrl}/therapies/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: authHeaders,
        });
        if (res.status === 401) throw new Error('Unauthorized: invalid admin credentials.');
        if (res.ok) {
          setTherapies((prev) => prev.filter((t) => t.id !== id));
          return { savedTo: 'database' as const };
        }
      } catch (err) {
        if (err instanceof Error && err.message === 'Unauthorized: invalid admin credentials.') {
          throw err;
        }
      }

      setTherapies((prev) => {
        const next = prev.filter((t) => t.id !== id);
        localStorage.setItem(
          LOCAL_THERAPIES_KEY,
          JSON.stringify(next.map((item) => ({ ...item, slug: item.id })))
        );
        return next;
      });
      return { savedTo: 'local' as const };
    },
    [apiUrl]
  );

  // --- Conditions CRUD (MongoDB strict) ---
  const addCondition = useCallback(
    async (input: ConditionInput, authHeaders: Record<string, string>) => {
      const res = await fetch(`${apiUrl}/conditions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(input),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to add condition.');
      const created = normalizeServerCondition(data.condition, conditions.length);
      setConditions((prev) => [...prev, created].sort((a, b) => a.order - b.order));
      return { condition: created };
    },
    [apiUrl, conditions.length]
  );

  const updateCondition = useCallback(
    async (id: string, input: Partial<ConditionInput>, authHeaders: Record<string, string>) => {
      const res = await fetch(`${apiUrl}/conditions/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(input),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to update condition.');
      const updated = normalizeServerCondition(data.condition, 0);
      setConditions((prev) =>
        prev.map((c) => (c.id === id ? updated : c)).sort((a, b) => a.order - b.order)
      );
    },
    [apiUrl]
  );

  const deleteCondition = useCallback(
    async (id: string, authHeaders: Record<string, string>) => {
      const res = await fetch(`${apiUrl}/conditions/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to delete condition.');
      setConditions((prev) => prev.filter((c) => c.id !== id));
    },
    [apiUrl]
  );

  // --- Programs CRUD (MongoDB strict) ---
  const addProgram = useCallback(
    async (input: ProgramInput, authHeaders: Record<string, string>) => {
      const res = await fetch(`${apiUrl}/programs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(input),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to add program.');
      const created = normalizeServerProgram(data.program);
      setPrograms((prev) => [...prev, created]);
      return { program: created };
    },
    [apiUrl]
  );

  const updateProgram = useCallback(
    async (slug: string, input: Partial<ProgramInput>, authHeaders: Record<string, string>) => {
      const res = await fetch(`${apiUrl}/programs/${encodeURIComponent(slug)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(input),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to update program.');
      const updated = normalizeServerProgram(data.program);
      setPrograms((prev) => prev.map((p) => (p.slug === slug ? updated : p)));
    },
    [apiUrl]
  );

  const deleteProgram = useCallback(
    async (slug: string, authHeaders: Record<string, string>) => {
      const res = await fetch(`${apiUrl}/programs/${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: authHeaders,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to delete program.');
      setPrograms((prev) => prev.filter((p) => p.slug !== slug));
    },
    [apiUrl]
  );

  // --- Settings & About ---
  const saveSettings = useCallback(
    async (input: ClinicSettingsData, authHeaders: Record<string, string>) => {
      const payload: ClinicSettingsData = {
        ...input,
        about: input.about ?? settings.about ?? DEFAULT_ABOUT_CONTENT,
      };
      try {
        const res = await fetch(`${apiUrl}/settings`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify(payload),
        });
        if (res.status === 401) throw new Error('Unauthorized: invalid admin credentials.');
        if (res.ok) {
          const data = await res.json();
          setSettings({ ...DEFAULT_SETTINGS, ...data.settings });
          setDbConnected(true);
          return { savedTo: 'database' as const };
        }
      } catch (err) {
        if (err instanceof Error && err.message === 'Unauthorized: invalid admin credentials.') {
          throw err;
        }
      }

      setSettings(payload);
      localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(payload));
      return { savedTo: 'local' as const };
    },
    [apiUrl, settings.about]
  );

  const saveAbout = useCallback(
    async (aboutData: AboutContentData, authHeaders: Record<string, string>) => {
      const payload: ClinicSettingsData = {
        name: settings.name,
        motto: settings.motto,
        tagline: settings.tagline,
        secondaryTagline: settings.secondaryTagline,
        address: settings.address,
        phoneDisplay: settings.phoneDisplay,
        whatsappNumber: settings.whatsappNumber,
        hours: settings.hours,
        logo: settings.logo,
        about: aboutData,
      };
      return saveSettings(payload, authHeaders);
    },
    [saveSettings, settings]
  );

  const about = useMemo<AboutContentData>(() => {
    const raw = settings.about;
    if (!raw) return DEFAULT_ABOUT_CONTENT;
    return {
      badge: raw.badge?.en ? raw.badge : DEFAULT_ABOUT_CONTENT.badge,
      introParagraph1: raw.introParagraph1?.en
        ? raw.introParagraph1
        : DEFAULT_ABOUT_CONTENT.introParagraph1,
      introParagraph2: raw.introParagraph2?.en
        ? raw.introParagraph2
        : DEFAULT_ABOUT_CONTENT.introParagraph2,
      sanctuaryQuote: raw.sanctuaryQuote?.en
        ? raw.sanctuaryQuote
        : DEFAULT_ABOUT_CONTENT.sanctuaryQuote,
      values:
        Array.isArray(raw.values) && raw.values.length > 0
          ? raw.values
          : DEFAULT_ABOUT_CONTENT.values,
      whyChooseUs:
        Array.isArray(raw.whyChooseUs) && raw.whyChooseUs.length > 0
          ? raw.whyChooseUs
          : DEFAULT_ABOUT_CONTENT.whyChooseUs,
    };
  }, [settings.about]);

  const clinicInfo = useMemo<LiveClinicInfo>(() => {
    const cleanPhone = settings.phoneDisplay.replace(/\s+/g, '');
    const cleanWhatsapp = settings.whatsappNumber.replace(/[^0-9]/g, '');
    const rawLogo = settings.logo;
    const resolvedLogo: LogoSettingsData = {
      url: typeof rawLogo?.url === 'string' ? rawLogo.url : '',
      size:
        typeof rawLogo?.size === 'number' && !Number.isNaN(rawLogo.size)
          ? Math.min(80, Math.max(32, rawLogo.size))
          : DEFAULT_LOGO_SETTINGS.size,
      shape:
        rawLogo?.shape === 'rounded' ||
        rawLogo?.shape === 'square' ||
        rawLogo?.shape === 'circle'
          ? rawLogo.shape
          : DEFAULT_LOGO_SETTINGS.shape,
      showBorder:
        typeof rawLogo?.showBorder === 'boolean'
          ? rawLogo.showBorder
          : DEFAULT_LOGO_SETTINGS.showBorder,
    };
    return {
      ...settings,
      logo: resolvedLogo,
      phoneHref: `tel:+91${cleanPhone}`,
      whatsappHref: `https://wa.me/${cleanWhatsapp}?text=Hello%20Smile%20Wellness%20Center%2C%20I%20would%20like%20to%20know%20more%20about%20your%20therapies%20and%20facilities.`,
    };
  }, [settings]);

  // Keep browser tab favicon & title synced with Admin Settings logo and clinic name
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const iconHref = clinicInfo.logo.url?.trim() || '/smile-logo.jpg';
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    if (link.href !== iconHref && !link.href.endsWith(iconHref)) {
      link.href = iconHref;
    }
    if (clinicInfo.name.en) {
      document.title = `${clinicInfo.name.en} | ${clinicInfo.motto.en}`;
    }
  }, [clinicInfo.logo.url, clinicInfo.name.en, clinicInfo.motto.en]);

  return (
    <SiteDataContext.Provider
      value={{
        therapies,
        conditions,
        programs,
        about,
        clinicInfo,
        dbConnected,
        refreshSiteData,
        addTherapy,
        updateTherapy,
        deleteTherapy,
        addCondition,
        updateCondition,
        deleteCondition,
        addProgram,
        updateProgram,
        deleteProgram,
        saveSettings,
        saveAbout,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return ctx;
}
