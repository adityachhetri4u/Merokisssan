const CapacityBar = ({ label, percent }) => {
  const colorClass = percent >= 75 ? 'bg-amber-400' : percent >= 55 ? 'bg-sky-400' : 'bg-emerald-400';

  return (
    <div className="space-y-1.5 rounded-lg border border-leaf-300/25 bg-[#06213f]/70 p-2.5">
      <div className="flex items-center justify-between text-[14px] text-leaf-100">
        <span>{label}</span>
        <span className="font-semibold text-white">{percent}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded bg-[#0a3556]">
        <div className={`h-2.5 ${colorClass}`} style={{ width: `${Math.min(Math.max(percent, 0), 100)}%` }} />
      </div>
    </div>
  );
};

export default CapacityBar;
