const toneClassMap = {
  blue: 'border-sky-300/30 bg-sky-500/10',
  green: 'border-emerald-300/30 bg-emerald-500/10',
  amber: 'border-amber-300/30 bg-amber-500/10',
};

const IrrigationMetricCard = ({ icon: Icon, label, value, description, progress, tone = 'blue' }) => {
  return (
    <article className={`rounded-xl border p-4 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-leaf-200">{label}</p>
        {Icon ? <Icon size={16} aria-hidden="true" className="text-leaf-100/90" /> : null}
      </div>
      <p className="mt-2 text-2xl font-semibold leading-tight text-white">{value}</p>
      {description ? <p className="mt-1 text-[14px] text-leaf-100/90">{description}</p> : null}

      {typeof progress === 'number' ? (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-[14px] text-leaf-200/90">
            <span>0%</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded bg-[#0a3556]">
            <div className="h-2 rounded bg-[#66f7bc]" style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }} />
          </div>
        </div>
      ) : null}
    </article>
  );
};

export default IrrigationMetricCard;
