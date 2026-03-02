import { useMemo, useState } from 'react';
import { ShieldCheck, Eye, EyeOff, User, Info, Crown, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { syntheticShareholders, demoUserAnonymousIds } from '../data/shareholders';
import { demoUsers } from '../data/users';

interface ShareholderEntry {
  id: string;
  displayName: string;
  rawName: string;
  anonymousId: string;
  isPublic: boolean;
  shares: number;
  ownershipPct: number;
  purchaseDate: string;
  isVerified: boolean;
  isCurrentUser: boolean;
}

// Default privacy settings for demo users when NOT logged in as them
const DEMO_USER_DEFAULTS: Record<string, { publicVisible: boolean; anonymousId: string }> = {
  'user-001': { publicVisible: true,  anonymousId: demoUserAnonymousIds['user-001'] },
  'user-002': { publicVisible: false, anonymousId: demoUserAnonymousIds['user-002'] },
};

function getDisplayName(rawName: string, anonymousId: string, isPublic: boolean): string {
  return isPublic ? rawName : `Investor #${anonymousId}`;
}

function firstLastInitial(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) return fullName;
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

const DIST_COLORS = ['#1d4ed8', '#059669', '#7c3aed', '#d97706', '#e11d48', '#0891b2'];
const OTHERS_COLOR = '#94a3b8';
const AVAIL_COLOR = '#f1f5f9';

interface Props {
  propertyId: string;
  totalShares: number;
  fundedShares: number;
}

export function ShareholdersSection({ propertyId, totalShares, fundedShares }: Props) {
  const { user, portfolio, publicVisible, anonymousId } = useAuth();
  const [showAll, setShowAll] = useState(false);

  const shareholders = useMemo<ShareholderEntry[]>(() => {
    const entries: ShareholderEntry[] = [];

    // 1. Add demo users' positions
    demoUsers.forEach((du) => {
      const pos = du.portfolio.find((p) => p.propertyId === propertyId);
      if (!pos) return;

      const isCurrentUser = user?.id === du.id;
      const defaults = DEMO_USER_DEFAULTS[du.id] ?? { publicVisible: true, anonymousId: '0000' };

      // Use live portfolio for current logged-in user
      let sharesOwned = pos.sharesOwned;
      let isPublicFlag = defaults.publicVisible;
      let anonId = defaults.anonymousId;

      if (isCurrentUser) {
        const livePos = portfolio.find((p) => p.propertyId === propertyId);
        sharesOwned = livePos ? livePos.sharesOwned : 0;
        if (sharesOwned === 0) return; // sold out
        isPublicFlag = publicVisible;
        anonId = anonymousId;
      }

      const rawName = firstLastInitial(du.name);
      entries.push({
        id: du.id,
        rawName,
        displayName: getDisplayName(rawName, anonId, isPublicFlag),
        anonymousId: anonId,
        isPublic: isPublicFlag,
        shares: sharesOwned,
        ownershipPct: (sharesOwned / totalShares) * 100,
        purchaseDate: pos.purchaseDate,
        isVerified: du.id === 'user-001', // Elvin is verified
        isCurrentUser,
      });
    });

    // 2. Add synthetic shareholders
    syntheticShareholders
      .filter((s) => s.propertyId === propertyId)
      .forEach((s) => {
        entries.push({
          id: s.id,
          rawName: s.publicName,
          displayName: getDisplayName(s.publicName, s.anonymousId, s.isPublic),
          anonymousId: s.anonymousId,
          isPublic: s.isPublic,
          shares: s.shares,
          ownershipPct: (s.shares / totalShares) * 100,
          purchaseDate: s.purchaseDate,
          isVerified: s.isVerified,
          isCurrentUser: false,
        });
      });

    // Sort by shares descending
    return entries.sort((a, b) => b.shares - a.shares);
  }, [propertyId, totalShares, user, portfolio, publicVisible, anonymousId]);

  const totalInvestors = shareholders.length;
  const topHolder = shareholders[0];
  const avgShares = totalInvestors > 0
    ? (shareholders.reduce((a, s) => a + s.shares, 0) / totalInvestors).toFixed(1)
    : '0';
  const verifiedCount = shareholders.filter((s) => s.isVerified).length;
  const publicCount = shareholders.filter((s) => s.isPublic).length;

  // Distribution bar data — top 5 + others + available
  const top5 = shareholders.slice(0, 5);
  const othersShares = shareholders.slice(5).reduce((a, s) => a + s.shares, 0);
  const availableShares = totalShares - fundedShares;

  const segments = [
    ...top5.map((s, i) => ({
      label: s.displayName,
      shares: s.shares,
      pct: (s.shares / totalShares) * 100,
      color: DIST_COLORS[i],
    })),
    ...(othersShares > 0 ? [{ label: `${shareholders.length - 5} other investors`, shares: othersShares, pct: (othersShares / totalShares) * 100, color: OTHERS_COLOR }] : []),
    ...(availableShares > 0 ? [{ label: 'Available shares', shares: availableShares, pct: (availableShares / totalShares) * 100, color: AVAIL_COLOR }] : []),
  ];

  const displayedRows = showAll ? shareholders : shareholders.slice(0, 7);
  const currentUserIndex = shareholders.findIndex((s) => s.isCurrentUser);

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-slate-100">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-slate-900" style={{ fontWeight: 600, fontSize: '1.05rem' }}>
              Shareholder Distribution
            </h2>
            <p className="text-slate-400 mt-0.5" style={{ fontSize: '0.75rem' }}>
              All {totalInvestors} investors across {fundedShares}/{totalShares} funded shares
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-lg px-2.5 py-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-blue-700" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
              Privacy Protected
            </span>
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Total Investors', value: totalInvestors },
            { label: 'Top Holder', value: `${topHolder?.ownershipPct.toFixed(1)}%` },
            { label: 'Avg. Holding', value: `${avgShares} sh.` },
            { label: 'Verified', value: verifiedCount },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 rounded-lg p-2.5 text-center">
              <p className="text-slate-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.value}</p>
              <p className="text-slate-400" style={{ fontSize: '0.68rem' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Distribution bar */}
      <div className="px-6 py-5 border-b border-slate-100">
        <p className="text-slate-600 mb-3" style={{ fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Ownership Concentration
        </p>

        {/* Stacked bar */}
        <div className="flex h-9 rounded-xl overflow-hidden gap-px mb-3">
          {segments.map((seg, i) => (
            <div
              key={i}
              className="h-full relative group flex-shrink-0 transition-opacity hover:opacity-90"
              style={{ width: `${Math.max(seg.pct, 0.5)}%`, backgroundColor: seg.color, minWidth: seg.pct > 0.3 ? undefined : '2px' }}
              title={`${seg.label}: ${seg.shares} shares (${seg.pct.toFixed(1)}%)`}
            >
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10 pointer-events-none">
                <div className="bg-slate-900 text-white text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg">
                  <p style={{ fontWeight: 600 }}>{seg.label}</p>
                  <p className="text-slate-300">{seg.shares} shares · {seg.pct.toFixed(1)}%</p>
                </div>
                <div className="w-2 h-2 bg-slate-900 rotate-45 mx-auto -mt-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {segments.map((seg, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: seg.color }} />
              <span className="text-slate-500" style={{ fontSize: '0.72rem' }}>
                {seg.label} <span className="text-slate-400">({seg.pct.toFixed(0)}%)</span>
              </span>
            </div>
          ))}
        </div>

        {/* Concentration note */}
        <div className="mt-3 flex items-start gap-2 bg-slate-50 rounded-lg p-3">
          <Info className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
          <p className="text-slate-500" style={{ fontSize: '0.72rem', lineHeight: 1.55 }}>
            Top 3 investors hold <strong className="text-slate-700">
              {((shareholders.slice(0, 3).reduce((a, s) => a + s.shares, 0) / totalShares) * 100).toFixed(0)}%
            </strong> of total shares.{' '}
            {publicCount}/{totalInvestors} investors have chosen public visibility.
            Ownership percentages are always accurate regardless of display name settings.
          </p>
        </div>
      </div>

      {/* Ranked list */}
      <div>
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 grid grid-cols-12 gap-2">
          <span className="col-span-1 text-slate-400" style={{ fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase' }}>#</span>
          <span className="col-span-5 text-slate-400" style={{ fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase' }}>Investor</span>
          <span className="col-span-2 text-right text-slate-400" style={{ fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase' }}>Shares</span>
          <span className="col-span-2 text-right text-slate-400" style={{ fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase' }}>Ownership</span>
          <span className="col-span-2 text-right text-slate-400" style={{ fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase' }}>Since</span>
        </div>

        <div className="divide-y divide-slate-50">
          {displayedRows.map((sh, idx) => {
            const rank = idx + 1;
            const isTop = rank === 1;
            return (
              <div
                key={sh.id}
                className={`px-6 py-3.5 grid grid-cols-12 gap-2 items-center transition-colors ${
                  sh.isCurrentUser
                    ? 'bg-blue-50/60 hover:bg-blue-50'
                    : 'hover:bg-slate-50/60'
                }`}
              >
                {/* Rank */}
                <div className="col-span-1">
                  {isTop ? (
                    <Crown className="w-4 h-4 text-amber-500" />
                  ) : (
                    <span className="text-slate-400" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                      {rank}
                    </span>
                  )}
                </div>

                {/* Name */}
                <div className="col-span-5 flex items-center gap-2 min-w-0">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    sh.isCurrentUser ? 'bg-blue-100' : sh.isPublic ? 'bg-slate-100' : 'bg-slate-100'
                  }`}>
                    {sh.isPublic
                      ? <User className={`w-3.5 h-3.5 ${sh.isCurrentUser ? 'text-blue-500' : 'text-slate-400'}`} />
                      : <EyeOff className="w-3.5 h-3.5 text-slate-300" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`truncate ${sh.isCurrentUser ? 'text-blue-700' : 'text-slate-700'}`}
                        style={{ fontWeight: sh.isCurrentUser ? 600 : 500, fontSize: '0.83rem' }}
                      >
                        {sh.displayName}
                      </span>
                      {sh.isVerified && (
                        <span className="inline-flex items-center gap-0.5 bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600, lineHeight: 1 }}>
                          <ShieldCheck className="w-2.5 h-2.5" />
                          Verified
                        </span>
                      )}
                      {sh.isCurrentUser && (
                        <span className="inline-flex items-center bg-blue-600 text-white px-1.5 py-0.5 rounded" style={{ fontSize: '0.62rem', fontWeight: 600, lineHeight: 1 }}>
                          You
                        </span>
                      )}
                      {!sh.isPublic && !sh.isCurrentUser && (
                        <span className="text-slate-300" style={{ fontSize: '0.62rem' }}>
                          <EyeOff className="w-2.5 h-2.5 inline" /> hidden
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shares */}
                <div className="col-span-2 text-right">
                  <span className="text-slate-700" style={{ fontWeight: 600, fontSize: '0.83rem' }}>{sh.shares}</span>
                </div>

                {/* Ownership */}
                <div className="col-span-2 text-right">
                  <div>
                    <span className={sh.isCurrentUser ? 'text-blue-700' : 'text-slate-900'} style={{ fontWeight: 600, fontSize: '0.83rem' }}>
                      {sh.ownershipPct.toFixed(1)}%
                    </span>
                    <div className="h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${sh.isCurrentUser ? 'bg-blue-500' : 'bg-slate-400'}`}
                        style={{ width: `${Math.min(sh.ownershipPct * 2, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Date */}
                <div className="col-span-2 text-right">
                  <span className="text-slate-400" style={{ fontSize: '0.72rem' }}>
                    {sh.purchaseDate.slice(0, 7)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show more/less */}
        {shareholders.length > 7 && (
          <div className="border-t border-slate-100">
            <button
              onClick={() => setShowAll(!showAll)}
              className="w-full py-3 flex items-center justify-center gap-2 text-blue-600 hover:bg-blue-50 transition-colors"
              style={{ fontSize: '0.83rem', fontWeight: 500 }}
            >
              {showAll ? (
                <><ChevronUp className="w-4 h-4" /> Show fewer investors</>
              ) : (
                <><ChevronDown className="w-4 h-4" /> Show all {shareholders.length} investors</>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Privacy notice */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-start gap-2">
        <Eye className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
        <p className="text-slate-400" style={{ fontSize: '0.72rem', lineHeight: 1.6 }}>
          Investor names may be anonymized based on individual privacy preferences. When an investor chooses private mode, they appear as "Investor #XXXX". Ownership percentages and share counts are always accurate and unaffected by display settings. Verified badges indicate investors who have completed optional identity confirmation in this demo.
        </p>
      </div>
    </div>
  );
}
