const badgeClassMap = {
  low: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100',
  medium: 'border-amber-400/40 bg-amber-500/15 text-amber-100',
  high: 'border-rose-400/40 bg-rose-500/15 text-rose-100',
};

const toneClassMap = {
  blue: 'border-sky-300/30 bg-sky-500/10',
  green: 'border-emerald-300/30 bg-emerald-500/10',
  amber: 'border-amber-300/30 bg-amber-500/10',
  red: 'border-rose-300/30 bg-rose-500/10',
};

const StorageMetricCard = ({ icon: Icon, label, value, description, badge, tone = 'blue' }) => {
  return (
    <article className={`rounded-xl border p-4 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-leaf-200">{label}</p>
        {Icon ? <Icon size={16} aria-hidden="true" className="text-leaf-100/90" /> : null}
      </div>
      <p className="mt-2 text-2xl font-semibold leading-tight text-white">{value}</p>
      {description ? <p className="mt-1 text-[14px] text-leaf-100/90">{description}</p> : null}
      {badge ? (
        <span className={`mt-2 inline-flex rounded-full border px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.08em] ${badgeClassMap[badge.toLowerCase()] || badgeClassMap.medium}`}>
          {badge}
        </span>
      ) : null}
    </article>
  );
};

export default StorageMetricCard;
