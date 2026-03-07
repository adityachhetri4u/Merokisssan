const dotClassMap = {
  good: 'bg-emerald-400',
  warning: 'bg-amber-400',
  danger: 'bg-rose-400',
};

const textClassMap = {
  good: 'text-emerald-100',
  warning: 'text-amber-100',
  danger: 'text-rose-100',
};

const StatusIndicatorRow = ({ label, value, status = 'good' }) => {
  return (
    <div className="flex items-center justify-between rounded-lg border border-leaf-300/25 bg-[#06213f]/70 px-3 py-2">
      <span className="text-[14px] text-leaf-100">{label}</span>
      <span className={`inline-flex items-center gap-1.5 text-[14px] font-medium ${textClassMap[status] || textClassMap.good}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${dotClassMap[status] || dotClassMap.good}`} />
        {value}
      </span>
    </div>
  );
};

export default StatusIndicatorRow;
