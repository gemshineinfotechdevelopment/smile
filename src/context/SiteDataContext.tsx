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
import { CLINIC_INFO } from '../data/clinicData';
import {
  THERAPIES,
  THERAPY_IMAGE_PRESETS,
  type Therapy,
} from '../data/therapiesData';

export interface ManagedTherapy extends Therapy {
  imageKey?: string;
  imageUrl?: string;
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

interface SiteDataContextValue {
  therapies: ManagedTherapy[];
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
  saveSettings: (
    input: ClinicSettingsData,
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
  const [settings, setSettings] = useState<ClinicSettingsData>(getInitialSettings);
  const [dbConnected, setDbConnected] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const refreshSiteData = useCallback(async () => {
    try {
      const [tRes, sRes] = await Promise.all([
        fetch(`${apiUrl}/therapies`),
        fetch(`${apiUrl}/settings`),
      ]);

      if (tRes.ok) {
        const tData = await tRes.json();
        if (tData.source === 'database' && Array.isArray(tData.therapies)) {
          setDbConnected(true);
          setTherapies(tData.therapies.map(normalizeServerTherapy));
        } else {
          setDbConnected(false);
        }
      }

      if (sRes.ok) {
        const sData = await sRes.json();
        if (sData.source === 'database' && sData.settings) {
          setSettings({ ...DEFAULT_SETTINGS, ...sData.settings });
        }
      }
    } catch {
      setDbConnected(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    let cancelled = false;
    async function loadInitial() {
      try {
        const [tRes, sRes] = await Promise.all([
          fetch(`${apiUrl}/therapies`),
          fetch(`${apiUrl}/settings`),
        ]);
        if (cancelled) return;

        if (tRes.ok) {
          const tData = await tRes.json();
          if (!cancelled && tData.source === 'database' && Array.isArray(tData.therapies)) {
            setDbConnected(true);
            setTherapies(tData.therapies.map(normalizeServerTherapy));
          } else if (!cancelled) {
            setDbConnected(false);
          }
        }

        if (sRes.ok) {
          const sData = await sRes.json();
          if (!cancelled && sData.source === 'database' && sData.settings) {
            setSettings({ ...DEFAULT_SETTINGS, ...sData.settings });
          }
        }
      } catch {
        if (!cancelled) setDbConnected(false);
      }
    }
    void loadInitial();
    return () => {
      cancelled = true;
    };
  }, [apiUrl]);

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
          headers: {
            'Content-Type': 'application/json',
            ...authHeaders,
          },
          body: JSON.stringify(input),
        });

        if (res.status === 401) {
          throw new Error('Unauthorized: invalid admin credentials.');
        }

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

      // Offline / placeholder-DB local fallback so admin workflow works immediately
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
          headers: {
            'Content-Type': 'application/json',
            ...authHeaders,
          },
          body: JSON.stringify(input),
        });

        if (res.status === 401) {
          throw new Error('Unauthorized: invalid admin credentials.');
        }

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
                image: resolveImage(
                  input.imageKey ?? t.imageKey,
                  input.imageUrl ?? t.imageUrl
                ),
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

        if (res.status === 401) {
          throw new Error('Unauthorized: invalid admin credentials.');
        }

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

  const saveSettings = useCallback(
    async (input: ClinicSettingsData, authHeaders: Record<string, string>) => {
      try {
        const res = await fetch(`${apiUrl}/settings`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...authHeaders,
          },
          body: JSON.stringify(input),
        });

        if (res.status === 401) {
          throw new Error('Unauthorized: invalid admin credentials.');
        }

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

      setSettings(input);
      localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(input));
      return { savedTo: 'local' as const };
    },
    [apiUrl]
  );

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

  return (
    <SiteDataContext.Provider
      value={{
        therapies,
        clinicInfo,
        dbConnected,
        refreshSiteData,
        addTherapy,
        updateTherapy,
        deleteTherapy,
        saveSettings,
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
