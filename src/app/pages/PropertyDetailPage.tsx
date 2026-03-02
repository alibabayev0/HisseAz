import { useParams, Link } from 'react-router';
import { useState } from 'react';
import {
  MapPin, ArrowLeft, TrendingUp, Users, Calendar, Maximize2,
  Info, AlertTriangle, ChevronRight, Calculator, Eye, EyeOff, Shield,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar,
} from 'recharts';
import { properties, getProjectionData } from '../data/properties';
import { ShareholdersSection } from '../components/ShareholdersSection';
import { ActivityFeed } from '../components/ActivityFeed';

const typeColors: Record<string, string> = {
  'Apartment': 'bg-blue-50 text-blue-700 border-blue-100',
  'Retail Shop': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'Commercial Office': 'bg-violet-50 text-violet-700 border-violet-100',
  'Mixed Use': 'bg-amber-50 text-amber-700 border-amber-100',
};

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [sharesWanted, setSharesWanted] = useState(1);
  const { user, publicVisible, anonymousId, portfolio } = useAuth();
  const { t } = useLanguage();

  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">Property not found.</p>
        <Link to="/properties" className="mt-4 inline-block text-blue-600">← Back to Properties</Link>
      </div>
    );
  }
  const projData = getProjectionData(property);
  const fundingPct = Math.round((property.fundedShares / property.totalShares) * 100);
  const totalExpenses = Object.values(property.expenses).reduce((a, b) => a + b, 0);
  const netMonthlyIncome = property.monthlyRent - totalExpenses;
  const netAnnualIncome = netMonthlyIncome * 12;

  // Share calculator
  const maxAvailable = property.totalShares - property.fundedShares;
  const investAmount = sharesWanted * property.sharePrice;
  const monthlyIncomeForShares = (sharesWanted / property.totalShares) * netMonthlyIncome;
  const ownershipPct = ((sharesWanted / property.totalShares) * 100).toFixed(1);

  const expenseData = [
    { name: 'Management', value: property.expenses.management },
    { name: 'Maintenance', value: property.expenses.maintenance },
    { name: 'Insurance', value: property.expenses.insurance },
    { name: 'Tax', value: property.expenses.tax },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-slate-500">
        <Link to="/properties" className="flex items-center gap-1 hover:text-blue-600 transition-colors" style={{ fontSize: '0.875rem' }}>
          <ArrowLeft className="w-4 h-4" />
          {t('nav_properties')}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-700" style={{ fontSize: '0.875rem' }}>{property.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header Card */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="relative h-72 overflow-hidden">
              <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${typeColors[property.type]}`}>
                  {property.type}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h1 className="text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{property.name}</h1>
                <div className="flex items-center gap-1 text-white/80 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span style={{ fontSize: '0.85rem' }}>{property.location}</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Est. Annual Yield', value: `${property.annualYield}%`, color: 'text-emerald-600' },
                  { label: 'Share Price', value: `${property.sharePrice.toLocaleString()} AZN` },
                  { label: 'Monthly Rent', value: `${property.monthlyRent.toLocaleString()} AZN` },
                  { label: 'Property Value', value: `${property.totalValue.toLocaleString()} AZN` },
                ].map((s) => (
                  <div key={s.label} className="bg-slate-50 rounded-lg p-3 text-center">
                    <p className={`${s.color || 'text-slate-900'}`} style={{ fontWeight: 700, fontSize: '1.1rem' }}>{s.value}</p>
                    <p className="text-slate-500" style={{ fontSize: '0.72rem' }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Property Details */}
              <div className="grid grid-cols-3 gap-4 mb-5 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{property.size} m²</p>
                    <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>Floor Area</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{property.floors}</p>
                    <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>Location in Building</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.85rem' }}>{property.yearBuilt}</p>
                    <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>Year Built</p>
                  </div>
                </div>
              </div>

              <p className="text-slate-600" style={{ fontSize: '0.875rem', lineHeight: 1.7 }}>
                {property.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {property.features.map((f) => (
                  <span key={f} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md" style={{ fontSize: '0.75rem' }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Funding Progress */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-slate-900" style={{ fontWeight: 600, fontSize: '1.05rem' }}>Funding Progress</h2>
              <div className="flex items-center gap-1.5 text-slate-500">
                <Users className="w-4 h-4" />
                <span style={{ fontSize: '0.85rem' }}>{property.fundedShares}/{property.totalShares} shares sold</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '1.5rem' }}>{fundingPct}%</span>
              <span className="text-slate-500" style={{ fontSize: '0.85rem' }}>
                {property.totalShares - property.fundedShares} shares remaining
              </span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div
                className={`h-full rounded-full ${fundingPct >= 75 ? 'bg-emerald-500' : 'bg-blue-600'}`}
                style={{ width: `${fundingPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {(property.fundedShares * property.sharePrice).toLocaleString()}
                </p>
                <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>AZN Raised</p>
              </div>
              <div>
                <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {((property.totalShares - property.fundedShares) * property.sharePrice).toLocaleString()}
                </p>
                <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>AZN Remaining</p>
              </div>
              <div>
                <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {property.totalShares}
                </p>
                <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>Total Shares</p>
              </div>
            </div>
          </div>

          {/* Income Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-slate-900 mb-5" style={{ fontWeight: 600, fontSize: '1.05rem' }}>
              Monthly Income & Expense Breakdown
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-600" style={{ fontSize: '0.875rem' }}>Gross Monthly Rent</span>
                    <span className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                      + {property.monthlyRent.toLocaleString()} AZN
                    </span>
                  </div>
                  {Object.entries(property.expenses).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between py-1.5">
                      <span className="text-slate-500" style={{ fontSize: '0.85rem', textTransform: 'capitalize' }}>
                        {key} fee
                      </span>
                      <span className="text-red-500" style={{ fontSize: '0.85rem' }}>- {val} AZN</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2.5 border-t-2 border-slate-200">
                    <span className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.925rem' }}>Net Monthly Income</span>
                    <span className="text-emerald-600" style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {netMonthlyIncome.toFixed(0)} AZN
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600" style={{ fontSize: '0.875rem' }}>Net Annual Income</span>
                    <span className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                      {netAnnualIncome.toFixed(0)} AZN
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-slate-500 mb-3" style={{ fontSize: '0.8rem', fontWeight: 600 }}>EXPENSE BREAKDOWN (AZN/MO)</p>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={expenseData} barSize={28}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <Tooltip
                      formatter={(v: number) => [`${v} AZN`, 'Cost']}
                      contentStyle={{ fontSize: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                    />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Financial Projections Chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h2 className="text-slate-900" style={{ fontWeight: 600, fontSize: '1.05rem' }}>
                  10-Year Financial Projection
                </h2>
                <p className="text-slate-500 mt-1" style={{ fontSize: '0.8rem' }}>
                  Property value appreciation under 3 illustrative scenarios
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-amber-700" style={{ fontSize: '0.72rem', fontWeight: 600 }}>Projections, not guarantees</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-5 mt-4">
              <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2">
                <div className="w-3 h-0.5 bg-slate-400" />
                <span className="text-slate-600" style={{ fontSize: '0.78rem' }}>Conservative (3% p.a.)</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-50 rounded-lg px-3 py-2">
                <div className="w-3 h-0.5 bg-blue-600" />
                <span className="text-blue-700" style={{ fontSize: '0.78rem' }}>Moderate ({property.annualAppreciation}% p.a.)</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-50 rounded-lg px-3 py-2">
                <div className="w-3 h-0.5 bg-emerald-600" />
                <span className="text-emerald-700" style={{ fontSize: '0.78rem' }}>Optimistic (9% p.a.)</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                />
                <Tooltip
                  formatter={(v: number) => [`${v.toLocaleString()} AZN`]}
                  contentStyle={{ fontSize: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Line type="monotone" dataKey="conservativeValue" stroke="#94a3b8" strokeWidth={2} dot={false} name="Conservative" />
                <Line type="monotone" dataKey="moderateValue" stroke="#2563eb" strokeWidth={2.5} dot={false} name="Moderate" />
                <Line type="monotone" dataKey="optimisticValue" stroke="#059669" strokeWidth={2} dot={false} name="Optimistic" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>

            {/* Projection table */}
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-slate-500 pb-2" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Year</th>
                    <th className="text-right text-slate-500 pb-2" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Conservative</th>
                    <th className="text-right text-blue-600 pb-2" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Moderate</th>
                    <th className="text-right text-emerald-600 pb-2" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Optimistic</th>
                  </tr>
                </thead>
                <tbody>
                  {projData.filter((_, i) => [0, 2, 5, 7, 10].includes(i)).map((row) => (
                    <tr key={row.year} className="border-b border-slate-50">
                      <td className="py-1.5 text-slate-600" style={{ fontSize: '0.8rem' }}>{row.year}</td>
                      <td className="py-1.5 text-right text-slate-600" style={{ fontSize: '0.8rem' }}>
                        {row.conservativeValue.toLocaleString()} AZN
                      </td>
                      <td className="py-1.5 text-right text-blue-700" style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                        {row.moderateValue.toLocaleString()} AZN
                      </td>
                      <td className="py-1.5 text-right text-emerald-700" style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                        {row.optimisticValue.toLocaleString()} AZN
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Shareholders Distribution */}
          <ShareholdersSection
            propertyId={property.id}
            totalShares={property.totalShares}
            fundedShares={property.fundedShares}
          />

          {/* Recent Activity Feed */}
          <ActivityFeed propertyId={property.id} />
        </div>

        {/* Right Column — Sidebar */}
        <div className="lg:col-span-1 space-y-5">
          {/* Share Calculator */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 sticky top-20">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-5 h-5 text-blue-600" />
              <h3 className="text-slate-900" style={{ fontWeight: 600, fontSize: '1rem' }}>Share Calculator</h3>
            </div>

            <div className="mb-4">
              <label className="text-slate-600 mb-1.5 block" style={{ fontSize: '0.8rem' }}>
                Number of Shares
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSharesWanted(Math.max(1, sharesWanted - 1))}
                  className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors flex items-center justify-center"
                  style={{ fontWeight: 700, fontSize: '1.1rem' }}
                >
                  –
                </button>
                <input
                  type="number"
                  value={sharesWanted}
                  min={1}
                  max={maxAvailable}
                  onChange={(e) => setSharesWanted(Math.min(maxAvailable, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="flex-1 text-center py-2 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-400"
                  style={{ fontWeight: 600, fontSize: '1.1rem' }}
                />
                <button
                  onClick={() => setSharesWanted(Math.min(maxAvailable, sharesWanted + 1))}
                  className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors flex items-center justify-center"
                  style={{ fontWeight: 700, fontSize: '1.1rem' }}
                >
                  +
                </button>
              </div>
              <p className="text-slate-400 mt-1.5" style={{ fontSize: '0.72rem' }}>
                Max: {maxAvailable} shares available
              </p>
            </div>

            <div className="space-y-3 bg-slate-50 rounded-lg p-4 mb-4">
              <div className="flex justify-between">
                <span className="text-slate-500" style={{ fontSize: '0.85rem' }}>Investment Amount</span>
                <span className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {investAmount.toLocaleString()} AZN
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500" style={{ fontSize: '0.85rem' }}>Ownership %</span>
                <span className="text-slate-900" style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {ownershipPct}%
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3">
                <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.875rem' }}>Est. Monthly Income</span>
                <span className="text-emerald-600" style={{ fontWeight: 700, fontSize: '1rem' }}>
                  {monthlyIncomeForShares.toFixed(2)} AZN
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500" style={{ fontSize: '0.8rem' }}>Est. Annual Income</span>
                <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                  {(monthlyIncomeForShares * 12).toFixed(2)} AZN
                </span>
              </div>
            </div>

            <button
              className="w-full py-3 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-colors"
              style={{ fontWeight: 600 }}
            >
              Reserve Shares (Demo Only)
            </button>
            <p className="text-center text-slate-400 mt-2" style={{ fontSize: '0.72rem' }}>
              This is a demo — no real transactions
            </p>
          </div>

          {/* Key Metrics */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-slate-900 mb-4" style={{ fontWeight: 600, fontSize: '0.95rem' }}>Key Metrics</h3>
            <div className="space-y-3">
              {[
                { label: 'Gross Yield', value: `${((property.monthlyRent * 12 / property.totalValue) * 100).toFixed(1)}%` },
                { label: 'Net Yield', value: `${((netAnnualIncome / property.totalValue) * 100).toFixed(1)}%` },
                { label: 'Est. Appreciation', value: `${property.annualAppreciation}% p.a.` },
                { label: 'Price Per m²', value: `${Math.round(property.totalValue / property.size).toLocaleString()} AZN` },
                { label: 'Expense Ratio', value: `${((totalExpenses / property.monthlyRent) * 100).toFixed(0)}%` },
              ].map((m) => (
                <div key={m.label} className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500" style={{ fontSize: '0.83rem' }}>{m.label}</span>
                  <span className="text-slate-800" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-amber-800" style={{ fontWeight: 600, fontSize: '0.8rem' }}>Risk Disclosure</p>
                <p className="text-amber-700 mt-1" style={{ fontSize: '0.75rem', lineHeight: 1.6 }}>
                  Projections are illustrative only. Rental income and property values can decrease. Past performance does not guarantee future results. This is a conceptual demo.
                </p>
              </div>
            </div>
          </div>

          {/* Your Privacy Status (if logged in and holding shares) */}
          {user && portfolio.some((p) => p.propertyId === property.id) && (
            <div className={`rounded-xl border p-4 ${publicVisible ? 'bg-blue-50 border-blue-200' : 'bg-slate-100 border-slate-200'}`}>
              <div className="flex items-center gap-2 mb-2">
                <Shield className={`w-4 h-4 ${publicVisible ? 'text-blue-600' : 'text-slate-500'}`} />
                <p className={publicVisible ? 'text-blue-900' : 'text-slate-700'} style={{ fontWeight: 600, fontSize: '0.8rem' }}>
                  Your Visibility on This Property
                </p>
              </div>
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-2 ${publicVisible ? 'bg-blue-100' : 'bg-slate-200'}`}>
                {publicVisible
                  ? <Eye className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                  : <EyeOff className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />}
                <span className={publicVisible ? 'text-blue-700' : 'text-slate-600'} style={{ fontWeight: 600, fontSize: '0.8rem' }}>
                  {publicVisible
                    ? `${user.name.split(' ')[0]} ${user.name.split(' ').slice(-1)[0]?.[0]}.`
                    : `Investor #${anonymousId}`}
                </span>
              </div>
              <Link to="/dashboard" className={`text-xs hover:underline ${publicVisible ? 'text-blue-600' : 'text-slate-500'}`}
                style={{ fontSize: '0.72rem' }}>
                Change in Privacy Settings →
              </Link>
            </div>
          )}

          {/* Links */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-slate-900 mb-3" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Related</h3>
            <div className="space-y-2">
              <Link to="/liquidity" className="flex items-center justify-between text-blue-600 hover:text-blue-800 py-1">
                <span style={{ fontSize: '0.85rem' }}>Liquidity & Exit Options</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/dashboard" className="flex items-center justify-between text-blue-600 hover:text-blue-800 py-1">
                <span style={{ fontSize: '0.85rem' }}>View Demo Portfolio</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}