const statusClassMap = {
  Active: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100',
  Pending: 'border-amber-400/35 bg-amber-500/10 text-amber-100',
};

const InsuranceCard = ({ plan }) => {
  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15px] font-semibold text-white">{plan.name}</p>
        <span className={`rounded-full border px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.08em] ${statusClassMap[plan.status] || statusClassMap.Pending}`}>
          {plan.status}
        </span>
      </div>
      <p className="mt-1 text-[14px] text-leaf-100">Coverage: {plan.coverage}</p>
      <p className="text-[14px] text-leaf-200">Premium: {plan.premium}</p>
    </div>
  );
};

export default InsuranceCard;
