import { useMemo } from 'react';
import { TrendingUp, ShoppingBag, Clock, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { activityFeed, demoUserAnonymousIds } from '../data/shareholders';
import { demoUsers } from '../data/users';

// Default privacy settings for demo users
const DEMO_USER_DEFAULTS: Record<string, { publicVisible: boolean; anonymousId: string }> = {
  'user-001': { publicVisible: true,  anonymousId: demoUserAnonymousIds['user-001'] },
  'user-002': { publicVisible: false, anonymousId: demoUserAnonymousIds['user-002'] },
};

function firstLastInitial(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) return fullName;
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

function relativeDate(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date('2026-03-01');
  const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff} days ago`;
  if (diff < 30) return `${Math.floor(diff / 7)} week${Math.floor(diff / 7) > 1 ? 's' : ''} ago`;
  if (diff < 365) return `${Math.floor(diff / 30)} month${Math.floor(diff / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diff / 365)} year${Math.floor(diff / 365) > 1 ? 's' : ''} ago`;
}

interface ActivityItem {
  id: string;
  date: string;
  action: 'purchase' | 'resale';
  shares: number;
  displayName: string;
  isPublic: boolean;
  isVerified: boolean;
  isCurrentUser: boolean;
  anonymousId: string;
}

interface Props {
  propertyId: string;
}

export function ActivityFeed({ propertyId }: Props) {
  const { user, portfolio, publicVisible, anonymousId, transactions } = useAuth();

  const activities = useMemo<ActivityItem[]>(() => {
    const items: ActivityItem[] = [];

    // 1. Static activity feed events
    activityFeed
      .filter((a) => a.propertyId === propertyId)
      .forEach((a) => {
        items.push({
          id: a.id,
          date: a.date,
          action: a.action,
          shares: a.shares,
          displayName: a.isPublic ? a.investorName : `Investor #${a.anonymousId}`,
          isPublic: a.isPublic,
          isVerified: a.isVerified,
          isCurrentUser: false,
          anonymousId: a.anonymousId,
        });
      });

    // 2. Demo users' purchase transactions
    demoUsers.forEach((du) => {
      const defaults = DEMO_USER_DEFAULTS[du.id] ?? { publicVisible: true, anonymousId: '0000' };
      const isCurrentUser = user?.id === du.id;
      const isPublicFlag = isCurrentUser ? publicVisible : defaults.publicVisible;
      const anonId = isCurrentUser ? anonymousId : defaults.anonymousId;
      const rawName = firstLastInitial(du.name);
      const displayName = isPublicFlag ? rawName : `Investor #${anonId}`;
      const isVerified = du.id === 'user-001';

      du.transactions
        .filter((t) => t.propertyId === propertyId && t.type === 'Share Purchase' && t.shares)
        .forEach((t) => {
          items.push({
            id: `demo-${t.id}`,
            date: t.date,
            action: 'purchase',
            shares: t.shares!,
            displayName,
            isPublic: isPublicFlag,
            isVerified,
            isCurrentUser,
            anonymousId: anonId,
          });
        });
    });

    // 3. Logged-in user's resale transactions (from context)
    if (user) {
      const rawName = firstLastInitial(user.name);
      const displayName = publicVisible ? rawName : `Investor #${anonymousId}`;
      transactions
        .filter((t) => t.propertyId === propertyId && t.type === 'Share Resale (Simulated)' && t.shares)
        .forEach((t) => {
          items.push({
            id: `sell-${t.id}`,
            date: t.date,
            action: 'resale',
            shares: t.shares!,
            displayName,
            isPublic: publicVisible,
            isVerified: false,
            isCurrentUser: true,
            anonymousId,
          });
        });
    }

    // Sort by date desc, take top 8
    return items
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 8);
  }, [propertyId, user, portfolio, publicVisible, anonymousId, transactions]);

  if (activities.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-slate-900" style={{ fontWeight: 600, fontSize: '1.05rem' }}>Recent Activity</h2>
          <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.75rem' }}>
            Investor activity on this property · Names shown based on privacy settings
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-500" style={{ fontSize: '0.72rem' }}>Live feed</span>
        </div>
      </div>

      <div className="divide-y divide-slate-50">
        {activities.map((act) => (
          <div
            key={act.id}
            className={`flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50/60 transition-colors ${
              act.isCurrentUser ? 'bg-blue-50/40' : ''
            }`}
          >
            {/* Icon */}
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
              act.action === 'purchase' ? 'bg-emerald-50' : 'bg-violet-50'
            }`}>
              {act.action === 'purchase'
                ? <ShoppingBag className="w-4 h-4 text-emerald-600" />
                : <TrendingUp className="w-4 h-4 text-violet-600" />}
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-slate-700" style={{ fontSize: '0.875rem', lineHeight: 1.45 }}>
                {act.isPublic ? (
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <span style={{ fontWeight: 600 }}>{act.displayName}</span>
                    {act.isVerified && (
                      <span className="inline-flex items-center gap-0.5 bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600 }}>
                        <ShieldCheck className="w-2.5 h-2.5" />
                        Verified
                      </span>
                    )}
                    {act.isCurrentUser && (
                      <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600 }}>
                        You
                      </span>
                    )}
                    <span className="text-slate-500" style={{ fontWeight: 400 }}>
                      {act.action === 'purchase' ? 'acquired' : 'resold'}
                    </span>
                    <span style={{ fontWeight: 600 }}>
                      {act.shares} share{act.shares > 1 ? 's' : ''}
                    </span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <EyeOff className="w-3.5 h-3.5 text-slate-300" />
                      <span style={{ fontWeight: 500 }}>Anonymous investor</span>
                    </span>
                    <span className="text-slate-500">
                      {act.action === 'purchase' ? 'acquired' : 'resold'}
                    </span>
                    <span className="text-slate-700" style={{ fontWeight: 600 }}>
                      {act.shares} share{act.shares > 1 ? 's' : ''}
                    </span>
                  </span>
                )}
              </p>
              <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.72rem' }}>
                {act.date} · {relativeDate(act.date)}
              </p>
            </div>

            {/* Privacy indicator */}
            <div className="flex-shrink-0">
              {act.isPublic
                ? <Eye className="w-3.5 h-3.5 text-emerald-400" title="Name shown publicly" />
                : <EyeOff className="w-3.5 h-3.5 text-slate-300" title="Anonymous" />}
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-3 bg-slate-50 border-t border-slate-100">
        <p className="text-slate-400" style={{ fontSize: '0.72rem' }}>
          <Eye className="w-3 h-3 inline mr-1 text-emerald-400" />
          Name visible to others &nbsp;·&nbsp;
          <EyeOff className="w-3 h-3 inline mx-1 text-slate-300" />
          Identity protected by privacy settings
        </p>
      </div>
    </div>
  );
}
