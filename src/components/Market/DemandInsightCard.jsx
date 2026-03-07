const DemandInsightCard = ({ title, window, tone = 'blue' }) => {
  const toneClassMap = {
    blue: 'border-sky-300/30 bg-sky-500/10 text-sky-100',
    green: 'border-emerald-300/30 bg-emerald-500/10 text-emerald-100',
    amber: 'border-amber-300/30 bg-amber-500/10 text-amber-100',
  };

  return (
    <div className={`rounded-lg border p-3 ${toneClassMap[tone] || toneClassMap.blue}`}>
      <p className="text-[14px] font-semibold text-white">{title}</p>
      <p className="mt-1 text-[14px]">Peak demand: {window}</p>
    </div>
  );
};

export default DemandInsightCard;
