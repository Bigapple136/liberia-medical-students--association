/**
 * PillarBadge – Small colored chip identifying an impact pillar.
 * Colors map to LMSA design tokens.
 */
import clsx from 'clsx';

export const PILLAR_COLORS = {
  advocacy: 'bg-lmsa-100 text-lmsa-700 border border-lmsa-200',
  academics: 'bg-lmsa-50 text-lmsa-900 border border-lmsa-200',
  community: 'bg-lmsa-50 text-lmsa-900 border border-lmsa-200',
  achievements: 'bg-amber-100 text-amber-800 border border-amber-200',
};

export const PILLAR_LABELS = {
  advocacy: 'Advocacy & Welfare',
  academics: 'Academics & Research',
  community: 'Community Service',
  achievements: 'Student Achievements',
};

export const PILLAR_VALUES = {
  advocacy: ['news', 'announcement', 'health'],
  academics: ['academic', 'opportunity'],
  community: ['event'],
  achievements: ['achievement'],
};

export default function PillarBadge({ category, className = '' }) {
  // Find which pillar this category belongs to
  const findPillar = (cat) => {
    for (const [pillar, cats] of Object.entries(PILLAR_VALUES)) {
      if (cats.includes(cat)) return pillar;
    }
    return null;
  };

  const pillar = findPillar(category);
  if (!pillar) return null;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider',
        PILLAR_COLORS[pillar],
        className
      )}
    >
      {PILLAR_LABELS[pillar]}
    </span>
  );
}