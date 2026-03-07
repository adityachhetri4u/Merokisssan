const EquipmentCard = ({ icon: Icon, name, status, usage }) => {
  return (
    <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[14px] font-semibold text-white">{name}</p>
        {Icon ? <Icon size={16} className="text-leaf-100/90" aria-hidden="true" /> : null}
      </div>
      <p className="mt-1 text-[14px] text-leaf-100">{status}</p>
      <p className="text-[14px] uppercase tracking-[0.1em] text-leaf-200/80">{usage}</p>
    </div>
  );
};

export default EquipmentCard;
