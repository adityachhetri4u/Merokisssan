const StorageConditionCard = ({ icon: Icon, label, value, tone = 'blue' }) => {
  const toneClassMap = {
    blue: 'border-sky-300/30 bg-sky-500/10 text-sky-100',
    green: 'border-emerald-300/30 bg-emerald-500/10 text-emerald-100',
    amber: 'border-amber-300/30 bg-amber-500/10 text-amber-100',
  };

  return (
    <div className={`rounded-lg border p-3 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[14px] uppercase tracking-[0.08em]">{label}</p>
        {Icon ? <Icon size={14} aria-hidden="true" /> : null}
      </div>
      <p className="mt-2 text-xl font-semibold leading-none text-white">{value}</p>
    </div>
  );
};

export default StorageConditionCard;
