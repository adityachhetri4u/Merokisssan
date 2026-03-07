const badgeClassMap = {
  Available: 'bg-emerald-500/15 text-emerald-100 border-emerald-400/35',
  Scheduled: 'bg-sky-500/15 text-sky-100 border-sky-400/35',
  Premium: 'bg-amber-500/15 text-amber-100 border-amber-400/35',
};

const TransportOptionCard = ({ option }) => {
  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15px] font-semibold text-white">{option.name}</p>
        <span className={`rounded-full border px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.08em] ${badgeClassMap[option.status] || badgeClassMap.Scheduled}`}>
          {option.status}
        </span>
      </div>
      <p className="mt-1 text-[14px] text-leaf-100">{option.cost}</p>
      <p className="text-[14px] text-leaf-200">{option.detail}</p>
    </div>
  );
};

export default TransportOptionCard;
