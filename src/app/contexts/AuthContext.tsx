import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { demoUsers, DEMO_PORTFOLIO, DEMO_TRANSACTIONS, type PortfolioItem, type UserTransaction } from '../data/users';
import { properties } from '../data/properties';
import { demoUserAnonymousIds } from '../data/shareholders';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  joinDate: string;
}

interface SessionData {
  user: AuthUser;
  portfolio: PortfolioItem[];
  transactions: UserTransaction[];
  publicVisible: boolean;
  anonymousId: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  portfolio: PortfolioItem[];
  transactions: UserTransaction[];
  publicVisible: boolean;
  anonymousId: string;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => 'ok' | 'email_taken';
  logout: () => void;
  sellShares: (propertyId: string, sharesToSell: number) => UserTransaction | null;
  loadDemoPortfolio: () => void;
  updatePrivacy: (publicVisible: boolean) => void;
}

const SESSION_KEY = 'hisseaz_session';

function loadSession(): SessionData | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(data: SessionData) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(data));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionData | null>(() => loadSession());

  const updateSession = useCallback((data: SessionData) => {
    setSession(data);
    saveSession(data);
  }, []);

  const login = useCallback((email: string, password: string): boolean => {
    const found = demoUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return false;
    const newSession: SessionData = {
      user: { id: found.id, name: found.name, email: found.email, joinDate: found.joinDate },
      portfolio: found.portfolio.map((p) => ({ ...p })),
      transactions: found.transactions.map((t) => ({ ...t })),
      publicVisible: found.id === 'user-001' ? true : false, // Elvin public, Ayten anonymous by default
      anonymousId: demoUserAnonymousIds[found.id] ?? String(Math.floor(1000 + Math.random() * 9000)),
    };
    updateSession(newSession);
    return true;
  }, [updateSession]);

  const register = useCallback((name: string, email: string, password: string): 'ok' | 'email_taken' => {
    const emailLower = email.toLowerCase();
    if (demoUsers.find((u) => u.email.toLowerCase() === emailLower)) return 'email_taken';
    const newSession: SessionData = {
      user: {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: emailLower,
        joinDate: new Date().toISOString().slice(0, 10),
      },
      portfolio: [],
      transactions: [],
      publicVisible: true,
      anonymousId: String(Math.floor(1000 + Math.random() * 9000)),
    };
    updateSession(newSession);
    return 'ok';
  }, [updateSession]);

  const logout = useCallback(() => {
    setSession(null);
    clearSession();
  }, []);

  const sellShares = useCallback((propertyId: string, sharesToSell: number): UserTransaction | null => {
    if (!session) return null;
    const item = session.portfolio.find((p) => p.propertyId === propertyId);
    if (!item || item.sharesOwned < sharesToSell) return null;
    const property = properties.find((p) => p.id === propertyId);
    if (!property) return null;

    const purchaseDate = new Date(item.purchaseDate);
    const currentDate = new Date('2026-03-01');
    const yearsHeld = (currentDate.getTime() - purchaseDate.getTime()) / (365.25 * 24 * 3600 * 1000);
    const currentPricePerShare = Math.round(item.purchasePricePerShare * Math.pow(1 + property.annualAppreciation / 100, yearsHeld));
    const proceeds = sharesToSell * currentPricePerShare;
    const originalCost = sharesToSell * item.purchasePricePerShare;
    const gainLoss = proceeds - originalCost;

    const newTx: UserTransaction = {
      id: `tx-sell-${Date.now()}`,
      date: '2026-03-01',
      type: 'Share Resale (Simulated)',
      propertyId,
      propertyName: property.name,
      shares: sharesToSell,
      amountPerShare: currentPricePerShare,
      amount: proceeds,
      status: 'Demo Transaction',
      note: `Gain/Loss: ${gainLoss >= 0 ? '+' : ''}${gainLoss.toFixed(0)} AZN vs original cost`,
    };

    const newPortfolio = session.portfolio
      .map((p) => {
        if (p.propertyId !== propertyId) return p;
        const remaining = p.sharesOwned - sharesToSell;
        return remaining > 0 ? { ...p, sharesOwned: remaining } : null;
      })
      .filter((p): p is PortfolioItem => p !== null);

    const newSession: SessionData = {
      ...session,
      portfolio: newPortfolio,
      transactions: [newTx, ...session.transactions],
    };
    updateSession(newSession);
    return newTx;
  }, [session, updateSession]);

  const loadDemoPortfolio = useCallback(() => {
    if (!session) return;
    const newSession: SessionData = {
      ...session,
      portfolio: DEMO_PORTFOLIO.map((p) => ({ ...p })),
      transactions: DEMO_TRANSACTIONS.map((t) => ({ ...t })),
    };
    updateSession(newSession);
  }, [session, updateSession]);

  const updatePrivacy = useCallback((publicVisible: boolean) => {
    if (!session) return;
    const newSession: SessionData = { ...session, publicVisible };
    updateSession(newSession);
  }, [session, updateSession]);

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        portfolio: session?.portfolio ?? [],
        transactions: session?.transactions ?? [],
        publicVisible: session?.publicVisible ?? true,
        anonymousId: session?.anonymousId ?? '0000',
        login,
        register,
        logout,
        sellShares,
        loadDemoPortfolio,
        updatePrivacy,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

// ---- Portfolio calculation helpers ----

const CURRENT_DATE = new Date('2026-03-01');

export function calcCurrentShareValue(purchaseDate: string, purchasePricePerShare: number, annualAppreciation: number): number {
  const start = new Date(purchaseDate);
  const yearsHeld = (CURRENT_DATE.getTime() - start.getTime()) / (365.25 * 24 * 3600 * 1000);
  return Math.round(purchasePricePerShare * Math.pow(1 + annualAppreciation / 100, yearsHeld));
}

export function calcNetMonthlyIncome(ownershipPct: number, monthlyRent: number, totalExpenses: number): number {
  return (ownershipPct / 100) * (monthlyRent - totalExpenses);
}