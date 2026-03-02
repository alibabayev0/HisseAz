import { Link, useLocation, useNavigate } from 'react-router';
import { Building2, Menu, X, ChevronRight, LogOut, User, LayoutDashboard, ChevronDown, Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { Lang } from '../i18n/translations';

// ── Language Switcher ─────────────────────────────────────────────────────────
const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'az', label: 'AZ' },
];

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  if (compact) {
    // Mobile: full-width row
    return (
      <div className="flex items-center gap-1 px-3 py-2">
        <Globe className="w-4 h-4 text-slate-400 mr-1" />
        {LANGS.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => setLang(code)}
            className={`flex-1 py-1.5 rounded-lg text-center transition-colors ${
              lang === code
                ? 'bg-blue-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
            style={{ fontSize: '0.8rem', fontWeight: lang === code ? 700 : 500 }}
          >
            {label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0.5 bg-slate-100 rounded-lg p-0.5">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`px-2.5 py-1.5 rounded-md transition-all ${
            lang === code
              ? 'bg-white text-blue-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
          style={{ fontSize: '0.75rem', fontWeight: lang === code ? 700 : 500, minWidth: '2rem' }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ── User Menu ────────────────────────────────────────────────────────────────
function UserMenu() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!user) return null;

  const initials = user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate('/');
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
      >
        <div className="w-7 h-7 bg-blue-900 rounded-lg flex items-center justify-center">
          <span className="text-white" style={{ fontSize: '0.7rem', fontWeight: 700 }}>{initials}</span>
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-slate-800" style={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.2 }}>
            {user.name.split(' ')[0]}
          </p>
          <p className="text-slate-400" style={{ fontSize: '0.68rem', lineHeight: 1 }}>{t('nav_demo_account')}</p>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-xl border border-slate-200 shadow-lg z-50 overflow-hidden">
          {/* User info header */}
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
            <p className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{user.name}</p>
            <p className="text-slate-500" style={{ fontSize: '0.75rem' }}>{user.email}</p>
            <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.68rem' }}>{t('nav_member_since')} {user.joinDate}</p>
          </div>

          {/* Menu items */}
          <div className="py-1.5">
            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4 text-slate-400" />
              <span style={{ fontSize: '0.875rem' }}>{t('nav_portfolio')}</span>
            </Link>
          </div>

          <div className="border-t border-slate-100 py-1.5">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors w-full text-left"
            >
              <LogOut className="w-4 h-4" />
              <span style={{ fontSize: '0.875rem' }}>{t('nav_signout')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Layout ───────────────────────────────────────────────────────────────────
export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t('nav_home') },
    { to: '/properties', label: t('nav_properties') },
    { to: '/liquidity', label: t('nav_liquidity') },
  ];

  const allNavLinks = [
    ...navLinks,
    ...(user ? [{ to: '/dashboard', label: t('nav_portfolio') }] : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Disclaimer Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center">
        <p className="text-amber-800" style={{ fontSize: '0.72rem' }}>
          <strong>{t('disclaimer_banner_bold')}</strong>{' '}
          {t('disclaimer_banner').replace(t('disclaimer_banner_bold'), '').trim()}
        </p>
      </div>

      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-blue-900" style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.01em' }}>
                  HisseAz
                </span>
                <span className="text-slate-400 ml-1" style={{ fontSize: '0.75rem', fontWeight: 400 }}>
                  Fractional RE
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {allNavLinks.map((link) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      active
                        ? 'bg-blue-50 text-blue-900'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                    style={{ fontSize: '0.875rem', fontWeight: active ? 600 : 400 }}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side: language switcher + user */}
            <div className="hidden md:flex items-center gap-3">
              <LanguageSwitcher />
              {user ? (
                <UserMenu />
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors border border-slate-200"
                    style={{ fontSize: '0.875rem' }}
                  >
                    {t('nav_signin')}
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
                    style={{ fontSize: '0.875rem' }}
                  >
                    {t('nav_create_account')}
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-3 space-y-1">
            {/* Language switcher */}
            <LanguageSwitcher compact />
            <div className="border-t border-slate-100 pt-2 mt-1 px-2 space-y-1">
              {allNavLinks.map((link) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg ${
                      active ? 'bg-blue-50 text-blue-900' : 'text-slate-600'
                    }`}
                    style={{ fontSize: '0.9rem', fontWeight: active ? 600 : 400 }}
                  >
                    <ChevronRight className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-slate-100 pt-2 mt-2 space-y-1 px-2">
              {user ? (
                <>
                  <div className="px-3 py-2">
                    <p className="text-slate-800" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{user.name}</p>
                    <p className="text-slate-400" style={{ fontSize: '0.75rem' }}>{user.email}</p>
                  </div>
                  <button
                    onClick={() => { setMobileOpen(false); logout(); }}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-red-600 w-full"
                    style={{ fontSize: '0.9rem' }}
                  >
                    <LogOut className="w-4 h-4" />
                    {t('nav_signout')}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-slate-600"
                    style={{ fontSize: '0.9rem' }}
                  >
                    <User className="w-4 h-4" />
                    {t('nav_signin')}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-blue-900 text-white"
                    style={{ fontSize: '0.9rem', fontWeight: 600 }}
                  >
                    <User className="w-4 h-4" />
                    {t('nav_create_account')}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-white" style={{ fontWeight: 700 }}>HisseAz</span>
              </div>
              <p className="text-slate-400 mb-4" style={{ fontSize: '0.875rem', lineHeight: 1.7 }}>
                {t('footer_tagline')}
              </p>
              <div className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                <p className="text-amber-400" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                  {t('footer_disclaimer_title')}
                </p>
                <p className="text-slate-400 mt-1" style={{ fontSize: '0.72rem', lineHeight: 1.6 }}>
                  {t('footer_disclaimer_body')}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-white mb-4" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{t('footer_platform')}</h4>
              <ul className="space-y-2">
                {[
                  { to: '/', label: t('nav_home') },
                  { to: '/properties', label: t('nav_properties') },
                  { to: '/dashboard', label: t('nav_portfolio') },
                  { to: '/liquidity', label: t('nav_liquidity') },
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-slate-400 hover:text-white transition-colors" style={{ fontSize: '0.875rem' }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-4" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{t('footer_structure')}</h4>
              <ul className="space-y-2">
                {[
                  t('footer_spv'),
                  t('footer_risk'),
                  t('footer_income'),
                  t('footer_exit'),
                ].map((item) => (
                  <li key={item}>
                    <span className="text-slate-400" style={{ fontSize: '0.875rem' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500" style={{ fontSize: '0.8rem' }}>
              {t('footer_copyright')}
            </p>
            <p className="text-slate-500" style={{ fontSize: '0.8rem' }}>
              {t('footer_country')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}