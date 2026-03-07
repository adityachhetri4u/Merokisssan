const levelColorMap = {
  low: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100',
  medium: 'bg-amber-500/15 border-amber-400/40 text-amber-100',
  high: 'bg-rose-500/15 border-rose-400/40 text-rose-100',
};

const barColorMap = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-400',
};

const ClimateRiskCard = ({ title, risks }) => {
  return (
    <div className="holo-card p-4">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">{title}</h3>
      <div className="mt-3 space-y-3">
        {risks.map((risk) => {
          const levelKey = (risk.level || 'low').toLowerCase();
          return (
            <div key={risk.label} className="space-y-2 rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-2.5">
              <div className="flex items-center justify-between text-[14px] text-leaf-100">
                <span className="font-semibold">{risk.label}</span>
                <span className="text-white">{risk.value}% Risk</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="h-2.5 flex-1 overflow-hidden rounded bg-leaf-900/60">
                  <div
                    className={`h-2.5 ${barColorMap[levelKey] || barColorMap.low}`}
                    style={{ width: `${Math.min(Math.max(risk.value, 0), 100)}%` }}
                  />
                </div>
                <span
                  className={`inline-flex min-w-[64px] items-center justify-center rounded-full border px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.12em] ${
                    levelColorMap[levelKey] || levelColorMap.low
                  }`}
                >
                  {risk.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ClimateRiskCard;

