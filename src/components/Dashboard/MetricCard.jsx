const trendToneClass = {
  up: 'text-emerald-200',
  down: 'text-rose-200',
  neutral: 'text-leaf-200',
};

const borderToneClass = {
  blue: 'border-sky-300/30 bg-sky-500/10',
  green: 'border-emerald-300/30 bg-emerald-500/10',
  amber: 'border-amber-300/30 bg-amber-500/10',
  red: 'border-rose-300/30 bg-rose-500/10',
};

const MetricCard = ({ icon: Icon, label, value, trend, tone = 'blue' }) => {
  const trendType = trend?.startsWith('+') ? 'up' : trend?.startsWith('-') ? 'down' : 'neutral';
  const trendSymbol = trendType === 'up' ? '↑' : trendType === 'down' ? '↓' : '•';

  return (
    <article className={`rounded-xl border p-4 ${borderToneClass[tone] || borderToneClass.blue}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-leaf-200">{label}</p>
        {Icon ? <Icon size={16} aria-hidden="true" className="text-leaf-100/90" /> : null}
      </div>
      <p className="mt-2 text-2xl font-semibold leading-none text-white">{value}</p>
      {trend ? (
        <p className={`mt-2 text-[14px] font-medium ${trendToneClass[trendType]}`}>
          {trendSymbol} {trend}
        </p>
      ) : null}
    </article>
  );
};

export default MetricCard;
