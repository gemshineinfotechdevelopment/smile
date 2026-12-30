import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, User } from 'lucide-react';
import { motion } from 'motion/react';
import BrandLogo from '../components/BrandLogo';
import { EASE_CALM } from '../motion/tokens';
import { useAdmin } from './AdminContext';

export default function AdminLoginPage() {
  const { login } = useAdmin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(username, password);
    if (!result.ok) {
      setError(result.message || 'Authentication failed.');
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-forest-50 px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_CALM }}
        className="w-full max-w-md overflow-hidden rounded-3xl border border-forest-700/15 bg-white shadow-xl"
      >
        {/* Crisp green top accent */}
        <div className="h-2 w-full bg-gradient-to-r from-forest-800 via-forest-700 to-emerald-600" />

        <div className="p-8">
          <div className="text-center">
            <BrandLogo
              alt="Smile Wellness Center"
              sizePx={64}
              mobileScale={0.9}
              borderClassName="border-2 border-forest-700/30"
              className="mx-auto"
            />
            <h1 className="mt-4 font-display text-2xl font-bold text-forest-900">
              Admin Sign In
            </h1>
            <p className="mt-1 text-xs text-forest-900/65">
              Smile Wellness Center — Staff & Management Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-username"
                className="mb-1.5 block text-xs font-semibold text-forest-900"
              >
                Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-forest-700/60" />
                <input
                  id="admin-username"
                  type="text"
                  required
                  autoFocus
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full rounded-xl border border-forest-900/15 bg-white py-2.5 pr-4 pl-10 text-sm text-forest-950 transition-colors focus:border-forest-700 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-forest-900"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-forest-700/60" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-forest-900/15 bg-white py-2.5 pr-10 pl-10 text-sm text-forest-950 transition-colors focus:border-forest-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-forest-700/60 hover:text-forest-900"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-xl bg-forest-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-900 disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 border-t border-forest-900/10 pt-4 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 transition-colors hover:text-forest-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Smile Website</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
