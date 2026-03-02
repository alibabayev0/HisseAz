import React, { useEffect, useState, type ElementType } from 'react';
import { useNavigate, Link } from 'react-router';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, BarChart, Bar,
} from 'recharts';
import {
  TrendingUp, Building2, DollarSign, PieChart as PieIcon, ArrowUpRight, ArrowDownRight,
  ChevronRight, AlertTriangle, Calendar, ShoppingBag, Repeat2,
  BarChart2, Layers, ArrowRightLeft, CheckCircle, XCircle, Sparkles,
  Eye, EyeOff, ShieldCheck, Lock, Globe, Shield,
} from 'lucide-react';
import { useAuth, calcCurrentShareValue, calcNetMonthlyIncome } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { properties } from '../data/properties';

const COLORS = ['#1d4ed8', '#059669', '#7c3aed', '#d97706', '#e11d48'];

// ── Helpers ──────────────────────────────────────────────────────────────────

function getEnrichedPortfolio(portfolio: ReturnType<typeof useAuth>['portfolio']) {
  return portfolio.map((item) => {
    const prop = properties.find((p) => p.id === item.propertyId);
    if (!prop) return null;
    const totalExpenses = Object.values(prop.expenses).reduce((a, b) => a + b, 0);
    const currentShareValue = calcCurrentShareValue(item.purchaseDate, item.purchasePricePerShare, prop.annualAppreciation);
    const netMonthlyIncome = calcNetMonthlyIncome(item.sharesOwned, prop.monthlyRent, totalExpenses);
    const investedAmount = item.sharesOwned * item.purchasePricePerShare;
    const currentValue = item.sharesOwned * currentShareValue;
    const gainLoss = currentValue - investedAmount;
    const gainLossPct = (gainLoss / investedAmount) * 100;
    const ownershipPct = (item.sharesOwned / prop.totalShares) * 100;
    return { item, prop, totalExpenses, currentShareValue, netMonthlyIncome, investedAmount, currentValue, gainLoss, gainLossPct, ownershipPct };
  }).filter(Boolean) as NonNullable<ReturnType<typeof getEnrichedPortfolio>[number]>[];
}

function getPortfolioTotals(enriched: ReturnType<typeof getEnrichedPortfolio>) {
  const totalInvested = enriched.reduce((a, e) => a + e.investedAmount, 0);
  const totalCurrentValue = enriched.reduce((a, e) => a + e.currentValue, 0);
  const totalMonthlyIncome = enriched.reduce((a, e) => a + e.netMonthlyIncome, 0);
  const totalGainLoss = totalCurrentValue - totalInvested;
  const totalGainLossPct = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;
  return { totalInvested, totalCurrentValue, totalMonthlyIncome, totalGainLoss, totalGainLossPct };
}

function getProjectionData(totalCurrentValue: number) {
  return [0,1,2,3,4,5,6,7,8,9,10].map((y) => ({
    year: `Y${y}`,
    conservative: Math.round(totalCurrentValue * Math.pow(1.04, y)),
    moderate: Math.round(totalCurrentValue * Math.pow(1.07, y)),
    optimistic: Math.round(totalCurrentValue * Math.pow(1.11, y)),
  }));
}

function getIncomeChartData(transactions: ReturnType<typeof useAuth>['transactions']) {
  const months: Record<string, number> = {};
  const order = ['Mar-25','Apr-25','May-25','Jun-25','Jul-25','Aug-25','Sep-25','Oct-25','Nov-25','Dec-25','Jan-26','Feb-26'];
  order.forEach((m) => (months[m] = 0));
  const labels: Record<string, string> = {
    '2025-03':'Mar-25','2025-04':'Apr-25','2025-05':'May-25','2025-06':'Jun-25',
    '2025-07':'Jul-25','2025-08':'Aug-25','2025-09':'Sep-25','2025-10':'Oct-25',
    '2025-11':'Nov-25','2025-12':'Dec-25','2026-01':'Jan-26','2026-02':'Feb-26',
  };
  transactions.filter((t) => t.type === 'Rental Income' && t.amount > 0).forEach((t) => {
    const key = t.date.slice(0, 7);
    const label = labels[key];
    if (label) months[label] = (months[label] || 0) + t.amount;
  });
  return order.map((m) => ({ month: m, income: parseFloat(months[m].toFixed(2)) }));
}

const typeColors: Record<string, string> = {
  'Apartment': 'bg-blue-50 text-blue-700',
  'Retail Shop': 'bg-emerald-50 text-emerald-700',
  'Commercial Office': 'bg-violet-50 text-violet-700',
  'Mixed Use': 'bg-amber-50 text-amber-700',
};

// ── Overview Tab ──────────────────────────────────────────────────────────────
function OverviewTab() {
  const { portfolio, transactions } = useAuth();
  const { t } = useLanguage();
  const enriched = getEnrichedPortfolio(portfolio);
  const { totalInvested, totalCurrentValue, totalMonthlyIncome, totalGainLoss, totalGainLossPct } = getPortfolioTotals(enriched);
  const projData = getProjectionData(totalCurrentValue);
  const incomeData = getIncomeChartData(transactions);
  const pieData = enriched.map((e) => ({ name: e.prop.name, value: e.investedAmount }));

  if (enriched.length === 0) return null;

  const summaryCards = [
    { label: t('ov_total_invested'), value: `${totalInvested.toLocaleString()} AZN`, sub: `${enriched.length} ${t('ov_properties')}`, icon: DollarSign, iconColor: 'bg-blue-50 text-blue-600' },
    { label: t('ov_portfolio_value'), value: `${totalCurrentValue.toLocaleString()} AZN`, sub: `${totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toFixed(0)} AZN ${t('ov_gain')}`, icon: Building2, iconColor: 'bg-emerald-50 text-emerald-600', positive: totalGainLoss >= 0 },
    { label: t('ov_monthly_income'), value: `${totalMonthlyIncome.toFixed(2)} AZN`, sub: `${(totalMonthlyIncome * 12).toFixed(0)} AZN ${t('ov_per_year')}`, icon: TrendingUp, iconColor: 'bg-violet-50 text-violet-600' },
    { label: t('ov_total_return'), value: `${totalGainLossPct >= 0 ? '+' : ''}${totalGainLossPct.toFixed(1)}%`, sub: t('ov_since_first'), icon: PieIcon, iconColor: 'bg-amber-50 text-amber-600', positive: totalGainLossPct >= 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 ${c.iconColor} rounded-lg flex items-center justify-center`}>
                  <Icon style={{ width: '1.1rem', height: '1.1rem' }} />
                </div>
                {c.positive !== undefined && (
                  c.positive
                    ? <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                    : <ArrowDownRight className="w-4 h-4 text-red-500" />
                )}
              </div>
              <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '1.2rem' }}>{c.value}</p>
              <p className="text-slate-600" style={{ fontSize: '0.8rem', marginTop: 2 }}>{c.label}</p>
              <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.72rem' }}>{c.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Projection summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: t('ov_5yr_moderate'), value: projData[5]?.moderate, color: 'text-blue-700' },
          { label: t('ov_10yr_moderate'), value: projData[10]?.moderate, color: 'text-blue-900' },
          { label: t('ov_10yr_optimistic'), value: projData[10]?.optimistic, color: 'text-emerald-600' },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className={item.color} style={{ fontWeight: 700, fontSize: '1.1rem' }}>
              {item.value?.toLocaleString()} AZN
            </p>
            <p className="text-slate-500 mt-1" style={{ fontSize: '0.75rem' }}>{item.label}</p>
            <p className="text-amber-600 mt-1" style={{ fontSize: '0.68rem' }}>{t('ov_illustrative')}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Income Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-1" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t('ov_income_chart_title')}</h3>
          <p className="text-slate-400 mb-5" style={{ fontSize: '0.75rem' }}>{t('ov_income_chart_sub')}</p>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={incomeData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip formatter={(v: number) => [`${v.toFixed(2)} AZN`, t('ov_net_income')]} contentStyle={{ fontSize: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Area type="monotone" dataKey="income" stroke="#2563eb" strokeWidth={2.5} fill="url(#incGrad)" name={t('ov_net_income')} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t('ov_diversification')}</h3>
          <ResponsiveContainer width="100%" height={165}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={48} outerRadius={70} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`${v.toLocaleString()} AZN`]} contentStyle={{ fontSize: '0.78rem', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-1">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-slate-600 truncate max-w-[120px]" style={{ fontSize: '0.75rem' }}>{d.name}</span>
                </div>
                <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.75rem' }}>
                  {((d.value / (totalInvested || 1)) * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projection Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t('ov_proj_chart_title')}</h3>
            <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.75rem' }}>{t('ov_proj_chart_sub')}</p>
          </div>
          <span className="bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-lg" style={{ fontSize: '0.7rem', fontWeight: 600 }}>{t('ov_proj_only')}</span>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={projData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip formatter={(v: number) => [`${v.toLocaleString()} AZN`]} contentStyle={{ fontSize: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
            <Legend iconType="line" wrapperStyle={{ fontSize: '0.78rem' }} />
            <Line type="monotone" dataKey="conservative" stroke="#94a3b8" strokeWidth={2} dot={false} name={t('ov_conservative')} />
            <Line type="monotone" dataKey="moderate" stroke="#2563eb" strokeWidth={2.5} dot={false} name={t('ov_moderate')} />
            <Line type="monotone" dataKey="optimistic" stroke="#059669" strokeWidth={2} dot={false} name={t('ov_optimistic')} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ── Portfolio (My Properties) Tab ─────────────────────────────────────────────
function PortfolioTab() {
  const { portfolio } = useAuth();
  const { t } = useLanguage();
  const enriched = getEnrichedPortfolio(portfolio);

  if (enriched.length === 0) return null;

  return (
    <div className="space-y-6">
      {enriched.map(({ item, prop, currentShareValue, netMonthlyIncome, investedAmount, currentValue, gainLoss, gainLossPct, ownershipPct }) => {
        const userExpenses = Object.fromEntries(
          Object.entries(prop.expenses).map(([k, v]) => [k, (ownershipPct / 100) * v])
        );
        const userGrossRent = (ownershipPct / 100) * prop.monthlyRent;
        const annualNetIncome = netMonthlyIncome * 12;

        const projYears = [0, 1, 2, 3, 5];
        const propProj = projYears.map((y) => ({
          year: `Y${y}`,
          value: Math.round(currentValue * Math.pow(1 + prop.annualAppreciation / 100, y)),
        }));

        return (
          <div key={item.propertyId} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Header image */}
            <div className="relative h-36 overflow-hidden">
              <img src={prop.image} alt={prop.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20" />
              <div className="absolute inset-0 p-5 flex items-end justify-between">
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold mb-2 ${typeColors[prop.type]}`}>
                    {prop.type}
                  </span>
                  <h3 className="text-white" style={{ fontWeight: 700, fontSize: '1.05rem' }}>{prop.name}</h3>
                  <p className="text-white/70" style={{ fontSize: '0.78rem' }}>{prop.location}</p>
                </div>
                <Link to={`/properties/${prop.id}`} className="text-white/70 hover:text-white flex items-center gap-1" style={{ fontSize: '0.78rem' }}>
                  {t('pt_view')} <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6">
              {/* Key metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                  { label: t('pt_shares_owned'), value: `${item.sharesOwned} / ${prop.totalShares}` },
                  { label: t('pt_ownership'), value: `${ownershipPct.toFixed(1)}%` },
                  { label: t('pt_invested'), value: `${investedAmount.toLocaleString()} AZN` },
                  { label: t('pt_current_value'), value: `${currentValue.toLocaleString()} AZN`, highlight: true },
                ].map((s) => (
                  <div key={s.label} className={`rounded-lg p-3 ${s.highlight ? 'bg-blue-50' : 'bg-slate-50'}`}>
                    <p className={`${s.highlight ? 'text-blue-700' : 'text-slate-900'}`} style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.value}</p>
                    <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.7rem' }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Gain/Loss banner */}
              <div className={`flex items-center justify-between rounded-lg px-4 py-3 mb-6 ${gainLoss >= 0 ? 'bg-emerald-50 border border-emerald-100' : 'bg-red-50 border border-red-100'}`}>
                <div className="flex items-center gap-2">
                  {gainLoss >= 0
                    ? <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                    : <ArrowDownRight className="w-4 h-4 text-red-600" />}
                  <span className={gainLoss >= 0 ? 'text-emerald-700' : 'text-red-700'} style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                    {t('pt_gain_loss')}
                  </span>
                </div>
                <div className="text-right">
                  <span className={gainLoss >= 0 ? 'text-emerald-700' : 'text-red-600'} style={{ fontWeight: 700, fontSize: '1rem' }}>
                    {gainLoss >= 0 ? '+' : ''}{gainLoss.toFixed(0)} AZN
                  </span>
                  <span className={`ml-2 ${gainLoss >= 0 ? 'text-emerald-600' : 'text-red-600'}`} style={{ fontSize: '0.85rem' }}>
                    ({gainLossPct >= 0 ? '+' : ''}{gainLossPct.toFixed(1)}%)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Income & Expense Breakdown */}
                <div>
                  <p className="text-slate-600 mb-3" style={{ fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {t('pt_income_section')}
                  </p>
                  <div className="space-y-2 bg-slate-50 rounded-lg p-4">
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600" style={{ fontSize: '0.83rem' }}>{t('pt_gross_rent')}</span>
                      <span className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.83rem' }}>+ {userGrossRent.toFixed(2)} AZN</span>
                    </div>
                    {Object.entries(userExpenses).map(([k, v]) => (
                      <div key={k} className="flex justify-between py-0.5">
                        <span className="text-slate-500 capitalize" style={{ fontSize: '0.78rem' }}>{k} {t('pt_fee_suffix')}</span>
                        <span className="text-red-500" style={{ fontSize: '0.78rem' }}>– {v.toFixed(2)} AZN</span>
                      </div>
                    ))}
                    <div className="flex justify-between pt-2 border-t-2 border-slate-300">
                      <span className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.875rem' }}>{t('pt_net_monthly')}</span>
                      <span className="text-emerald-600" style={{ fontWeight: 700, fontSize: '0.95rem' }}>{netMonthlyIncome.toFixed(2)} AZN</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500" style={{ fontSize: '0.78rem' }}>{t('pt_net_annual')}</span>
                      <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.83rem' }}>{annualNetIncome.toFixed(0)} AZN</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500" style={{ fontSize: '0.78rem' }}>{t('pt_share_price')}</span>
                      <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.83rem' }}>{currentShareValue.toLocaleString()} AZN</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500" style={{ fontSize: '0.78rem' }}>{t('pt_purchase_date')}</span>
                      <span className="text-slate-700" style={{ fontWeight: 500, fontSize: '0.83rem' }}>{item.purchaseDate}</span>
                    </div>
                  </div>
                </div>

                {/* 5-year chart */}
                <div>
                  <p className="text-slate-600 mb-3" style={{ fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {t('pt_proj_value')} ({t('pt_moderate')} · {prop.annualAppreciation}% {t('pt_pa')})
                  </p>
                  <ResponsiveContainer width="100%" height={170}>
                    <BarChart data={propProj} barSize={32}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <Tooltip formatter={(v: number) => [`${v.toLocaleString()} AZN`]} contentStyle={{ fontSize: '0.8rem', borderRadius: '8px' }} />
                      <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-amber-600 mt-1" style={{ fontSize: '0.7rem' }}>{t('pt_proj_note')}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Transactions Tab ──────────────────────────────────────────────────────────
function TransactionsTab() {
  const { transactions } = useAuth();
  const { t } = useLanguage();

  const typeStyle = (type: string) => {
    if (type === 'Rental Income') return { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: TrendingUp };
    if (type === 'Share Purchase') return { bg: 'bg-blue-50', text: 'text-blue-700', icon: ShoppingBag };
    return { bg: 'bg-violet-50', text: 'text-violet-700', icon: Repeat2 };
  };

  const incomeTotal = transactions.filter((t) => t.type === 'Rental Income').reduce((a, t) => a + t.amount, 0);
  const purchaseTotal = transactions.filter((t) => t.type === 'Share Purchase').reduce((a, t) => a + Math.abs(t.amount), 0);
  const resaleTotal = transactions.filter((t) => t.type === 'Share Resale (Simulated)').reduce((a, t) => a + t.amount, 0);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: t('tx_income_total'), value: `+${incomeTotal.toFixed(2)} AZN`, color: 'text-emerald-600' },
          { label: t('tx_purchase_total'), value: `-${purchaseTotal.toLocaleString()} AZN`, color: 'text-blue-700' },
          { label: t('tx_resale_total'), value: `${resaleTotal > 0 ? '+' : ''}${resaleTotal.toFixed(2)} AZN`, color: 'text-violet-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-4">
            <p className={s.color} style={{ fontWeight: 700, fontSize: '1rem' }}>{s.value}</p>
            <p className="text-slate-500 mt-0.5" style={{ fontSize: '0.78rem' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Transaction list */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t('tx_all_title')}</h3>
          <span className="bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-lg" style={{ fontSize: '0.7rem', fontWeight: 600 }}>{t('tx_demo_badge')}</span>
        </div>
        {transactions.length === 0 ? (
          <div className="py-16 text-center text-slate-400" style={{ fontSize: '0.9rem' }}>{t('tx_empty')}</div>
        ) : (
          <div className="divide-y divide-slate-50">
            {transactions.map((tx) => {
              const { bg, text, icon: Icon } = typeStyle(tx.type);
              const isNeg = tx.amount < 0;
              return (
                <div key={tx.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                  <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${text}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-slate-800" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{tx.type}</p>
                      <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded" style={{ fontSize: '0.68rem', fontWeight: 500 }}>
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-slate-400 truncate" style={{ fontSize: '0.75rem' }}>
                      {tx.propertyName}
                      {tx.shares && tx.amountPerShare ? ` · ${tx.shares} ${t('tx_shares_at')} ${tx.amountPerShare.toLocaleString()} AZN` : ''}
                    </p>
                    {tx.note && <p className="text-slate-400" style={{ fontSize: '0.7rem' }}>{tx.note}</p>}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={isNeg ? 'text-red-600' : 'text-emerald-600'} style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      {isNeg ? '' : '+'}{tx.amount.toFixed(2)} AZN
                    </p>
                    <div className="flex items-center gap-1 justify-end text-slate-400 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span style={{ fontSize: '0.72rem' }}>{tx.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Liquidity Tab ─────────────────────────────────────────────────────────────
function LiquidityTab() {
  const { portfolio, sellShares } = useAuth();
  const { t } = useLanguage();
  const enriched = getEnrichedPortfolio(portfolio);
  const [sellInputs, setSellInputs] = useState<Record<string, number>>({});
  const [confirming, setConfirming] = useState<string | null>(null);
  const [recentlySold, setRecentlySold] = useState<string[]>([]);

  const handleConfirmSale = (propertyId: string) => {
    const shares = sellInputs[propertyId] ?? 1;
    const result = sellShares(propertyId, shares);
    if (result) {
      setRecentlySold((prev) => [...prev, propertyId + '-' + Date.now()]);
      setConfirming(null);
      setSellInputs((prev) => { const n = { ...prev }; delete n[propertyId]; return n; });
    }
  };

  if (enriched.length === 0) return null;

  return (
    <div className="space-y-5">
      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-amber-800" style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>
          {t('liq_warning')}
        </p>
      </div>

      {recentlySold.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <p className="text-emerald-800" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            {t('liq_sale_confirmed')}
          </p>
        </div>
      )}

      {enriched.map(({ item, prop, currentShareValue, investedAmount, currentValue, gainLoss, gainLossPct }) => {
        const sharesToSell = sellInputs[item.propertyId] ?? 1;
        const maxShares = item.sharesOwned;
        const estimatedProceeds = sharesToSell * currentShareValue;
        const originalCostForSale = sharesToSell * item.purchasePricePerShare;
        const saleGainLoss = estimatedProceeds - originalCostForSale;
        const isConfirming = confirming === item.propertyId;

        return (
          <div key={item.propertyId} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Property header */}
            <div className="flex items-center gap-4 p-5 border-b border-slate-100">
              <img src={prop.image} alt={prop.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <h3 className="text-slate-900 truncate" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{prop.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold flex-shrink-0 ${typeColors[prop.type]}`}>{prop.type}</span>
                </div>
                <p className="text-slate-400" style={{ fontSize: '0.78rem' }}>{prop.location}</p>
              </div>
            </div>

            <div className="p-5">
              {/* Position metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                <div className="bg-slate-50 rounded-lg p-3">
                  <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.sharesOwned}</p>
                  <p className="text-slate-400" style={{ fontSize: '0.7rem' }}>{t('liq_shares_owned')}</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3">
                  <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>{investedAmount.toLocaleString()} AZN</p>
                  <p className="text-slate-400" style={{ fontSize: '0.7rem' }}>{t('liq_original_cost')}</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-blue-700" style={{ fontWeight: 700, fontSize: '0.95rem' }}>{currentValue.toLocaleString()} AZN</p>
                  <p className="text-slate-400" style={{ fontSize: '0.7rem' }}>{t('liq_current_value')}</p>
                </div>
                <div className={`rounded-lg p-3 ${gainLoss >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                  <p className={gainLoss >= 0 ? 'text-emerald-700' : 'text-red-600'} style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    {gainLoss >= 0 ? '+' : ''}{gainLoss.toFixed(0)} AZN
                  </p>
                  <p className="text-slate-400" style={{ fontSize: '0.7rem' }}>
                    {gainLossPct >= 0 ? '+' : ''}{gainLossPct.toFixed(1)}% {t('liq_gain_label')}
                  </p>
                </div>
              </div>

              {/* Sell simulator */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
                <p className="text-slate-700 mb-4" style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                  {t('liq_simulate_title')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-slate-600 mb-2 block" style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                      {t('liq_shares_to_sell')} (1 – {maxShares})
                    </label>
                    <div className="flex items-center gap-3 mb-3">
                      <button
                        onClick={() => setSellInputs((p) => ({ ...p, [item.propertyId]: Math.max(1, (p[item.propertyId] ?? 1) - 1) }))}
                        className="w-9 h-9 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center"
                        style={{ fontWeight: 700, fontSize: '1.1rem' }}
                      >–</button>
                      <input
                        type="number"
                        value={sharesToSell}
                        min={1}
                        max={maxShares}
                        onChange={(e) => setSellInputs((p) => ({ ...p, [item.propertyId]: Math.min(maxShares, Math.max(1, parseInt(e.target.value) || 1)) }))}
                        className="flex-1 text-center py-2 border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-400"
                        style={{ fontWeight: 600 }}
                      />
                      <button
                        onClick={() => setSellInputs((p) => ({ ...p, [item.propertyId]: Math.min(maxShares, (p[item.propertyId] ?? 1) + 1) }))}
                        className="w-9 h-9 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center"
                        style={{ fontWeight: 700, fontSize: '1.1rem' }}
                      >+</button>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={maxShares}
                      value={sharesToSell}
                      onChange={(e) => setSellInputs((p) => ({ ...p, [item.propertyId]: parseInt(e.target.value) }))}
                      className="w-full accent-blue-600"
                    />
                    <div className="flex justify-between mt-1">
                      <span className="text-slate-400" style={{ fontSize: '0.7rem' }}>1 {t('liq_share')}</span>
                      <span className="text-slate-400" style={{ fontSize: '0.7rem' }}>{maxShares} ({t('liq_full')})</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { label: t('liq_est_price'), value: `${currentShareValue.toLocaleString()} AZN`, style: 'text-slate-800' },
                      { label: t('liq_shares_label'), value: `${sharesToSell}`, style: 'text-slate-800' },
                      { label: t('liq_est_proceeds'), value: `${estimatedProceeds.toLocaleString()} AZN`, style: 'text-blue-700 font-bold' },
                    ].map((r, i) => (
                      <div key={i} className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-500" style={{ fontSize: '0.82rem' }}>{r.label}</span>
                        <span className={r.style} style={{ fontWeight: 600, fontSize: '0.85rem' }}>{r.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between">
                      <span className="text-slate-500" style={{ fontSize: '0.82rem' }}>{t('liq_proj_gain')}</span>
                      <span className={saleGainLoss >= 0 ? 'text-emerald-600' : 'text-red-600'} style={{ fontWeight: 700, fontSize: '0.875rem' }}>
                        {saleGainLoss >= 0 ? '+' : ''}{saleGainLoss.toFixed(0)} AZN
                      </span>
                    </div>
                    {item.sharesOwned > sharesToSell && (
                      <div className="flex justify-between text-slate-400 border-t border-slate-200 pt-2">
                        <span style={{ fontSize: '0.75rem' }}>{t('liq_remaining')}</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{item.sharesOwned - sharesToSell}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Confirm flow */}
                {!isConfirming ? (
                  <button
                    onClick={() => setConfirming(item.propertyId)}
                    className="mt-4 w-full py-2.5 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-colors"
                    style={{ fontWeight: 600, fontSize: '0.875rem' }}
                  >
                    {t('liq_simulate_btn')} {sharesToSell} {sharesToSell > 1 ? t('liq_shares') : t('liq_share')}
                  </button>
                ) : (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-amber-800 mb-3" style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                      {t('liq_confirm_title')}
                    </p>
                    <p className="text-amber-700 mb-4" style={{ fontSize: '0.8rem', lineHeight: 1.55 }}>
                      {t('liq_confirm_body_prefix')} {sharesToSell} {sharesToSell > 1 ? t('liq_shares') : t('liq_share')} {t('liq_confirm_body_of')} {prop.name} {t('liq_confirm_body_for')}{' '}
                      <strong>{estimatedProceeds.toLocaleString()} AZN</strong>. {t('liq_confirm_body_note')}
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleConfirmSale(item.propertyId)}
                        className="flex-1 py-2.5 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
                        style={{ fontWeight: 600, fontSize: '0.875rem' }}
                      >
                        <CheckCircle className="w-4 h-4" />
                        {t('liq_confirm_btn')}
                      </button>
                      <button
                        onClick={() => setConfirming(null)}
                        className="flex-1 py-2.5 bg-white text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                        style={{ fontWeight: 500, fontSize: '0.875rem' }}
                      >
                        <XCircle className="w-4 h-4" />
                        {t('liq_cancel')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Privacy Tab ───────────────────────────────────────────────────────────────
function PrivacyTab() {
  const { user, portfolio, publicVisible, anonymousId, updatePrivacy } = useAuth();
  const { t } = useLanguage();
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const parts = user.name.trim().split(/\s+/);
  const displayNamePublic = parts.length >= 2 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : user.name;
  const displayNameAnon = `Investor #${anonymousId}`;

  const propertiesWithShares = portfolio
    .map((p) => properties.find((prop) => prop.id === p.propertyId))
    .filter(Boolean) as typeof properties;

  const handleToggle = (val: boolean) => {
    updatePrivacy(val);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Main Toggle Card */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3 flex-wrap">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-900" style={{ fontWeight: 600, fontSize: '1rem' }}>{t('priv_title')}</h3>
            <p className="text-slate-400" style={{ fontSize: '0.75rem' }}>{t('priv_subtitle')}</p>
          </div>
          {saved && (
            <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-700" style={{ fontSize: '0.78rem', fontWeight: 600 }}>{t('priv_saved')}</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {/* Public option */}
            <button
              onClick={() => handleToggle(true)}
              className={`text-left rounded-xl border-2 p-5 transition-all ${
                publicVisible ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${publicVisible ? 'bg-blue-100' : 'bg-slate-100'}`}>
                  <Globe className={`w-5 h-5 ${publicVisible ? 'text-blue-600' : 'text-slate-400'}`} />
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${publicVisible ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                  {publicVisible && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
              </div>
              <p className={publicVisible ? 'text-blue-900' : 'text-slate-700'} style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                {t('priv_public_label')}
              </p>
              <p className={`mt-1 ${publicVisible ? 'text-blue-700' : 'text-slate-500'}`} style={{ fontSize: '0.78rem', lineHeight: 1.55 }}>
                {t('priv_public_desc')}
              </p>
              <div className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${publicVisible ? 'bg-blue-100 border border-blue-200' : 'bg-slate-100 border border-slate-200'}`}>
                <Eye className={`w-3.5 h-3.5 ${publicVisible ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className={publicVisible ? 'text-blue-700' : 'text-slate-500'} style={{ fontWeight: 600, fontSize: '0.8rem' }}>
                  {displayNamePublic}
                </span>
                {publicVisible && (
                  <span className="inline-flex items-center gap-0.5 bg-blue-500 text-white px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600 }}>
                    <ShieldCheck className="w-2.5 h-2.5" />
                    {t('priv_verified')}
                  </span>
                )}
              </div>
            </button>

            {/* Anonymous option */}
            <button
              onClick={() => handleToggle(false)}
              className={`text-left rounded-xl border-2 p-5 transition-all ${
                !publicVisible ? 'border-slate-600 bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${!publicVisible ? 'bg-slate-200' : 'bg-slate-100'}`}>
                  <Lock className={`w-5 h-5 ${!publicVisible ? 'text-slate-700' : 'text-slate-400'}`} />
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${!publicVisible ? 'border-slate-600 bg-slate-600' : 'border-slate-300'}`}>
                  {!publicVisible && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
              </div>
              <p className={!publicVisible ? 'text-slate-900' : 'text-slate-700'} style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                {t('priv_anon_label')}
              </p>
              <p className={`mt-1 ${!publicVisible ? 'text-slate-600' : 'text-slate-500'}`} style={{ fontSize: '0.78rem', lineHeight: 1.55 }}>
                {t('priv_anon_desc')}
              </p>
              <div className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${!publicVisible ? 'bg-slate-200 border border-slate-300' : 'bg-slate-100 border border-slate-200'}`}>
                <EyeOff className={`w-3.5 h-3.5 ${!publicVisible ? 'text-slate-600' : 'text-slate-400'}`} />
                <span className={!publicVisible ? 'text-slate-700' : 'text-slate-500'} style={{ fontWeight: 600, fontSize: '0.8rem' }}>
                  {displayNameAnon}
                </span>
              </div>
            </button>
          </div>

          {/* Status bar */}
          <div className={`rounded-xl border p-4 flex items-center gap-4 ${publicVisible ? 'bg-blue-50 border-blue-200' : 'bg-slate-100 border-slate-200'}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${publicVisible ? 'bg-blue-100' : 'bg-slate-200'}`}>
              {publicVisible ? <Eye className="w-5 h-5 text-blue-600" /> : <EyeOff className="w-5 h-5 text-slate-500" />}
            </div>
            <div>
              <p className={publicVisible ? 'text-blue-900' : 'text-slate-700'} style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                {publicVisible ? t('priv_status_public') : t('priv_status_anon')}
              </p>
              <p className={publicVisible ? 'text-blue-700' : 'text-slate-500'} style={{ fontSize: '0.78rem' }}>
                {t('priv_appearing_as')} "{publicVisible ? displayNamePublic : displayNameAnon}" {t('priv_on_all_lists')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-slate-900 mb-1" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t('priv_how_appear')}</h3>
        <p className="text-slate-500 mb-5" style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>{t('priv_how_appear_sub')}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* Public preview */}
          <div className={`rounded-xl border-2 p-4 transition-all ${publicVisible ? 'border-blue-300 bg-blue-50' : 'border-slate-200 bg-white opacity-60'}`}>
            <div className="flex items-center gap-1.5 mb-3">
              <Eye className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-blue-700" style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {t('priv_public_mode')}
              </span>
              {publicVisible && <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded ml-auto" style={{ fontSize: '0.62rem', fontWeight: 600 }}>{t('priv_active')}</span>}
            </div>
            <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-blue-100">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Eye className="w-4 h-4 text-blue-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-slate-800" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{displayNamePublic}</span>
                  <span className="inline-flex items-center gap-0.5 bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600 }}>
                    <ShieldCheck className="w-2.5 h-2.5" />
                    {t('priv_verified')}
                  </span>
                  <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600 }}>You</span>
                </div>
                <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>{t('priv_first_last')}</p>
              </div>
            </div>
          </div>

          {/* Anonymous preview */}
          <div className={`rounded-xl border-2 p-4 transition-all ${!publicVisible ? 'border-slate-400 bg-slate-50' : 'border-slate-200 bg-white opacity-60'}`}>
            <div className="flex items-center gap-1.5 mb-3">
              <EyeOff className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-600" style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {t('priv_anon_mode')}
              </span>
              {!publicVisible && <span className="bg-slate-700 text-white px-1.5 py-0.5 rounded ml-auto" style={{ fontSize: '0.62rem', fontWeight: 600 }}>{t('priv_active')}</span>}
            </div>
            <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-slate-200">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                <EyeOff className="w-4 h-4 text-slate-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-600" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{displayNameAnon}</span>
                  <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600 }}>You</span>
                </div>
                <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>{t('priv_real_hidden')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Properties list */}
        {propertiesWithShares.length > 0 && (
          <div>
            <p className="text-slate-600 mb-3" style={{ fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {t('priv_properties_title')}
            </p>
            <div className="space-y-2">
              {propertiesWithShares.map((prop) => {
                const item = portfolio.find((p) => p.propertyId === prop.id);
                const ownershipPct = item ? ((item.sharesOwned / prop.totalShares) * 100).toFixed(1) : '0';
                return (
                  <div key={prop.id} className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-3">
                      <img src={prop.image} alt={prop.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                      <div>
                        <p className="text-slate-700" style={{ fontWeight: 500, fontSize: '0.83rem' }}>{prop.name}</p>
                        <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>
                          {item?.sharesOwned} {t('priv_shares_label')} · {ownershipPct}% {t('priv_ownership_label')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded ${publicVisible ? 'bg-blue-50 text-blue-600' : 'bg-slate-200 text-slate-500'}`} style={{ fontSize: '0.72rem' }}>
                        {publicVisible
                          ? <><Eye className="w-3 h-3 mr-0.5" />{t('priv_public_badge')}</>
                          : <><EyeOff className="w-3 h-3 mr-0.5" />{t('priv_hidden_badge')}</>}
                      </div>
                      <Link to={`/properties/${prop.id}`} className="text-blue-500 hover:text-blue-700 p-1">
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Always shown */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-slate-900 mb-4" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t('priv_always_title')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50', label: t('priv_ownership_pct'), note: t('priv_ownership_pct_note') },
            { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50', label: t('priv_share_count'), note: t('priv_share_count_note') },
            { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50', label: t('priv_portfolio_reports'), note: t('priv_portfolio_reports_note') },
            { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50', label: t('priv_income_dist'), note: t('priv_income_dist_note') },
            { icon: XCircle, color: 'text-slate-300', bg: 'bg-slate-50', label: t('priv_full_name_anon'), note: t('priv_full_name_anon_note') },
            { icon: XCircle, color: 'text-slate-300', bg: 'bg-slate-50', label: t('priv_email'), note: t('priv_email_note') },
          ].map((it) => {
            const Icon = it.icon;
            return (
              <div key={it.label} className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className={`w-8 h-8 ${it.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-4 h-4 ${it.color}`} />
                </div>
                <div>
                  <p className="text-slate-700" style={{ fontWeight: 500, fontSize: '0.83rem' }}>{it.label}</p>
                  <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>{it.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Demo notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-amber-800" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>
          <strong>{t('priv_demo_notice_bold')}</strong>{' '}
          {t('priv_demo_notice').replace(t('priv_demo_notice_bold'), '').trim()}
        </p>
      </div>
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
function EmptyPortfolioState() {
  const { loadDemoPortfolio } = useAuth();
  const { t } = useLanguage();
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <Building2 className="w-8 h-8 text-blue-600" />
      </div>
      <h3 className="text-slate-900 mb-2" style={{ fontWeight: 700, fontSize: '1.1rem' }}>{t('empty_title')}</h3>
      <p className="text-slate-500 max-w-sm mx-auto mb-6" style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>
        {t('empty_subtitle')}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={loadDemoPortfolio}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-colors"
          style={{ fontWeight: 600 }}
        >
          <Sparkles className="w-4 h-4" />
          {t('empty_load_demo')}
        </button>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-700 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
          style={{ fontWeight: 500 }}
        >
          {t('empty_browse')}
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <p className="text-slate-400 mt-4" style={{ fontSize: '0.75rem' }}>{t('empty_note')}</p>
    </div>
  );
}

// ── Tab config ────────────────────────────────────────────────────────────────
type TabValue = 'overview' | 'portfolio' | 'transactions' | 'liquidity' | 'privacy';

// ── Main Dashboard ────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const { user, portfolio, transactions } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabValue>('overview');

  useEffect(() => {
    if (!user) navigate('/login', { replace: true });
  }, [user, navigate]);

  if (!user) return null;

  const hasPortfolio = portfolio.length > 0;

  const tabItems: { value: TabValue; icon: ElementType; count?: number }[] = [
    { value: 'overview', icon: BarChart2 },
    { value: 'portfolio', icon: Layers },
    { value: 'transactions', icon: ArrowRightLeft, count: transactions.length },
    { value: 'liquidity', icon: Repeat2 },
    { value: 'privacy', icon: Shield },
  ];

  const tabLabels: Record<TabValue, string> = {
    overview: t('dash_tab_overview'),
    portfolio: t('dash_tab_properties'),
    transactions: t('dash_tab_transactions'),
    liquidity: t('dash_tab_liquidity'),
    privacy: t('dash_tab_privacy'),
  };

  const tabContent: Record<TabValue, React.ReactNode> = {
    overview: <OverviewTab />,
    portfolio: <PortfolioTab />,
    transactions: <TransactionsTab />,
    liquidity: <LiquidityTab />,
    privacy: <PrivacyTab />,
  };

  const renderTabs = (onlyActive?: TabValue) => {
    if (onlyActive) return tabContent[onlyActive];
    return tabContent[activeTab];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-blue-600" style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {t('dash_badge')}
            </p>
            <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded" style={{ fontSize: '0.68rem', fontWeight: 600 }}>{t('dash_demo')}</span>
          </div>
          <h1 className="text-slate-900 mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            {t('dash_welcome')}, {user.name.split(' ')[0]}
          </h1>
          <p className="text-slate-500" style={{ fontSize: '0.875rem' }}>
            {user.email} · {t('dash_member_since')} {user.joinDate} · {t('dash_demo_account')}
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <Link
            to="/properties"
            className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
            style={{ fontSize: '0.875rem', fontWeight: 600 }}
          >
            {t('dash_add_property')}
          </Link>
        </div>
      </div>

      {!hasPortfolio ? (
        <div className="space-y-6">
          <EmptyPortfolioState />
          {/* Privacy tab accessible when no portfolio */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <button
              onClick={() => {}}
              className="flex items-center gap-3 w-full px-6 py-5 border-b border-slate-100 bg-blue-50"
            >
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-blue-900" style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t('dash_tab_privacy')}</span>
            </button>
            <div className="p-6">
              <PrivacyTab />
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* ── MOBILE NAV: Vertical stacked list (< md) ──────────────────── */}
          <div className="md:hidden mb-6">
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
              {tabItems.map(({ value, icon: Icon, count }) => {
                const isActive = activeTab === value;
                return (
                  <button
                    key={value}
                    onClick={() => setActiveTab(value)}
                    className={`flex items-center gap-4 w-full px-5 py-4 transition-colors ${
                      isActive
                        ? 'bg-blue-50 border-l-4 border-blue-600'
                        : 'bg-white hover:bg-slate-50 border-l-4 border-transparent'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isActive ? 'bg-blue-100' : 'bg-slate-100'
                    }`}>
                      <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} style={{ width: '1.1rem', height: '1.1rem' }} />
                    </div>
                    <span
                      className={`flex-1 text-left ${isActive ? 'text-blue-900' : 'text-slate-700'}`}
                      style={{ fontWeight: isActive ? 700 : 500, fontSize: '0.9rem' }}
                    >
                      {tabLabels[value]}
                    </span>
                    {count !== undefined && (
                      <span className={`px-2 py-0.5 rounded-full text-xs ${isActive ? 'bg-blue-200 text-blue-800' : 'bg-slate-100 text-slate-500'}`} style={{ fontSize: '0.7rem', fontWeight: 600 }}>
                        {count}
                      </span>
                    )}
                    <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-300'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── DESKTOP NAV: Horizontal pills (≥ md) ─────────────────────── */}
          <div className="hidden md:flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1.5 mb-7 overflow-x-auto">
            {tabItems.map(({ value, icon: Icon, count }) => (
              <button
                key={value}
                onClick={() => setActiveTab(value)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all flex-shrink-0 ${
                  activeTab === value
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                style={{ fontSize: '0.875rem', fontWeight: activeTab === value ? 600 : 400 }}
              >
                <Icon style={{ width: '1rem', height: '1rem' }} />
                {tabLabels[value]}
                {count !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded text-xs ${activeTab === value ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-500'}`}
                    style={{ fontSize: '0.68rem' }}
                  >
                    {count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {renderTabs()}
        </div>
      )}
    </div>
  );
}
