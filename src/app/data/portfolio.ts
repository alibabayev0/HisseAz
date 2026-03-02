export interface OwnedProperty {
  propertyId: string;
  name: string;
  location: string;
  type: string;
  sharesOwned: number;
  totalShares: number;
  investedAmount: number;
  currentValue: number;
  monthlyIncome: number;
  ownershipPct: number;
  purchaseDate: string;
  performanceChange: number;
}

export interface Transaction {
  id: string;
  date: string;
  type: 'Share Purchase' | 'Rental Income' | 'Share Resale';
  property: string;
  shares?: number;
  amount: number;
}

export const ownedProperties: OwnedProperty[] = [
  {
    propertyId: 'prop-001',
    name: 'Nizami Street Residence',
    location: 'Central Baku',
    type: 'Apartment',
    sharesOwned: 8,
    totalShares: 100,
    investedAmount: 16000,
    currentValue: 17280,
    monthlyIncome: 68.16,
    ownershipPct: 8,
    purchaseDate: '2024-03-15',
    performanceChange: 8.0,
  },
  {
    propertyId: 'prop-002',
    name: 'Sahil Commercial Hub',
    location: 'Sahil District',
    type: 'Retail Shop',
    sharesOwned: 5,
    totalShares: 100,
    investedAmount: 7500,
    currentValue: 7950,
    monthlyIncome: 52.5,
    ownershipPct: 5,
    purchaseDate: '2024-06-01',
    performanceChange: 6.0,
  },
  {
    propertyId: 'prop-003',
    name: 'Khagani Office Suite',
    location: 'Khatai District',
    type: 'Commercial Office',
    sharesOwned: 3,
    totalShares: 100,
    investedAmount: 9600,
    currentValue: 10368,
    monthlyIncome: 57.6,
    ownershipPct: 3,
    purchaseDate: '2024-09-10',
    performanceChange: 8.0,
  },
];

export const transactions: Transaction[] = [
  { id: 'tx-001', date: '2025-02-01', type: 'Rental Income', property: 'Nizami Street Residence', amount: 68.16 },
  { id: 'tx-002', date: '2025-02-01', type: 'Rental Income', property: 'Sahil Commercial Hub', amount: 52.5 },
  { id: 'tx-003', date: '2025-02-01', type: 'Rental Income', property: 'Khagani Office Suite', amount: 57.6 },
  { id: 'tx-004', date: '2025-01-01', type: 'Rental Income', property: 'Nizami Street Residence', amount: 68.16 },
  { id: 'tx-005', date: '2025-01-01', type: 'Rental Income', property: 'Sahil Commercial Hub', amount: 52.5 },
  { id: 'tx-006', date: '2025-01-01', type: 'Rental Income', property: 'Khagani Office Suite', amount: 57.6 },
  { id: 'tx-007', date: '2024-12-01', type: 'Rental Income', property: 'Nizami Street Residence', amount: 68.16 },
  { id: 'tx-008', date: '2024-11-15', type: 'Share Purchase', property: 'Khagani Office Suite', shares: 3, amount: -9600 },
  { id: 'tx-009', date: '2024-06-01', type: 'Share Purchase', property: 'Sahil Commercial Hub', shares: 5, amount: -7500 },
  { id: 'tx-010', date: '2024-03-15', type: 'Share Purchase', property: 'Nizami Street Residence', shares: 8, amount: -16000 },
];

export function getPortfolioIncomeData() {
  const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  const base = [68.16, 68.16, 68.16, 120.66, 120.66, 120.66, 120.66, 120.66, 178.26, 178.26, 178.26, 178.26];
  return months.map((month, i) => ({
    month,
    income: base[i],
    cumulative: base.slice(0, i + 1).reduce((a, b) => a + b, 0),
  }));
}

export function getPortfolioProjection() {
  const years = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const totalInvested = 33100;
  return years.map((y) => ({
    year: `Y${y}`,
    conservative: Math.round(totalInvested * Math.pow(1.05, y)),
    moderate: Math.round(totalInvested * Math.pow(1.08, y)),
    optimistic: Math.round(totalInvested * Math.pow(1.12, y)),
  }));
}
