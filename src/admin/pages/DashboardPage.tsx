import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Database,
  ExternalLink,
  Layers,
  MapPin,
  Phone,
  RefreshCw,
  Settings,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import { useSiteData } from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

export default function DashboardPage() {
  const { authHeaders } = useAdmin();
  const {
    therapies,
    conditions,
    programs,
    clinicInfo,
    dbConnected: siteDbConnected,
    refreshSiteData,
  } = useSiteData();

  const [refreshing, setRefreshing] = useState(false);
  const [serverDbConnected, setServerDbConnected] = useState<boolean | null>(null);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const isConnected = serverDbConnected ?? siteDbConnected;

  const checkOverview = useCallback(async () => {
    try {
      const res = await fetch(`${apiUrl}/admin/overview`, {
        headers: authHeaders,
      });
      if (res.ok) {
        const data = await res.json();
        setServerDbConnected(Boolean(data.dbConnected));
      } else {
        setServerDbConnected(false);
      }
    } catch {
      setServerDbConnected(false);
    }
  }, [apiUrl, authHeaders]);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const res = await fetch(`${apiUrl}/admin/overview`, {
          headers: authHeaders,
        });
        if (!cancelled) {
          if (res.ok) {
            const data = await res.json();
            setServerDbConnected(Boolean(data.dbConnected));
          } else {
            setServerDbConnected(false);
          }
        }
      } catch {
        if (!cancelled) setServerDbConnected(false);
      }
    }
    void init();
    return () => {
      cancelled = true;
    };
  }, [apiUrl, authHeaders]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([checkOverview(), refreshSiteData()]);
    setRefreshing(false);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Clinic Dashboard
          </h1>
          <p className="mt-1 text-sm text-forest-900/70">
            Overview of Smile Wellness Center facilities, therapies, and website settings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-forest-900/15 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-forest-50 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <Link
            to="/admin/therapies"
            className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-xs font-bold text-gold-400 hover:bg-forest-800"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Manage Therapies</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-forest-900/65">
              Active Therapies
            </span>
            <Sparkles className="h-4 w-4 text-gold-600" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-forest-950">
            {therapies.length}
          </p>
          <p className="mt-1 text-[11px] text-forest-900/55">Managed in MongoDB Atlas</p>
        </div>

        <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-forest-900/65">
              Wellness Programs
            </span>
            <Layers className="h-4 w-4 text-gold-600" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-forest-950">
            {programs.length}
          </p>
          <p className="mt-1 text-[11px] text-forest-900/55">Managed in MongoDB Atlas</p>
        </div>

        <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-forest-900/65">
              Pain Conditions
            </span>
            <Stethoscope className="h-4 w-4 text-gold-600" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-forest-950">
            {conditions.length}
          </p>
          <p className="mt-1 text-[11px] text-forest-900/55">Managed in MongoDB Atlas</p>
        </div>

        <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-forest-900/65">
              Database Status
            </span>
            <Database
              className={`h-4 w-4 ${isConnected ? 'text-emerald-600' : 'text-amber-600'}`}
            />
          </div>
          <p
            className={`mt-2 font-display text-2xl font-bold ${
              isConnected ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {isConnected ? 'Connected' : 'Offline'}
          </p>
          <p className="mt-1 text-[11px] text-forest-900/55">MongoDB Atlas</p>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="grid gap-3 sm:grid-cols-3">
        <Link
          to="/admin/therapies"
          className="group flex items-center justify-between rounded-2xl border border-forest-900/10 bg-white px-5 py-4 shadow-2xs transition-all hover:border-gold-500/60 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-forest-950">Add / Edit Therapies</p>
              <p className="text-[11px] text-forest-900/60">Update services & images</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <Link
          to="/admin/settings"
          className="group flex items-center justify-between rounded-2xl border border-forest-900/10 bg-white px-5 py-4 shadow-2xs transition-all hover:border-gold-500/60 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100/70 text-gold-600">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-forest-950">Logo & Clinic Settings</p>
              <p className="text-[11px] text-forest-900/60">Logo, address, phone, hours</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <Link
          to="/"
          className="group flex items-center justify-between rounded-2xl border border-forest-900/10 bg-white px-5 py-4 shadow-2xs transition-all hover:border-gold-500/60 hover:shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-100 text-forest-900">
              <ExternalLink className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-forest-950">View Live Website</p>
              <p className="text-[11px] text-forest-900/60">Open public site preview</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </section>

      {/* Main Grid: Therapies Snapshot + Clinic Info Summary */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Active Therapies Snapshot */}
        <section className="rounded-2xl border border-forest-900/10 bg-white shadow-2xs lg:col-span-7">
          <div className="flex items-center justify-between border-b border-forest-900/10 px-5 py-4 sm:px-6">
            <h2 className="font-display text-lg font-bold text-forest-950">
              Active Therapies ({therapies.length})
            </h2>
            <Link
              to="/admin/therapies"
              className="text-xs font-semibold text-gold-600 hover:text-forest-900"
            >
              Manage all →
            </Link>
          </div>

          <div className="divide-y divide-forest-900/10">
            {therapies.map((therapy) => (
              <div
                key={therapy.id}
                className="flex items-center justify-between gap-3 px-5 py-3.5 sm:px-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={therapy.image}
                    alt={therapy.name.en}
                    className="h-11 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-forest-950">
                      {therapy.name.en}
                    </p>
                    <p className="truncate text-xs text-forest-900/60">
                      {therapy.name.ta}
                    </p>
                  </div>
                </div>
                {therapy.badge?.en && (
                  <span className="hidden shrink-0 rounded-full bg-gold-100 px-2.5 py-0.5 text-[10px] font-semibold text-gold-600 sm:inline-flex">
                    {therapy.badge.en}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Clinic Info & Logo Card */}
        <section className="flex flex-col justify-between rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-forest-900/10 pb-4">
              <h2 className="font-display text-lg font-bold text-forest-950">
                Clinic Info & Logo
              </h2>
              <Link
                to="/admin/settings"
                className="text-xs font-semibold text-gold-600 hover:text-forest-900"
              >
                Edit →
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-3.5 rounded-2xl bg-forest-950 p-4 text-white">
              <BrandLogo
                alt={clinicInfo.name.en}
                borderClassName="border-2 border-gold-400"
              />
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-white">
                  {clinicInfo.name.en}
                </p>
                <p className="text-[11px] text-gold-400">{clinicInfo.motto.en}</p>
              </div>
            </div>

            <ul className="mt-5 space-y-3.5 text-sm text-forest-900/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <span className="text-xs leading-relaxed">{clinicInfo.address.en}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-600" />
                <span className="text-sm font-semibold text-forest-950">
                  {clinicInfo.phoneDisplay}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <span className="text-xs leading-relaxed">{clinicInfo.hours.en}</span>
              </li>
            </ul>
          </div>

          <Link
            to="/admin/settings"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-2.5 text-xs font-bold text-gold-400 transition-colors hover:bg-forest-800"
          >
            <Settings className="h-3.5 w-3.5" />
            <span>Edit Logo & Clinic Details</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
