import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

interface AppointmentRecord {
  _id: string;
  name: string;
  phone: string;
  therapy: string;
  condition?: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt?: string;
}

interface InquiryRecord {
  _id: string;
  name: string;
  phone: string;
  subject?: string;
  message: string;
  status: 'new' | 'reviewed';
  createdAt?: string;
}

const STATUS_BADGE: Record<AppointmentRecord['status'], string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-forest-100 text-forest-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function DashboardPage() {
  const { authHeaders } = useAdmin();
  const { therapies } = useSiteData();

  const [loading, setLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchOverviewData = useCallback(async () => {
    try {
      const res = await fetch(`${apiUrl}/admin/overview`, {
        headers: authHeaders,
      });
      if (res.ok) {
        const data = await res.json();
        setDbConnected(Boolean(data.dbConnected));
        setAppointments(Array.isArray(data.appointments) ? data.appointments : []);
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
          setAppointments(Array.isArray(data.appointments) ? data.appointments : []);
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

  const handleStatusChange = async (
    id: string,
    status: AppointmentRecord['status']
  ) => {
    try {
      const res = await fetch(`${apiUrl}/appointments/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setAppointments((prev) =>
          prev.map((a) => (a._id === id ? { ...a, status } : a))
        );
      }
    } catch {
      // ignore transient network error
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    try {
      const res = await fetch(`${apiUrl}/appointments/${id}`, {
        method: 'DELETE',
        headers: authHeaders,
      });
      if (res.ok) {
        setAppointments((prev) => prev.filter((a) => a._id !== id));
      }
    } catch {
      // ignore transient network error
    }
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

  const filteredAppointments =
    statusFilter === 'all'
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Clinic Dashboard
          </h1>
          <p className="mt-1 text-sm text-forest-900/70">
            Monitor incoming patient appointments, inquiries, and active therapies.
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
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Total Appointments',
            value: appointments.length,
            icon: CalendarCheck,
          },
          {
            label: 'Pending Requests',
            value: pendingCount,
            icon: Clock,
          },
          {
            label: 'Patient Inquiries',
            value: inquiries.length,
            icon: MessageSquare,
          },
          {
            label: 'Active Therapies',
            value: therapies.length,
            icon: Sparkles,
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
          <code className="rounded bg-amber-100 px-1.5 py-0.5">npm run server:dev</code> to store
          and view live appointments and inquiries.
        </div>
      )}

      {/* Appointments Table */}
      <section className="rounded-2xl border border-forest-900/10 bg-white shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-900/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-forest-950">
            Recent Appointments
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                  statusFilter === st
                    ? 'bg-forest-900 text-gold-400'
                    : 'bg-cream-50 text-forest-900/75 hover:bg-forest-50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="p-8 text-center text-sm text-forest-900/60">
            No appointments found for this filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream-50 text-xs font-semibold text-forest-900/70 uppercase">
                <tr>
                  <th className="px-6 py-3">Patient</th>
                  <th className="px-6 py-3">Therapy</th>
                  <th className="px-6 py-3">Schedule</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-900/10">
                {filteredAppointments.map((apt) => (
                  <tr key={apt._id} className="hover:bg-cream-50/50">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-forest-950">{apt.name}</p>
                      <p className="text-xs text-forest-900/65">{apt.phone}</p>
                      {apt.condition && (
                        <p className="mt-0.5 text-xs text-gold-600">{apt.condition}</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-forest-900">
                      {apt.therapy}
                    </td>
                    <td className="px-6 py-4 text-xs text-forest-900/80">
                      <p className="font-medium">{apt.preferredDate}</p>
                      <p>{apt.preferredTime}</p>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={apt.status}
                        onChange={(e) =>
                          void handleStatusChange(
                            apt._id,
                            e.target.value as AppointmentRecord['status']
                          )
                        }
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize focus:outline-none ${
                          STATUS_BADGE[apt.status]
                        }`}
                      >
                        <option value="pending">pending</option>
                        <option value="confirmed">confirmed</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => void handleDeleteAppointment(apt._id)}
                        aria-label="Delete appointment"
                        className="cursor-pointer rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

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
