const toneClassMap = {
  blue: 'border-sky-300/35 bg-sky-500/10 text-sky-100',
  green: 'border-emerald-300/35 bg-emerald-500/10 text-emerald-100',
  amber: 'border-amber-300/35 bg-amber-500/10 text-amber-100',
};

const FarmStatCard = ({ icon: Icon, label, value, trend, tone = 'blue' }) => {
  return (
    <article className={`holo-card p-4 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[0.12em] opacity-90">{label}</p>
          <p className="mt-1 text-2xl font-semibold leading-none text-white">{value}</p>
        </div>
        {Icon ? <Icon size={18} aria-hidden="true" className="mt-0.5 opacity-90" /> : null}
      </div>
      {trend ? <p className="mt-2 text-[14px] opacity-90">{trend}</p> : null}
    </article>
  );
};

export default FarmStatCard;
