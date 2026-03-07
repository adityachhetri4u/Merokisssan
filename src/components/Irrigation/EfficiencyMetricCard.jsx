const EfficiencyMetricCard = ({ metric, value }) => {
  const toneClass = value >= 85 ? 'bg-emerald-400' : value >= 70 ? 'bg-sky-400' : 'bg-amber-400';

  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <div className="mb-1.5 flex items-center justify-between text-[14px] text-leaf-100">
        <span>{metric}</span>
        <span className="font-semibold text-white">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-[#0a3556]">
        <div className={`h-2 ${toneClass}`} style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }} />
      </div>
    </div>
  );
};

export default EfficiencyMetricCard;
