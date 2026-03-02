import { Link } from 'react-router';
import {
  ArrowRight, Shield, TrendingUp, PieChart, FileText, CheckCircle,
  Building2, Users, BarChart2, Lock, AlertTriangle, ChevronRight,
} from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { properties } from '../data/properties';
import { useLanguage } from '../contexts/LanguageContext';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1758806986527-2d6dc10a2209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWt1JTIwQXplcmJhaWphbiUyMHNreWxpbmUlMjBtb2Rlcm4lMjBjaXR5fGVufDF8fHx8MTc3MjQwMDgwNXww&ixlib=rb-4.1.0&q=80&w=1080';

export default function LandingPage() {
  const { t } = useLanguage();

  const steps = [
    { number: '01', icon: Building2, title: t('landing_step1_title'), description: t('landing_step1_desc') },
    { number: '02', icon: PieChart, title: t('landing_step2_title'), description: t('landing_step2_desc') },
    { number: '03', icon: TrendingUp, title: t('landing_step3_title'), description: t('landing_step3_desc') },
    { number: '04', icon: BarChart2, title: t('landing_step4_title'), description: t('landing_step4_desc') },
  ];

  const transparencyPoints = [
    { icon: FileText, title: t('landing_transparency_spv_title'), description: t('landing_transparency_spv_desc'), color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Shield, title: t('landing_transparency_sep_title'), description: t('landing_transparency_sep_desc'), color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { icon: AlertTriangle, title: t('landing_transparency_noguarantee_title'), description: t('landing_transparency_noguarantee_desc'), color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: Lock, title: t('landing_transparency_risk_title'), description: t('landing_transparency_risk_desc'), color: 'text-slate-600', bg: 'bg-slate-50' },
  ];

  const stats = [
    { value: '4', label: t('landing_stats_active_props'), sub: t('landing_stats_in_baku') },
    { value: '845,000', label: t('landing_stats_total_value'), sub: t('landing_stats_under_mgmt') },
    { value: '7.6%', label: t('landing_stats_avg_yield'), sub: t('landing_stats_across_portfolio') },
    { value: '100', label: t('landing_stats_shares'), sub: t('landing_stats_structured') },
  ];

  const riskItems = [
    { title: t('landing_risk_1_title'), desc: t('landing_risk_1_desc'), color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    { title: t('landing_risk_2_title'), desc: t('landing_risk_2_desc'), color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { title: t('landing_risk_3_title'), desc: t('landing_risk_3_desc'), color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
  ];

  return (
    <div>
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Baku skyline" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-white/90" style={{ fontSize: '0.8rem' }}>{t('landing_badge')}</span>
            </div>

            <h1 className="text-white mb-5" style={{ fontSize: '2.75rem', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
              {t('landing_hero_title')}
            </h1>

            <p className="text-slate-200 mb-8 max-w-xl" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
              {t('landing_hero_subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link
                to="/properties"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors"
                style={{ fontWeight: 600 }}
              >
                {t('landing_browse')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl hover:bg-white/20 transition-colors"
                style={{ fontWeight: 500 }}
              >
                {t('landing_see_how')}
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 rounded-lg px-3 py-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
              <span className="text-amber-200" style={{ fontSize: '0.75rem' }}>{t('landing_demo_disclaimer')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ───────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-blue-900" style={{ fontWeight: 700, fontSize: '1.75rem' }}>{stat.value}</p>
                <p className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{stat.label}</p>
                <p className="text-slate-400" style={{ fontSize: '0.75rem' }}>{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {t('landing_how_title')}
            </p>
            <h2 className="text-slate-900 mb-4" style={{ fontSize: '2rem', fontWeight: 700 }}>
              {t('landing_how_title')}
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
              {t('landing_how_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="bg-white rounded-xl p-6 border border-slate-200 relative">
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-3 z-10">
                      <ChevronRight className="w-5 h-5 text-slate-300" />
                    </div>
                  )}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-slate-300 mt-2" style={{ fontWeight: 700, fontSize: '1.25rem' }}>{step.number}</span>
                  </div>
                  <h3 className="text-slate-900 mb-2" style={{ fontWeight: 600, fontSize: '1rem' }}>{step.title}</h3>
                  <p className="text-slate-500" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Featured Properties ─────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="text-blue-600 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {t('landing_featured_title')}
              </p>
              <h2 className="text-slate-900" style={{ fontSize: '2rem', fontWeight: 700 }}>{t('landing_featured_title')}</h2>
              <p className="text-slate-500 mt-2" style={{ fontSize: '0.9rem' }}>{t('landing_featured_subtitle')}</p>
            </div>
            <Link
              to="/properties"
              className="hidden md:flex items-center gap-1 text-blue-600 hover:text-blue-800"
              style={{ fontSize: '0.875rem', fontWeight: 500 }}
            >
              {t('landing_view_all')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.slice(0, 3).map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/properties"
              className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800"
              style={{ fontSize: '0.875rem', fontWeight: 500 }}
            >
              {t('landing_view_all')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Transparency ────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {t('landing_transparency_title')}
            </p>
            <h2 className="text-slate-900 mb-4" style={{ fontSize: '2rem', fontWeight: 700 }}>{t('landing_transparency_title')}</h2>
            <p className="text-slate-600 max-w-xl mx-auto" style={{ fontSize: '1rem', lineHeight: 1.7 }}>{t('landing_transparency_subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {transparencyPoints.map((pt) => {
              const Icon = pt.icon;
              return (
                <div key={pt.title} className="bg-white rounded-xl p-6 border border-slate-200">
                  <div className={`w-10 h-10 ${pt.bg} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${pt.color}`} />
                  </div>
                  <h3 className="text-slate-900 mb-2" style={{ fontWeight: 600, fontSize: '1rem' }}>{pt.title}</h3>
                  <p className="text-slate-500" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>{pt.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Risk & Legal ────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-600 mb-2" style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {t('landing_risk_title')}
            </p>
            <h2 className="text-slate-900 mb-4" style={{ fontSize: '2rem', fontWeight: 700 }}>{t('landing_risk_title')}</h2>
            <p className="text-slate-600 max-w-xl mx-auto" style={{ fontSize: '1rem', lineHeight: 1.7 }}>{t('landing_risk_subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {riskItems.map((item) => (
              <div key={item.title} className={`rounded-xl p-6 border ${item.border} ${item.bg}`}>
                <h3 className={`${item.color} mb-3`} style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.title}</h3>
                <p className="text-slate-600" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-blue-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-4" style={{ fontSize: '2rem', fontWeight: 700 }}>{t('landing_cta_title')}</h2>
          <p className="text-blue-200 mb-8" style={{ fontSize: '1rem', lineHeight: 1.7 }}>{t('landing_cta_subtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-blue-900 rounded-xl hover:bg-blue-50 transition-colors"
              style={{ fontWeight: 700 }}
            >
              {t('landing_cta_create')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/properties"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-800 text-white border border-blue-700 rounded-xl hover:bg-blue-700 transition-colors"
              style={{ fontWeight: 500 }}
            >
              {t('landing_cta_browse')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
