import { Link } from 'react-router';
import {
  RefreshCw, Clock, TrendingUp, AlertTriangle, ArrowRight,
  CheckCircle, XCircle, Calendar, Users, BarChart2,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function LiquidityPage() {
  const { t } = useLanguage();

  const exitOptions = [
    {
      icon: RefreshCw,
      title: 'Internal Share Resale Marketplace',
      badge: 'Primary Option',
      badgeColor: 'bg-blue-50 text-blue-700 border border-blue-100',
      description: 'Shareholders may list their shares for resale to other registered investors on the internal marketplace. This allows partial or full exit without requiring the underlying property to be sold.',
      details: [
        'List shares at agreed market price',
        'Matched with eligible buyers on platform',
        'Transfer completed upon buyer payment',
        'No early redemption guarantee',
      ],
      timing: 'Ongoing, subject to buyer availability',
      risk: 'High',
      riskColor: 'text-red-500',
    },
    {
      icon: Calendar,
      title: 'Quarterly Resale Windows',
      badge: 'Structured Option',
      badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
      description: 'On a quarterly basis, the platform facilitates a structured resale window where investors may exit all or a portion of their position. Pricing is based on the latest independent property valuation.',
      details: [
        'Q1, Q2, Q3, Q4 resale windows',
        'Based on current independent valuation',
        'Pro-rated allocation if demand exceeds supply',
        'Minimum 30-day advance notice required',
      ],
      timing: 'Every quarter (January, April, July, October)',
      risk: 'Medium',
      riskColor: 'text-amber-500',
    },
    {
      icon: TrendingUp,
      title: 'Full Property Sale Exit',
      badge: 'Long-term Option',
      badgeColor: 'bg-violet-50 text-violet-700 border border-violet-100',
      description: 'After a defined holding period (typically 5–7 years), shareholders may vote to initiate a full property sale through the SPV. All proceeds are distributed proportionally to shareholders after settlement costs.',
      details: [
        'Minimum holding period: 5 years',
        'Requires supermajority shareholder vote (75%+)',
        'Professional property valuation required',
        'Proceeds distributed after transaction costs',
      ],
      timing: 'After minimum holding period',
      risk: 'Low',
      riskColor: 'text-emerald-600',
    },
  ];

  const riskFactors = [
    {
      icon: XCircle,
      color: 'text-red-500',
      title: 'No Guaranteed Liquidity',
      description: 'Unlike publicly traded securities, fractional property shares are not listed on any regulated exchange. Exit depends entirely on finding a willing buyer or triggering a formal property sale process.',
    },
    {
      icon: AlertTriangle,
      color: 'text-amber-500',
      title: 'Market Condition Dependency',
      description: 'The ability to resell shares at a desired price depends on prevailing real estate market conditions in Baku. A downturn in property values may reduce the achievable resale price.',
    },
    {
      icon: Clock,
      color: 'text-blue-500',
      title: 'Time to Exit May Be Extended',
      description: 'Resale through the internal marketplace or quarterly windows may take longer than expected if buyer interest is limited. Investors should consider their own liquidity needs before investing.',
    },
    {
      icon: Users,
      color: 'text-violet-500',
      title: 'Buyer Availability Required',
      description: "The platform does not guarantee a buyer for listed shares. If no buyer is found during a resale window, the investor's position remains active until the next available window or a full property sale.",
    },
  ];

  const timeline = [
    { phase: 'Year 0–1', event: 'Property acquisition & SPV registration', status: 'lock' },
    { phase: 'Year 1+', event: 'Internal marketplace active for share resale', status: 'active' },
    { phase: 'Year 1+', event: 'Quarterly resale windows open', status: 'active' },
    { phase: 'Year 5+', event: 'Full property sale vote eligible', status: 'future' },
    { phase: 'Year 5–7', event: 'Expected full exit opportunity', status: 'future' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <p className="text-blue-600 mb-1" style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {t('liq_page_badge')}
        </p>
        <h1 className="text-slate-900 mb-3" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          {t('liq_page_title')}
        </h1>
        <p className="text-slate-600 max-w-2xl" style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
          {t('liq_page_subtitle')}
        </p>
      </div>

      {/* Important Banner */}
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 mb-10 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-amber-900" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            {t('liq_page_demo_notice')}
          </p>
          <div className="flex gap-3 mt-3">
            <Link to="/dashboard" className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-100 text-amber-900 rounded-lg hover:bg-amber-200 transition-colors" style={{ fontSize: '0.83rem', fontWeight: 600 }}>
              {t('liq_page_see_portfolio')} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/dashboard" className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-amber-200 text-amber-800 rounded-lg hover:bg-amber-50 transition-colors" style={{ fontSize: '0.83rem' }}>
              {t('liq_page_simulate')}
            </Link>
          </div>
        </div>
      </div>

      {/* Exit Options */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {exitOptions.map((opt) => {
          const Icon = opt.icon;
          return (
            <div key={opt.title} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 bg-slate-50 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-slate-600" />
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${opt.badgeColor}`}>{opt.badge}</span>
              </div>
              <h3 className="text-slate-900 mb-2" style={{ fontWeight: 700, fontSize: '1rem' }}>{opt.title}</h3>
              <p className="text-slate-500 mb-4" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>{opt.description}</p>
              <ul className="space-y-2 mb-5">
                {opt.details.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600" style={{ fontSize: '0.82rem' }}>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-slate-100 pt-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400" style={{ fontSize: '0.75rem', fontWeight: 600 }}>{t('liq_page_timing')}</span>
                  <span className="text-slate-600" style={{ fontSize: '0.78rem' }}>{opt.timing}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400" style={{ fontSize: '0.75rem', fontWeight: 600 }}>{t('liq_page_liquidity_risk')}</span>
                  <span className={`${opt.riskColor}`} style={{ fontSize: '0.78rem', fontWeight: 600 }}>{opt.risk}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Risk Factors */}
      <div className="mb-12">
        <h2 className="text-slate-900 mb-2" style={{ fontWeight: 700, fontSize: '1.25rem' }}>{t('liq_page_risk_factors_title')}</h2>
        <p className="text-slate-500 mb-6" style={{ fontSize: '0.9rem' }}>{t('liq_page_risk_subtitle')}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {riskFactors.map((rf) => {
            const Icon = rf.icon;
            return (
              <div key={rf.title} className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4">
                <div className="w-9 h-9 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className={`w-4.5 h-4.5 ${rf.color}`} style={{ width: '1.1rem', height: '1.1rem' }} />
                </div>
                <div>
                  <h3 className="text-slate-900 mb-1" style={{ fontWeight: 600, fontSize: '0.9rem' }}>{rf.title}</h3>
                  <p className="text-slate-500" style={{ fontSize: '0.83rem', lineHeight: 1.6 }}>{rf.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
        <h2 className="text-slate-900 mb-6" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Illustrative Exit Timeline</h2>
        <div className="space-y-3">
          {timeline.map((t_item) => (
            <div key={t_item.event} className="flex items-center gap-4">
              <div className={`w-20 flex-shrink-0 px-2.5 py-1 rounded text-center ${
                t_item.status === 'lock' ? 'bg-slate-100 text-slate-600' :
                t_item.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'
              }`} style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                {t_item.phase}
              </div>
              <div className="flex-1 flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  t_item.status === 'lock' ? 'bg-slate-300' :
                  t_item.status === 'active' ? 'bg-emerald-400' : 'bg-blue-400'
                }`} />
                <span className="text-slate-600" style={{ fontSize: '0.85rem' }}>{t_item.event}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
        <h3 className="text-slate-800 mb-2" style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t('liq_page_disclaimer_title')}</h3>
        <p className="text-slate-500" style={{ fontSize: '0.83rem', lineHeight: 1.7 }}>
          {t('liq_page_disclaimer_body')}
        </p>
      </div>
    </div>
  );
}