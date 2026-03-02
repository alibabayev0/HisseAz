// Synthetic shareholders per property (non-demo-user investors)
// Real demo user positions are merged at render time from AuthContext

export interface SyntheticShareholder {
  id: string;
  publicName: string;    // "First L." format
  anonymousId: string;   // "#XXXX" format
  isPublic: boolean;
  shares: number;
  purchaseDate: string;
  isVerified: boolean;
  propertyId: string;
}

export interface ActivityEvent {
  id: string;
  propertyId: string;
  date: string;
  action: 'purchase' | 'resale';
  shares: number;
  investorName: string;  // public display name or anonymous
  isPublic: boolean;
  anonymousId: string;
  isVerified: boolean;
}

// prop-001: 74 funded = 8 (Elvin) + 3 (Ayten) + 63 (synthetic)
// prop-002: 58 funded = 5 (Elvin) + 53 (synthetic)
// prop-003: 41 funded = 3 (Elvin) + 38 (synthetic)
// prop-004: 22 funded = 10 (Ayten) + 12 (synthetic)

export const syntheticShareholders: SyntheticShareholder[] = [
  // prop-001
  { id: 'sh-p1-01', propertyId: 'prop-001', publicName: 'Farid H.',    anonymousId: '7291', isPublic: true,  shares: 12, purchaseDate: '2023-11-05', isVerified: true  },
  { id: 'sh-p1-02', propertyId: 'prop-001', publicName: 'Unnamed',     anonymousId: '4127', isPublic: false, shares: 10, purchaseDate: '2023-12-14', isVerified: false },
  { id: 'sh-p1-03', propertyId: 'prop-001', publicName: 'Rashad K.',   anonymousId: '6582', isPublic: true,  shares: 8,  purchaseDate: '2024-01-22', isVerified: false },
  { id: 'sh-p1-04', propertyId: 'prop-001', publicName: 'Unnamed',     anonymousId: '9834', isPublic: false, shares: 7,  purchaseDate: '2024-02-09', isVerified: false },
  { id: 'sh-p1-05', propertyId: 'prop-001', publicName: 'Nigar A.',    anonymousId: '2340', isPublic: true,  shares: 6,  purchaseDate: '2024-02-28', isVerified: true  },
  { id: 'sh-p1-06', propertyId: 'prop-001', publicName: 'Kamran I.',   anonymousId: '5017', isPublic: true,  shares: 5,  purchaseDate: '2024-03-10', isVerified: false },
  { id: 'sh-p1-07', propertyId: 'prop-001', publicName: 'Unnamed',     anonymousId: '3156', isPublic: false, shares: 5,  purchaseDate: '2024-03-19', isVerified: false },
  { id: 'sh-p1-08', propertyId: 'prop-001', publicName: 'Leyla B.',    anonymousId: '8842', isPublic: true,  shares: 4,  purchaseDate: '2024-04-02', isVerified: false },
  { id: 'sh-p1-09', propertyId: 'prop-001', publicName: 'Unnamed',     anonymousId: '1293', isPublic: false, shares: 3,  purchaseDate: '2024-04-15', isVerified: false },
  { id: 'sh-p1-10', propertyId: 'prop-001', publicName: 'Tural E.',    anonymousId: '7705', isPublic: true,  shares: 3,  purchaseDate: '2024-05-01', isVerified: false },

  // prop-002
  { id: 'sh-p2-01', propertyId: 'prop-002', publicName: 'Sevinc N.',   anonymousId: '6183', isPublic: true,  shares: 14, purchaseDate: '2023-10-18', isVerified: true  },
  { id: 'sh-p2-02', propertyId: 'prop-002', publicName: 'Unnamed',     anonymousId: '3742', isPublic: false, shares: 9,  purchaseDate: '2023-11-30', isVerified: false },
  { id: 'sh-p2-03', propertyId: 'prop-002', publicName: 'Jafar A.',    anonymousId: '8519', isPublic: true,  shares: 8,  purchaseDate: '2024-01-07', isVerified: false },
  { id: 'sh-p2-04', propertyId: 'prop-002', publicName: 'Unnamed',     anonymousId: '2076', isPublic: false, shares: 7,  purchaseDate: '2024-01-25', isVerified: false },
  { id: 'sh-p2-05', propertyId: 'prop-002', publicName: 'Murad H.',    anonymousId: '9401', isPublic: true,  shares: 5,  purchaseDate: '2024-03-12', isVerified: false },
  { id: 'sh-p2-06', propertyId: 'prop-002', publicName: 'Sabina E.',   anonymousId: '5628', isPublic: true,  shares: 4,  purchaseDate: '2024-03-28', isVerified: false },
  { id: 'sh-p2-07', propertyId: 'prop-002', publicName: 'Unnamed',     anonymousId: '1834', isPublic: false, shares: 4,  purchaseDate: '2024-04-10', isVerified: false },
  { id: 'sh-p2-08', propertyId: 'prop-002', publicName: 'Elnur G.',    anonymousId: '7390', isPublic: true,  shares: 2,  purchaseDate: '2024-05-20', isVerified: false },

  // prop-003
  { id: 'sh-p3-01', propertyId: 'prop-003', publicName: 'Vusal M.',    anonymousId: '5293', isPublic: true,  shares: 10, purchaseDate: '2024-01-15', isVerified: true  },
  { id: 'sh-p3-02', propertyId: 'prop-003', publicName: 'Unnamed',     anonymousId: '8140', isPublic: false, shares: 8,  purchaseDate: '2024-02-22', isVerified: false },
  { id: 'sh-p3-03', propertyId: 'prop-003', publicName: 'Gular R.',    anonymousId: '3619', isPublic: true,  shares: 7,  purchaseDate: '2024-03-05', isVerified: false },
  { id: 'sh-p3-04', propertyId: 'prop-003', publicName: 'Unnamed',     anonymousId: '6027', isPublic: false, shares: 5,  purchaseDate: '2024-04-18', isVerified: false },
  { id: 'sh-p3-05', propertyId: 'prop-003', publicName: 'Aida C.',     anonymousId: '2958', isPublic: true,  shares: 4,  purchaseDate: '2024-06-02', isVerified: false },
  { id: 'sh-p3-06', propertyId: 'prop-003', publicName: 'Khayal T.',   anonymousId: '4483', isPublic: true,  shares: 4,  purchaseDate: '2024-07-11', isVerified: false },

  // prop-004
  { id: 'sh-p4-01', propertyId: 'prop-004', publicName: 'Unnamed',     anonymousId: '4728', isPublic: false, shares: 6,  purchaseDate: '2024-05-08', isVerified: false },
  { id: 'sh-p4-02', propertyId: 'prop-004', publicName: 'Namig P.',    anonymousId: '8836', isPublic: true,  shares: 4,  purchaseDate: '2024-06-17', isVerified: false },
  { id: 'sh-p4-03', propertyId: 'prop-004', publicName: 'Shirin B.',   anonymousId: '2041', isPublic: true,  shares: 2,  purchaseDate: '2024-07-01', isVerified: false },
];

export const activityFeed: ActivityEvent[] = [
  // prop-001
  { id: 'act-p1-01', propertyId: 'prop-001', date: '2026-02-18', action: 'purchase', shares: 2, investorName: 'Tural E.',   isPublic: true,  anonymousId: '7705', isVerified: false },
  { id: 'act-p1-02', propertyId: 'prop-001', date: '2026-01-24', action: 'purchase', shares: 3, investorName: 'Unnamed',    isPublic: false, anonymousId: '1293', isVerified: false },
  { id: 'act-p1-03', propertyId: 'prop-001', date: '2025-12-11', action: 'purchase', shares: 5, investorName: 'Unnamed',    isPublic: false, anonymousId: '3156', isVerified: false },
  { id: 'act-p1-04', propertyId: 'prop-001', date: '2025-11-30', action: 'purchase', shares: 4, investorName: 'Leyla B.',   isPublic: true,  anonymousId: '8842', isVerified: false },
  { id: 'act-p1-05', propertyId: 'prop-001', date: '2025-10-05', action: 'purchase', shares: 6, investorName: 'Nigar A.',   isPublic: true,  anonymousId: '2340', isVerified: true  },
  { id: 'act-p1-06', propertyId: 'prop-001', date: '2025-09-14', action: 'purchase', shares: 8, investorName: 'Unnamed',    isPublic: false, anonymousId: '9834', isVerified: false },

  // prop-002
  { id: 'act-p2-01', propertyId: 'prop-002', date: '2026-02-22', action: 'purchase', shares: 2, investorName: 'Elnur G.',   isPublic: true,  anonymousId: '7390', isVerified: false },
  { id: 'act-p2-02', propertyId: 'prop-002', date: '2026-01-15', action: 'purchase', shares: 4, investorName: 'Unnamed',    isPublic: false, anonymousId: '1834', isVerified: false },
  { id: 'act-p2-03', propertyId: 'prop-002', date: '2025-12-20', action: 'purchase', shares: 4, investorName: 'Sabina E.',  isPublic: true,  anonymousId: '5628', isVerified: false },
  { id: 'act-p2-04', propertyId: 'prop-002', date: '2025-11-08', action: 'purchase', shares: 5, investorName: 'Murad H.',   isPublic: true,  anonymousId: '9401', isVerified: false },
  { id: 'act-p2-05', propertyId: 'prop-002', date: '2025-10-30', action: 'purchase', shares: 7, investorName: 'Unnamed',    isPublic: false, anonymousId: '2076', isVerified: false },

  // prop-003
  { id: 'act-p3-01', propertyId: 'prop-003', date: '2026-02-10', action: 'purchase', shares: 4, investorName: 'Khayal T.',  isPublic: true,  anonymousId: '4483', isVerified: false },
  { id: 'act-p3-02', propertyId: 'prop-003', date: '2026-01-05', action: 'purchase', shares: 4, investorName: 'Aida C.',    isPublic: true,  anonymousId: '2958', isVerified: false },
  { id: 'act-p3-03', propertyId: 'prop-003', date: '2025-12-14', action: 'purchase', shares: 5, investorName: 'Unnamed',    isPublic: false, anonymousId: '6027', isVerified: false },
  { id: 'act-p3-04', propertyId: 'prop-003', date: '2025-11-20', action: 'purchase', shares: 7, investorName: 'Gular R.',   isPublic: true,  anonymousId: '3619', isVerified: false },

  // prop-004
  { id: 'act-p4-01', propertyId: 'prop-004', date: '2026-02-28', action: 'purchase', shares: 2, investorName: 'Shirin B.',  isPublic: true,  anonymousId: '2041', isVerified: false },
  { id: 'act-p4-02', propertyId: 'prop-004', date: '2026-01-31', action: 'purchase', shares: 4, investorName: 'Namig P.',   isPublic: true,  anonymousId: '8836', isVerified: false },
  { id: 'act-p4-03', propertyId: 'prop-004', date: '2025-12-25', action: 'purchase', shares: 6, investorName: 'Unnamed',    isPublic: false, anonymousId: '4728', isVerified: false },
];

// Deterministic anonymousId per demo user
export const demoUserAnonymousIds: Record<string, string> = {
  'user-001': '3847',
  'user-002': '5921',
};

export function getDisplayName(
  publicName: string,
  anonymousId: string,
  isPublic: boolean
): string {
  return isPublic ? publicName : `Investor #${anonymousId}`;
}
