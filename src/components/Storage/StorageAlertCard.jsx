const toneClassMap = {
  info: 'border-sky-400/35 bg-sky-500/10 text-sky-100',
  warning: 'border-amber-400/35 bg-amber-500/10 text-amber-100',
  success: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100',
};

const StorageAlertCard = ({ title, message, tone = 'info' }) => {
  return (
    <div className={`rounded-lg border px-3 py-2.5 text-[14px] ${toneClassMap[tone] || toneClassMap.info}`}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 opacity-95">{message}</p>
    </div>
  );
};

export default StorageAlertCard;
