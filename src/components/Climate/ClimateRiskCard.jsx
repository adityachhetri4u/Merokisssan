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
    <div className="holo-card">
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-300">{title}</h3>
      <div className="mt-3 space-y-2.5">
        {risks.map((risk) => {
          const levelKey = (risk.level || 'low').toLowerCase();
          return (
            <div key={risk.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-leaf-100">
                <span>{risk.label}</span>
                <span className="text-leaf-200">{risk.value}%</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded bg-leaf-900/60">
                  <div
                    className={`h-2 ${barColorMap[levelKey] || barColorMap.low}`}
                    style={{ width: `${Math.min(Math.max(risk.value, 0), 100)}%` }}
                  />
                </div>
                <span
                  className={`inline-flex min-w-[58px] items-center justify-center rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] ${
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

