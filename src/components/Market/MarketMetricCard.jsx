const toneClassMap = {
  blue: 'border-sky-300/30 bg-sky-500/10',
  green: 'border-emerald-300/30 bg-emerald-500/10',
  amber: 'border-amber-300/30 bg-amber-500/10',
  red: 'border-rose-300/30 bg-rose-500/10',
};

const trendToneClass = {
  up: 'text-emerald-100',
  down: 'text-rose-100',
  neutral: 'text-leaf-100',
};

const MarketMetricCard = ({ icon: Icon, label, value, description, trend, tone = 'blue' }) => {
  const trendType = trend?.startsWith('+') ? 'up' : trend?.startsWith('-') ? 'down' : 'neutral';
  const trendSymbol = trendType === 'up' ? '↑' : trendType === 'down' ? '↓' : '•';

  return (
    <article className={`rounded-xl border p-4 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-leaf-200">{label}</p>
        {Icon ? <Icon size={16} className="text-leaf-100/90" aria-hidden="true" /> : null}
      </div>
      <p className="mt-2 text-2xl font-semibold leading-tight text-white">{value}</p>
      {description ? <p className="mt-1 text-[14px] text-leaf-100/90">{description}</p> : null}
      {trend ? <p className={`mt-2 text-[14px] font-medium ${trendToneClass[trendType]}`}>{trendSymbol} {trend}</p> : null}
    </article>
  );
};

export default MarketMetricCard;
