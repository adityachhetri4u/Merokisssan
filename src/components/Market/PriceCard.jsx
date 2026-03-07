const trendClassMap = {
  up: 'text-emerald-100',
  down: 'text-rose-100',
  neutral: 'text-leaf-100',
};

const barClassMap = {
  up: 'bg-emerald-400',
  down: 'bg-rose-400',
  neutral: 'bg-sky-400',
};

const PriceCard = ({ market, price, trend = '+0%' }) => {
  const trendType = trend.startsWith('+') ? 'up' : trend.startsWith('-') ? 'down' : 'neutral';

  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15px] font-semibold text-white">{market}</p>
        <p className={`text-[14px] font-medium ${trendClassMap[trendType]}`}>{trendType === 'up' ? '↑' : trendType === 'down' ? '↓' : '→'} {trend}</p>
      </div>
      <p className="mt-1 text-[16px] font-semibold text-white">NPR {price}/kg</p>
      <div className="mt-2 h-2 overflow-hidden rounded bg-[#0a3556]">
        <div className={`h-2 ${barClassMap[trendType]}`} style={{ width: `${Math.min((price / 55) * 100, 100)}%` }} />
      </div>
    </div>
  );
};

export default PriceCard;
