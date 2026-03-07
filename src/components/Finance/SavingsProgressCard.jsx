const SavingsProgressCard = ({ savings }) => {
  return (
    <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">Savings Goal</h3>
      <p className="mt-2 text-[14px] text-leaf-100">Target: {savings.target}</p>
      <div className="mt-2">
        <div className="mb-1 flex items-center justify-between text-[14px] text-leaf-100">
          <span>Progress</span>
          <span>{savings.percentage}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded bg-[#0a3556]">
          <div className="h-3 rounded bg-emerald-400" style={{ width: `${Math.min(Math.max(savings.percentage, 0), 100)}%` }} />
        </div>
      </div>
      <p className="mt-2 text-[14px] text-emerald-100">Current Savings: {savings.current}</p>
    </div>
  );
};

export default SavingsProgressCard;
