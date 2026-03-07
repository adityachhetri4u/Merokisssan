const toneClassMap = {
  up: 'text-emerald-100 border-emerald-400/30 bg-emerald-500/10',
  down: 'text-rose-100 border-rose-400/30 bg-rose-500/10',
  stable: 'text-sky-100 border-sky-400/30 bg-sky-500/10',
};

const MarketTrendCard = ({ crop, trend }) => {
  const trendType = trend.includes('↑') ? 'up' : trend.includes('↓') ? 'down' : 'stable';

  return (
    <div className={`flex items-center justify-between rounded-lg border px-3 py-2 text-[14px] ${toneClassMap[trendType] || toneClassMap.stable}`}>
      <span>{crop}</span>
      <span className="font-semibold">{trend}</span>
    </div>
  );
};

export default MarketTrendCard;
