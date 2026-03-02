import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Building2, Eye, EyeOff, AlertCircle, LogIn, Info } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function LoginPage() {
  const { login, user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError(t('auth_error_empty'));
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const ok = login(email.trim(), password);
    setLoading(false);
    if (!ok) {
      setError(t('auth_error_invalid'));
      return;
    }
    navigate('/dashboard');
  };

  const fillDemo = (which: 1 | 2) => {
    if (which === 1) { setEmail('elvin@demo.az'); setPassword('demo123'); }
    else { setEmail('ayten@demo.az'); setPassword('demo456'); }
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-blue-900" style={{ fontWeight: 700, fontSize: '1.25rem' }}>HisseAz</span>
              <span className="text-slate-400 ml-1.5" style={{ fontSize: '0.8rem' }}>Fractional RE</span>
            </div>
          </Link>
          <h1 className="text-slate-900 mt-4 mb-1" style={{ fontWeight: 700, fontSize: '1.5rem' }}>
            {t('auth_login_title')}
          </h1>
          <p className="text-slate-500" style={{ fontSize: '0.875rem' }}>
            {t('auth_login_subtitle')}
          </p>
        </div>

        {/* Demo Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mb-6 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-blue-800" style={{ fontWeight: 600, fontSize: '0.8rem' }}>{t('auth_demo_env_title')}</p>
            <p className="text-blue-700 mt-0.5" style={{ fontSize: '0.78rem', lineHeight: 1.55 }}>
              {t('auth_demo_env_desc')}
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-red-700" style={{ fontSize: '0.83rem' }}>{error}</p>
              </div>
            )}

            <div>
              <label className="block text-slate-700 mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {t('auth_email_label')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('auth_email_placeholder')}
                autoComplete="email"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                style={{ fontSize: '0.9rem' }}
              />
            </div>

            <div>
              <label className="block text-slate-700 mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {t('auth_password_label')}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all pr-11"
                  style={{ fontSize: '0.9rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff style={{ width: '1.1rem', height: '1.1rem' }} /> : <Eye style={{ width: '1.1rem', height: '1.1rem' }} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-900 text-white rounded-xl hover:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              style={{ fontWeight: 600, fontSize: '0.95rem' }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {t('auth_signing_in')}
                </span>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  {t('auth_signin_btn')}
                </>
              )}
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-slate-500" style={{ fontSize: '0.85rem' }}>
              {t('auth_no_account')}{' '}
              <Link to="/register" className="text-blue-600 hover:text-blue-800" style={{ fontWeight: 600 }}>
                {t('auth_create_demo')}
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-5 bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-slate-600 mb-3" style={{ fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {t('auth_demo_creds')}
          </p>
          <div className="space-y-2">
            {[
              { label: 'Elvin Mammadov', email: 'elvin@demo.az', pw: 'demo123', which: 1 as const, sub: '3 properties · 33,100 AZN invested' },
              { label: 'Aytən Həsənova', email: 'ayten@demo.az', pw: 'demo456', which: 2 as const, sub: '2 properties · 23,500 AZN invested' },
            ].map((d) => (
              <button
                key={d.email}
                type="button"
                onClick={() => fillDemo(d.which)}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-lg transition-all group"
              >
                <div className="text-left">
                  <p className="text-slate-800 group-hover:text-blue-900" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{d.label}</p>
                  <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>{d.sub}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500" style={{ fontSize: '0.72rem' }}>{d.email}</p>
                  <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>pw: {d.pw}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-slate-400 mt-4" style={{ fontSize: '0.72rem' }}>
          {t('auth_signin_ack')}
        </p>
      </div>
    </div>
  );
}