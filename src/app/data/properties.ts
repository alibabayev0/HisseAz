export interface PropertyExpenses {
  management: number;
  maintenance: number;
  insurance: number;
  tax: number;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  district: string;
  type: 'Apartment' | 'Retail Shop' | 'Commercial Office' | 'Mixed Use';
  image: string;
  totalValue: number;
  sharePrice: number;
  totalShares: number;
  fundedShares: number;
  monthlyRent: number;
  annualYield: number;
  annualAppreciation: number;
  description: string;
  size: number;
  floors: string;
  yearBuilt: number;
  features: string[];
  expenses: PropertyExpenses;
}

export const properties: Property[] = [
  {
    id: 'prop-001',
    name: 'Nizami Street Residence',
    location: 'Nizami Street, Baku',
    district: 'Central Baku',
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGx1eHVyeXxlbnwxfHx8fDE3NzIzNzMyNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    totalValue: 200000,
    sharePrice: 2000,
    totalShares: 100,
    fundedShares: 74,
    monthlyRent: 1200,
    annualYield: 7.2,
    annualAppreciation: 5.5,
    description: 'A premium 3-bedroom apartment located in the heart of Baku\'s central business district. The property is situated on Nizami Street, one of the most prestigious addresses in Azerbaijan, offering excellent rental demand from professionals and expatriates.',
    size: 120,
    floors: '8th floor of 12',
    yearBuilt: 2019,
    features: ['Central heating & AC', 'Underground parking', 'Concierge service', 'Gym & pool access', 'Smart home system', 'City view'],
    expenses: {
      management: 120,
      maintenance: 80,
      insurance: 40,
      tax: 60,
    },
  },
  {
    id: 'prop-002',
    name: 'Sahil Commercial Hub',
    location: 'Sahil District, Baku',
    district: 'Sahil District',
    type: 'Retail Shop',
    image: 'https://images.unsplash.com/photo-1727767579127-2b8c89d246d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzaG9wJTIwY29tbWVyY2lhbCUyMHNwYWNlJTIwc3RvcmVmcm9udHxlbnwxfHx8fDE3NzI0MDA4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    totalValue: 150000,
    sharePrice: 1500,
    totalShares: 100,
    fundedShares: 58,
    monthlyRent: 1050,
    annualYield: 8.4,
    annualAppreciation: 4.0,
    description: 'A ground-floor retail unit in a busy commercial corridor in Sahil District. Currently leased to a reputable café chain on a 3-year lease agreement with an annual rent escalation clause.',
    size: 85,
    floors: 'Ground floor',
    yearBuilt: 2017,
    features: ['Street-facing frontage', '3-year active lease', 'Fit-out included', 'High foot traffic', 'Corner unit', 'Loading bay access'],
    expenses: {
      management: 90,
      maintenance: 60,
      insurance: 35,
      tax: 50,
    },
  },
  {
    id: 'prop-003',
    name: 'Khagani Office Suite',
    location: 'Khagani Street, Baku',
    district: 'Khatai District',
    type: 'Commercial Office',
    image: 'https://images.unsplash.com/photo-1656646425148-9d0ebb0a778a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGNvbW1lcmNpYWwlMjByZWFsJTIwZXN0YXRlJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcyNDAwODA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    totalValue: 320000,
    sharePrice: 3200,
    totalShares: 100,
    fundedShares: 41,
    monthlyRent: 1920,
    annualYield: 7.2,
    annualAppreciation: 6.0,
    description: 'A well-positioned office suite on the 5th floor of a Grade-A commercial building in Khatai District. Ideal for mid-size tenants in financial services and legal sectors. Currently fully occupied with a 2-year lease.',
    size: 210,
    floors: '5th floor of 15',
    yearBuilt: 2021,
    features: ['Open plan layout', '24/7 security', 'Conference rooms', 'Fiber internet', 'VIP reception', 'Panoramic views'],
    expenses: {
      management: 180,
      maintenance: 120,
      insurance: 70,
      tax: 95,
    },
  },
  {
    id: 'prop-004',
    name: 'Bayil Waterfront Flat',
    location: 'Bayil, Baku',
    district: 'Sabail District',
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1763691290600-caf8a5293d99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGFwYXJ0bWVudCUyMGJ1aWxkaW5nJTIwZmFjYWRlfGVufDF8fHx8MTc3MjQwMDgwOHww&ixlib=rb-4.1.0&q=80&w=1080',
    totalValue: 175000,
    sharePrice: 1750,
    totalShares: 100,
    fundedShares: 22,
    monthlyRent: 980,
    annualYield: 6.7,
    annualAppreciation: 5.0,
    description: 'A modern 2-bedroom apartment in Bayil\'s growing waterfront district with sea views. The area is undergoing significant urban renewal with new infrastructure investments, suggesting strong mid-term appreciation potential.',
    size: 95,
    floors: '3rd floor of 8',
    yearBuilt: 2022,
    features: ['Sea view', 'Modern fit-out', 'Balcony', 'Secure parking', 'Elevator', 'Near public transport'],
    expenses: {
      management: 100,
      maintenance: 70,
      insurance: 30,
      tax: 45,
    },
  },
];

export function getProjectionData(property: Property) {
  const years = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return years.map((year) => {
    const conservativeValue = property.totalValue * Math.pow(1.03, year);
    const moderateValue = property.totalValue * Math.pow(1 + property.annualAppreciation / 100, year);
    const optimisticValue = property.totalValue * Math.pow(1.09, year);
    const conservativeIncome = property.monthlyRent * 12 * Math.pow(1.01, year);
    const moderateIncome = property.monthlyRent * 12 * Math.pow(1.03, year);
    const optimisticIncome = property.monthlyRent * 12 * Math.pow(1.06, year);
    return {
      year: `Year ${year}`,
      conservativeValue: Math.round(conservativeValue),
      moderateValue: Math.round(moderateValue),
      optimisticValue: Math.round(optimisticValue),
      conservativeIncome: Math.round(conservativeIncome),
      moderateIncome: Math.round(moderateIncome),
      optimisticIncome: Math.round(optimisticIncome),
    };
  });
}
