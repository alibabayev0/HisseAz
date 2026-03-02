import { useState } from 'react';
import { SlidersHorizontal, Search } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { properties } from '../data/properties';
import { useLanguage } from '../contexts/LanguageContext';

const propertyTypes = ['All', 'Apartment', 'Retail Shop', 'Commercial Office', 'Mixed Use'];

export default function PropertiesPage() {
  const { t } = useLanguage();
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('yield-desc');
  const [search, setSearch] = useState('');

  const sortOptions = [
    { value: 'yield-desc', label: t('prop_sort_yield') },
    { value: 'price-asc', label: t('prop_sort_price_asc') },
    { value: 'price-desc', label: t('prop_sort_price_desc') },
    { value: 'funded-desc', label: t('prop_sort_funded') },
  ];

  const typeLabels: Record<string, string> = {
    'All': t('prop_type_all'),
    'Apartment': 'Apartment',
    'Retail Shop': 'Retail Shop',
    'Commercial Office': 'Commercial Office',
    'Mixed Use': 'Mixed Use',
  };

  const filtered = properties
    .filter((p) => {
      if (selectedType !== 'All' && p.type !== selectedType) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.location.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'yield-desc') return b.annualYield - a.annualYield;
      if (sortBy === 'price-asc') return a.sharePrice - b.sharePrice;
      if (sortBy === 'price-desc') return b.sharePrice - a.sharePrice;
      if (sortBy === 'funded-desc') return (b.fundedShares / b.totalShares) - (a.fundedShares / a.totalShares);
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-blue-600 mb-1" style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {t('prop_badge')}
        </p>
        <h1 className="text-slate-900 mb-2" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          {t('prop_title')}
        </h1>
        <p className="text-slate-500" style={{ fontSize: '0.9rem' }}>
          {properties.length} {t('prop_subtitle_count')}
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t('prop_search_placeholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
              style={{ fontSize: '0.875rem' }}
            />
          </div>

          {/* Type Filter */}
          <div className="flex flex-wrap gap-2">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-2 rounded-lg transition-all ${
                  selectedType === type
                    ? 'bg-blue-900 text-white'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
                style={{ fontSize: '0.8rem', fontWeight: selectedType === type ? 600 : 400 }}
              >
                {typeLabels[type]}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:border-blue-400"
              style={{ fontSize: '0.875rem' }}
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-slate-400" style={{ fontSize: '1rem' }}>{t('prop_no_results')}</p>
          <button
            onClick={() => { setSelectedType('All'); setSearch(''); }}
            className="mt-3 text-blue-600 hover:text-blue-800"
            style={{ fontSize: '0.875rem' }}
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-5">
        <p className="text-amber-800" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
          <strong>{t('disclaimer_banner_bold')}</strong> {t('footer_disclaimer_body')}
        </p>
      </div>
    </div>
  );
}