import { Link } from 'react-router';
import { MapPin, TrendingUp, Users } from 'lucide-react';
import type { Property } from '../data/properties';
import { useLanguage } from '../contexts/LanguageContext';

interface PropertyCardProps {
  property: Property;
}

const typeColors: Record<string, string> = {
  'Apartment': 'bg-blue-50 text-blue-700 border border-blue-100',
  'Retail Shop': 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  'Commercial Office': 'bg-violet-50 text-violet-700 border border-violet-100',
  'Mixed Use': 'bg-amber-50 text-amber-700 border border-amber-100',
};

export function PropertyCard({ property }: PropertyCardProps) {
  const { t } = useLanguage();
  const fundingPct = Math.round((property.fundedShares / property.totalShares) * 100);
  const netMonthlyIncome = property.monthlyRent - Object.values(property.expenses).reduce((a, b) => a + b, 0);
  const remainingShares = property.totalShares - property.fundedShares;

  return (
    <Link to={`/properties/${property.id}`} className="block group">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all duration-200">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${typeColors[property.type]}`}>
              {property.type}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            {remainingShares <= 20 && (
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-red-50 text-red-600 border border-red-100">
                {remainingShares} {t('card_shares_left')}
              </span>
            )}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-slate-900 mb-1" style={{ fontWeight: 600, fontSize: '1rem' }}>
            {property.name}
          </h3>
          <div className="flex items-center gap-1 text-slate-500 mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span style={{ fontSize: '0.8rem' }}>{property.location}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center bg-slate-50 rounded-lg p-2.5">
              <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {property.annualYield}%
              </p>
              <p className="text-slate-500" style={{ fontSize: '0.7rem' }}>{t('card_est_yield')}</p>
            </div>
            <div className="text-center bg-slate-50 rounded-lg p-2.5">
              <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {property.sharePrice.toLocaleString()}
              </p>
              <p className="text-slate-500" style={{ fontSize: '0.7rem' }}>{t('card_share_price')}</p>
            </div>
            <div className="text-center bg-slate-50 rounded-lg p-2.5">
              <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {Math.round(netMonthlyIncome)}
              </p>
              <p className="text-slate-500" style={{ fontSize: '0.7rem' }}>Net AZN/mo</p>
            </div>
          </div>

          {/* Funding Progress */}
          <div className="mb-3">
            <div className="flex justify-between items-center mb-1.5">
              <div className="flex items-center gap-1 text-slate-500">
                <Users className="w-3.5 h-3.5" />
                <span style={{ fontSize: '0.78rem' }}>
                  {property.fundedShares}/{property.totalShares} {t('card_funded')}
                </span>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: fundingPct >= 75 ? '#16a34a' : '#2563eb' }}>
                {fundingPct}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${fundingPct >= 75 ? 'bg-emerald-500' : 'bg-blue-600'}`}
                style={{ width: `${fundingPct}%` }}
              />
            </div>
          </div>

          {/* Total Value */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <span className="text-slate-500" style={{ fontSize: '0.8rem' }}>Total Property Value</span>
            <span className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
              {property.totalValue.toLocaleString()} AZN
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}