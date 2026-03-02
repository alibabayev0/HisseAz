export interface PortfolioItem {
  propertyId: string;
  sharesOwned: number;
  purchaseDate: string;
  purchasePricePerShare: number;
}

export type TransactionType = 'Share Purchase' | 'Rental Income' | 'Share Resale (Simulated)';

export interface UserTransaction {
  id: string;
  date: string;
  type: TransactionType;
  propertyId: string;
  propertyName: string;
  shares?: number;
  amountPerShare?: number;
  amount: number;
  status: 'Demo Transaction';
  note?: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string;
  joinDate: string;
  portfolio: PortfolioItem[];
  transactions: UserTransaction[];
}

export const demoUsers: DemoUser[] = [
  {
    id: 'user-001',
    name: 'Elvin Mammadov',
    email: 'elvin@demo.az',
    password: 'demo123',
    joinDate: '2024-01-10',
    portfolio: [
      { propertyId: 'prop-001', sharesOwned: 8, purchaseDate: '2024-03-15', purchasePricePerShare: 2000 },
      { propertyId: 'prop-002', sharesOwned: 5, purchaseDate: '2024-06-01', purchasePricePerShare: 1500 },
      { propertyId: 'prop-003', sharesOwned: 3, purchaseDate: '2024-09-10', purchasePricePerShare: 3200 },
    ],
    transactions: [
      { id: 'tx-e-001', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-002', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-003', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-003', propertyName: 'Khagani Office Suite', amount: 43.65, status: 'Demo Transaction' },
      { id: 'tx-e-004', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-005', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-006', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-003', propertyName: 'Khagani Office Suite', amount: 43.65, status: 'Demo Transaction' },
      { id: 'tx-e-007', date: '2024-12-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-008', date: '2024-12-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-009', date: '2024-12-01', type: 'Rental Income', propertyId: 'prop-003', propertyName: 'Khagani Office Suite', amount: 43.65, status: 'Demo Transaction' },
      { id: 'tx-e-010', date: '2024-11-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-011', date: '2024-11-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-012', date: '2024-11-01', type: 'Rental Income', propertyId: 'prop-003', propertyName: 'Khagani Office Suite', amount: 43.65, status: 'Demo Transaction' },
      { id: 'tx-e-013', date: '2024-10-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-014', date: '2024-10-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-015', date: '2024-10-01', type: 'Rental Income', propertyId: 'prop-003', propertyName: 'Khagani Office Suite', amount: 43.65, status: 'Demo Transaction' },
      { id: 'tx-e-016', date: '2024-09-10', type: 'Share Purchase', propertyId: 'prop-003', propertyName: 'Khagani Office Suite', shares: 3, amountPerShare: 3200, amount: -9600, status: 'Demo Transaction', note: '3 shares acquired via SPV' },
      { id: 'tx-e-017', date: '2024-09-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-018', date: '2024-09-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-019', date: '2024-08-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-020', date: '2024-08-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-021', date: '2024-07-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-022', date: '2024-07-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 40.75, status: 'Demo Transaction' },
      { id: 'tx-e-023', date: '2024-06-01', type: 'Share Purchase', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', shares: 5, amountPerShare: 1500, amount: -7500, status: 'Demo Transaction', note: '5 shares acquired via SPV' },
      { id: 'tx-e-024', date: '2024-06-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-025', date: '2024-05-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-026', date: '2024-04-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 72.00, status: 'Demo Transaction' },
      { id: 'tx-e-027', date: '2024-03-15', type: 'Share Purchase', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', shares: 8, amountPerShare: 2000, amount: -16000, status: 'Demo Transaction', note: '8 shares acquired via SPV' },
    ],
  },
  {
    id: 'user-002',
    name: 'Aytən Həsənova',
    email: 'ayten@demo.az',
    password: 'demo456',
    joinDate: '2024-04-20',
    portfolio: [
      { propertyId: 'prop-001', sharesOwned: 3, purchaseDate: '2024-05-01', purchasePricePerShare: 2000 },
      { propertyId: 'prop-004', sharesOwned: 10, purchaseDate: '2024-07-15', purchasePricePerShare: 1750 },
    ],
    transactions: [
      { id: 'tx-a-001', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-002', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-003', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-004', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-005', date: '2024-12-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-006', date: '2024-12-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-007', date: '2024-11-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-008', date: '2024-11-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-009', date: '2024-10-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-010', date: '2024-10-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-011', date: '2024-09-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-012', date: '2024-09-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-013', date: '2024-08-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-014', date: '2024-08-01', type: 'Rental Income', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', amount: 73.50, status: 'Demo Transaction' },
      { id: 'tx-a-015', date: '2024-07-15', type: 'Share Purchase', propertyId: 'prop-004', propertyName: 'Bayil Waterfront Flat', shares: 10, amountPerShare: 1750, amount: -17500, status: 'Demo Transaction', note: '10 shares acquired via SPV' },
      { id: 'tx-a-016', date: '2024-07-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-017', date: '2024-06-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 27.00, status: 'Demo Transaction' },
      { id: 'tx-a-018', date: '2024-05-01', type: 'Share Purchase', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', shares: 3, amountPerShare: 2000, amount: -6000, status: 'Demo Transaction', note: '3 shares acquired via SPV' },
    ],
  },
];

// Demo portfolio to load for new registrations
export const DEMO_PORTFOLIO: PortfolioItem[] = [
  { propertyId: 'prop-001', sharesOwned: 4, purchaseDate: '2024-08-01', purchasePricePerShare: 2000 },
  { propertyId: 'prop-002', sharesOwned: 3, purchaseDate: '2024-10-15', purchasePricePerShare: 1500 },
];

export const DEMO_TRANSACTIONS: UserTransaction[] = [
  { id: 'tx-demo-1', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 36.00, status: 'Demo Transaction' },
  { id: 'tx-demo-2', date: '2025-02-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 24.45, status: 'Demo Transaction' },
  { id: 'tx-demo-3', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 36.00, status: 'Demo Transaction' },
  { id: 'tx-demo-4', date: '2025-01-01', type: 'Rental Income', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', amount: 24.45, status: 'Demo Transaction' },
  { id: 'tx-demo-5', date: '2024-12-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 36.00, status: 'Demo Transaction' },
  { id: 'tx-demo-6', date: '2024-10-15', type: 'Share Purchase', propertyId: 'prop-002', propertyName: 'Sahil Commercial Hub', shares: 3, amountPerShare: 1500, amount: -4500, status: 'Demo Transaction', note: '3 shares acquired via SPV' },
  { id: 'tx-demo-7', date: '2024-10-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 36.00, status: 'Demo Transaction' },
  { id: 'tx-demo-8', date: '2024-09-01', type: 'Rental Income', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', amount: 36.00, status: 'Demo Transaction' },
  { id: 'tx-demo-9', date: '2024-08-01', type: 'Share Purchase', propertyId: 'prop-001', propertyName: 'Nizami Street Residence', shares: 4, amountPerShare: 2000, amount: -8000, status: 'Demo Transaction', note: '4 shares acquired via SPV' },
];
