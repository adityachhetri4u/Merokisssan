const statusClassMap = {
  Active: 'bg-emerald-500/15 text-emerald-100 border-emerald-400/35',
  Available: 'bg-sky-500/15 text-sky-100 border-sky-400/35',
  Seasonal: 'bg-amber-500/15 text-amber-100 border-amber-400/35',
};

const WaterSourceCard = ({ source }) => {
  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15px] font-semibold text-white">{source.source}</p>
        <span className={`rounded-full border px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.08em] ${statusClassMap[source.status] || statusClassMap.Available}`}>
          {source.status}
        </span>
      </div>
      <p className="mt-1 text-[14px] text-leaf-100">Capacity: {source.capacity}</p>
    </div>
  );
};

export default WaterSourceCard;
