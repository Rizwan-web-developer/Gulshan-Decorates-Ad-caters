import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/siteData';

export interface DbEnquiry {
  id: number;
  full_name: string;
  phone: string;
  whatsapp: string;
  event_type: string;
  event_date: string;
  guest_count: number;
  venue: string;
  decoration_requirements: string;
  catering_requirements: string;
  estimated_budget: string;
  additional_message: string;
  status: 'new' | 'contacted' | 'quoted' | 'confirmed';
  created_at: string;
}

interface CoordinatorModalProps {
  open: boolean;
  onClose: () => void;
  adminToken: string | null;
  onAuthSuccess: (token: string) => void;
  onSignOut: () => void;
}

export function CoordinatorModal({
  open,
  onClose,
  adminToken,
  onAuthSuccess,
  onSignOut,
}: CoordinatorModalProps) {
  const [statusLoading, setStatusLoading] = useState(false);
  const [dbConfigured, setDbConfigured] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);
  const [requiresSetup, setRequiresSetup] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [enquiries, setEnquiries] = useState<DbEnquiry[]>([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(false);
  const [enquiriesError, setEnquiriesError] = useState<string | null>(null);

  const checkStatus = async () => {
    setStatusLoading(true);
    try {
      const res = await fetch('/api/admin/status');
      if (res.ok) {
        const data = await res.json();
        setDbConfigured(Boolean(data.dbConfigured));
        setDbConnected(Boolean(data.dbConnected));
        setRequiresSetup(Boolean(data.requiresSetup));
      }
    } catch {
      // ignore network error
    } finally {
      setStatusLoading(false);
    }
  };

  const loadEnquiries = async (token: string) => {
    setEnquiriesLoading(true);
    setEnquiriesError(null);
    try {
      const res = await fetch('/api/enquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        onSignOut();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setEnquiriesError(data.error || 'Could not load enquiries.');
        return;
      }
      setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
    } catch {
      setEnquiriesError('Unable to reach server.');
    } finally {
      setEnquiriesLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    checkStatus();
    if (adminToken) {
      loadEnquiries(adminToken);
    }
  }, [open, adminToken]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (requiresSetup) {
      if (password.length < 8) {
        setAuthError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    } else if (!password) {
      setAuthError('Please enter your coordinator password.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const endpoint = requiresSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      onAuthSuccess(data.token);
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleStatusChange = async (id: number, nextStatus: DbEnquiry['status']) => {
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/enquiries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
        );
      }
    } catch {
      // ignore error
    }
  };

  const handleDelete = async (id: number) => {
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        setEnquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignore error
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Coordinator Enquiries Desk"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252020]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#C9A45C]/40 bg-[#FFF9F0] text-[#252020] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EDE2D2] bg-[#541B2B] px-6 py-4 text-[#FFF9F0]">
          <div className="flex items-center gap-3">
            <Database className="h-5 w-5 text-[#C9A45C]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-semibold">Coordinator Desk</h2>
              <p className="text-xs text-[#EDE2D2]/80">
                Supabase PostgreSQL Bookings &amp; Event Enquiries
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {adminToken && (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#FFF9F0]/30 px-3 py-1.5 text-xs font-medium text-[#FFF9F0] hover:bg-white/10"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Coordinator Desk"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#FFF9F0] hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Database Connection Banner */}
          {!statusLoading && !dbConnected && (
            <div className="mb-6 rounded-sm border border-[#C9A45C]/50 bg-[#EDE2D2]/40 p-4 text-xs leading-relaxed text-[#252020]">
              <p className="font-semibold text-[#541B2B]">
                {dbConfigured
                  ? 'Database Connection Pending'
                  : 'Supabase PostgreSQL Secret Not Set Yet'}
              </p>
              <p className="mt-1">
                Add your Supabase PostgreSQL connection string as{' '}
                <code className="font-mono font-semibold">DATABASE_URL</code> (or{' '}
                <code className="font-mono font-semibold">SUPABASE_DB_HOST</code> &amp;{' '}
                <code className="font-mono font-semibold">SUPABASE_DB_PASSWORD</code>) inside AI
                Studio <strong>Settings → Secrets</strong> so bookings and videos persist to your
                database.
              </p>
            </div>
          )}

          {!adminToken ? (
            <form onSubmit={handleAuthSubmit} className="mx-auto max-w-md space-y-4 py-4">
              <div className="flex items-center gap-2.5 text-[#541B2B]">
                <Lock className="h-5 w-5 text-[#C9A45C]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold">
                  {requiresSetup ? 'Set Coordinator Password' : 'Coordinator Sign In'}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-[#252020]/75">
                {requiresSetup
                  ? 'First-run setup: choose an encrypted coordinator password (stored salted & hashed on the server) to unlock event enquiries and video management.'
                  : 'Enter your coordinator password to access stored client event enquiries and manage showcase videos.'}
              </p>

              <div>
                <label htmlFor="coord-pass" className="block text-xs font-semibold text-[#252020]">
                  Password
                </label>
                <input
                  id="coord-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={requiresSetup ? 'Minimum 8 characters' : 'Enter coordinator password'}
                  className="mt-1.5 w-full rounded-sm border border-[#EDE2D2] bg-white px-3.5 py-2.5 text-sm focus:border-[#541B2B] focus:outline-none"
                />
              </div>

              {requiresSetup && (
                <div>
                  <label
                    htmlFor="coord-pass-confirm"
                    className="block text-xs font-semibold text-[#252020]"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="coord-pass-confirm"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="mt-1.5 w-full rounded-sm border border-[#EDE2D2] bg-white px-3.5 py-2.5 text-sm focus:border-[#541B2B] focus:outline-none"
                  />
                </div>
              )}

              {authError && <p className="text-xs text-red-700">{authError}</p>}

              <button
                type="submit"
                disabled={authSubmitting}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#541B2B] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#3B101C] disabled:opacity-60"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : requiresSetup
                    ? 'Save & Sign In'
                    : 'Unlock Coordinator Desk'}
              </button>
            </form>
          ) : (
            <div>
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#252020]/75">
                  <CheckCircle2 className="h-4 w-4 text-[#541B2B]" aria-hidden="true" />
                  <span>
                    {dbConnected
                      ? `Connected to Supabase PostgreSQL (${enquiries.length} enquiries)`
                      : 'Signed in (database connection required to list enquiries)'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => loadEnquiries(adminToken)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#EDE2D2] px-3 py-1.5 text-xs font-medium hover:border-[#541B2B]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Refresh</span>
                </button>
              </div>

              {enquiriesError && (
                <p className="mb-4 rounded-sm border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                  {enquiriesError}
                </p>
              )}

              {enquiriesLoading ? (
                <p className="py-10 text-center text-sm text-[#252020]/70">
                  Loading event enquiries...
                </p>
              ) : enquiries.length === 0 ? (
                <div className="rounded-sm border border-[#EDE2D2] bg-[#EDE2D2]/25 p-8 text-center">
                  <p className="font-display text-2xl font-semibold text-[#541B2B]">
                    No Saved Enquiries Yet
                  </p>
                  <p className="mt-1.5 text-xs text-[#252020]/75">
                    New customer submissions from the Event Booking &amp; Quotation Form will appear
                    here automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-sm border border-[#EDE2D2] bg-white p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EDE2D2] pb-3">
                        <div>
                          <p className="font-display text-xl font-semibold text-[#541B2B]">
                            {item.full_name}
                          </p>
                          <p className="text-xs text-[#252020]/75 tabular-nums">
                            {item.event_type} · {item.event_date} · {item.guest_count} guests ·{' '}
                            {item.venue}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${item.full_name}`}
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(item.id, e.target.value as DbEnquiry['status'])
                            }
                            className="rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] px-2.5 py-1.5 text-xs font-medium text-[#252020]"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="quoted">Quoted</option>
                            <option value="confirmed">Confirmed</option>
                          </select>

                          <a
                            href={buildWhatsAppLink(
                              `Assalam-o-Alaikum ${item.full_name}, thank you for contacting Gulshan Decorators & Caterers regarding your ${item.event_type} on ${item.event_date}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Message ${item.full_name} on WhatsApp`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#25D366] text-[#111B21] hover:bg-[#20bd5a]"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          </a>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            aria-label={`Delete enquiry from ${item.full_name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#252020]/60 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 grid gap-2 text-xs text-[#252020]/85 sm:grid-cols-2">
                        <p className="tabular-nums">
                          <strong>Phone:</strong> {item.phone} · <strong>WhatsApp:</strong>{' '}
                          {item.whatsapp}
                        </p>
                        <p>
                          <strong>Budget:</strong> {item.estimated_budget || 'To be discussed'}
                        </p>
                        {item.decoration_requirements && (
                          <p className="sm:col-span-2">
                            <strong>Decor:</strong> {item.decoration_requirements}
                          </p>
                        )}
                        {item.catering_requirements && (
                          <p className="sm:col-span-2">
                            <strong>Catering:</strong> {item.catering_requirements}
                          </p>
                        )}
                        {item.additional_message && (
                          <p className="sm:col-span-2">
                            <strong>Notes:</strong> {item.additional_message}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
