import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Building2, Eye, EyeOff, AlertCircle, UserPlus, Info, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function RegisterPage() {
  const { register, user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true });
  }, [user, navigate]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) { setError(t('auth_error_name')); return; }
    if (!form.email.trim()) { setError(t('auth_error_email')); return; }
    if (form.password.length < 6) { setError(t('auth_error_pw_short')); return; }
    if (form.password !== form.confirm) { setError(t('auth_error_pw_match')); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const result = register(form.name, form.email, form.password);
    setLoading(false);

    if (result === 'email_taken') {
      setError(t('auth_error_email_taken'));
      return;
    }
    navigate('/dashboard');
  };

  const pwStrength = (): { label: string; color: string; width: string } => {
    const p = form.password;
    if (p.length === 0) return { label: '', color: '', width: '0%' };
    if (p.length < 6) return { label: t('auth_pw_strength_short'), color: 'bg-red-400', width: '25%' };
    if (p.length < 8) return { label: t('auth_pw_strength_weak'), color: 'bg-amber-400', width: '50%' };
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return { label: t('auth_pw_strength_strong'), color: 'bg-emerald-500', width: '100%' };
    return { label: t('auth_pw_strength_good'), color: 'bg-blue-500', width: '75%' };
  };

  const strength = pwStrength();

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
            {t('auth_register_title')}
          </h1>
          <p className="text-slate-500" style={{ fontSize: '0.875rem' }}>
            {t('auth_register_subtitle')}
          </p>
        </div>

        {/* Demo Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-amber-800" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>
            <strong>{t('disclaimer_banner_bold')}</strong> {t('auth_demo_env_desc')}
          </p>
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

            {/* Full Name */}
            <div>
              <label className="block text-slate-700 mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {t('auth_name_label')}
              </label>
              <input
                type="text"
                value={form.name}
                onChange={set('name')}
                placeholder={t('auth_name_placeholder')}
                autoComplete="name"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                style={{ fontSize: '0.9rem' }}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-slate-700 mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {t('auth_email_label')}
              </label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder={t('auth_email_placeholder')}
                autoComplete="email"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                style={{ fontSize: '0.9rem' }}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-slate-700 mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {t('auth_password_label')}
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Min. 6 characters"
                  autoComplete="new-password"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all pr-11"
                  style={{ fontSize: '0.9rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPw ? <EyeOff style={{ width: '1.1rem', height: '1.1rem' }} /> : <Eye style={{ width: '1.1rem', height: '1.1rem' }} />}
                </button>
              </div>
              {form.password.length > 0 && (
                <div className="mt-2">
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${strength.color}`} style={{ width: strength.width }} />
                  </div>
                  <p className="text-slate-400 mt-1" style={{ fontSize: '0.72rem' }}>{strength.label}</p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-slate-700 mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {t('auth_confirm_label')}
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={form.confirm}
                  onChange={set('confirm')}
                  placeholder={t('auth_confirm_placeholder')}
                  autoComplete="new-password"
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all pr-11 ${
                    form.confirm.length > 0 && form.password !== form.confirm
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                      : form.confirm.length > 0 && form.password === form.confirm
                      ? 'border-emerald-300 focus:border-emerald-400 focus:ring-emerald-100'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                  }`}
                  style={{ fontSize: '0.9rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showConfirm ? <EyeOff style={{ width: '1.1rem', height: '1.1rem' }} /> : <Eye style={{ width: '1.1rem', height: '1.1rem' }} />}
                </button>
                {form.confirm.length > 0 && form.password === form.confirm && (
                  <CheckCircle className="absolute right-10 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                )}
              </div>
            </div>

            {/* Disclaimer note */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-slate-500" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>
                {t('auth_register_ack')}
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-900 text-white rounded-xl hover:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              style={{ fontWeight: 600, fontSize: '0.95rem' }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {t('auth_creating')}
                </span>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  {t('auth_register_btn')}
                </>
              )}
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-slate-500" style={{ fontSize: '0.85rem' }}>
              {t('auth_have_account')}{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-800" style={{ fontWeight: 600 }}>
                {t('auth_signin_link')}
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-slate-400 mt-4" style={{ fontSize: '0.72rem' }}>
          {t('footer_disclaimer_body')}
        </p>
      </div>
    </div>
  );
}