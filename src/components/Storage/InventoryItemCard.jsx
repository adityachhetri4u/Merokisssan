const statusClassMap = {
  Excellent: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100',
  Good: 'border-sky-400/40 bg-sky-500/15 text-sky-100',
  Fair: 'border-amber-400/40 bg-amber-500/15 text-amber-100',
};

const InventoryItemCard = ({ item }) => {
  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[14px] font-semibold text-white">{item.crop}</p>
        <span className={`rounded-full border px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.08em] ${statusClassMap[item.status] || statusClassMap.Good}`}>
          {item.status}
        </span>
      </div>
      <p className="mt-1 text-[14px] text-leaf-100">{item.quantity}</p>
      <p className="text-[14px] text-leaf-200">Location: {item.storage}</p>
    </div>
  );
};

export default InventoryItemCard;
