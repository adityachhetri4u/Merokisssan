const toneClassMap = {
  blue: 'border-sky-300/35 bg-sky-500/10 text-sky-100',
  green: 'border-emerald-300/35 bg-emerald-500/10 text-emerald-100',
  red: 'border-rose-300/35 bg-rose-500/10 text-rose-100',
};

const MetricTile = ({ label, value, icon: Icon, tone = 'blue' }) => {
  return (
    <div className={`rounded-md border px-2.5 py-2 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <div className="mb-1 flex items-center gap-1.5 text-[14px] uppercase tracking-[0.08em] opacity-90">
        {Icon ? <Icon size={12} aria-hidden="true" /> : null}
        <span>{label}</span>
      </div>
      <p className="text-base font-semibold leading-none">{value}</p>
    </div>
  );
};

export default MetricTile;
