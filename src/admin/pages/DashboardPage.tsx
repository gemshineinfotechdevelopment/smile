import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, RefreshCw, Sparkles } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

interface InquiryRecord {
  _id: string;
  name: string;
  phone: string;
  subject?: string;
  message: string;
  status: 'new' | 'reviewed';
  createdAt?: string;
}

export default function DashboardPage() {
  const { authHeaders } = useAdmin();
  const { therapies } = useSiteData();

  const [loading, setLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchOverviewData = useCallback(async () => {
    try {
      const res = await fetch(`${apiUrl}/admin/overview`, {
        headers: authHeaders,
      });
      if (res.ok) {
        const data = await res.json();
        setDbConnected(Boolean(data.dbConnected));
        setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      }
    } catch {
      setDbConnected(false);
    } finally {
      setLoading(false);
    }
  }, [apiUrl, authHeaders]);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const res = await fetch(`${apiUrl}/admin/overview`, {
          headers: authHeaders,
        });
        if (!cancelled && res.ok) {
          const data = await res.json();
          setDbConnected(Boolean(data.dbConnected));
          setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
        }
      } catch {
        if (!cancelled) setDbConnected(false);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void init();
    return () => {
      cancelled = true;
    };
  }, [apiUrl, authHeaders]);

  const loadOverview = () => {
    setLoading(true);
    void fetchOverviewData();
  };

  const handleToggleInquiry = async (inq: InquiryRecord) => {
    const nextStatus = inq.status === 'new' ? 'reviewed' : 'new';
    try {
      const res = await fetch(`${apiUrl}/inquiries/${inq._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((i) => (i._id === inq._id ? { ...i, status: nextStatus } : i))
        );
      }
    } catch {
      // ignore transient network error
    }
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Clinic Dashboard
          </h1>
          <p className="mt-1 text-sm text-forest-900/70">
            Manage active therapies and review incoming inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void loadOverview()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-forest-900/15 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-forest-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <Link
            to="/admin/therapies"
            className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-xs font-bold text-gold-400 hover:bg-forest-800"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Add / Manage Therapies</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Active Therapies',
            value: therapies.length,
            icon: Sparkles,
          },
          {
            label: 'Total Inquiries',
            value: inquiries.length,
            icon: MessageSquare,
          },
          {
            label: 'New Inquiries',
            value: newInquiriesCount,
            icon: MessageSquare,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-forest-900/65">
                {stat.label}
              </span>
              <stat.icon className="h-4 w-4 text-gold-600" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-forest-950">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {!dbConnected && !loading && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <strong>MongoDB Atlas is not connected yet.</strong> Add your Atlas connection string
          to <code className="rounded bg-amber-100 px-1.5 py-0.5">server/.env</code> (
          <code className="rounded bg-amber-100 px-1.5 py-0.5">MONGODB_URI</code>) and restart{' '}
          <code className="rounded bg-amber-100 px-1.5 py-0.5">npm run server:dev</code> to view
          live inquiries and therapies.
        </div>
      )}

      {/* Recent Inquiries */}
      <section className="rounded-2xl border border-forest-900/10 bg-white shadow-2xs">
        <div className="border-b border-forest-900/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-forest-950">
            Patient Inquiries
          </h2>
        </div>
        {inquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-forest-900/60">
            No inquiries received yet.
          </div>
        ) : (
          <div className="divide-y divide-forest-900/10">
            {inquiries.map((inq) => (
              <div
                key={inq._id}
                className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-forest-950">{inq.name}</span>
                    <span className="text-xs text-forest-900/65">• {inq.phone}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        inq.status === 'new'
                          ? 'bg-gold-100 text-gold-600'
                          : 'bg-forest-50 text-forest-700'
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  {inq.subject && (
                    <p className="mt-1 text-xs font-semibold text-forest-800">{inq.subject}</p>
                  )}
                  <p className="mt-1 text-sm text-forest-900/80">{inq.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleToggleInquiry(inq)}
                  className="shrink-0 cursor-pointer rounded-full border border-forest-900/15 px-3.5 py-1.5 text-xs font-semibold text-forest-900 hover:bg-forest-50"
                >
                  {inq.status === 'new' ? 'Mark Reviewed' : 'Reopen'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
