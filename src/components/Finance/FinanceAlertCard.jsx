const toneClassMap = {
  urgent: 'border-rose-400/35 bg-rose-500/10 text-rose-100',
  warning: 'border-amber-400/35 bg-amber-500/10 text-amber-100',
  info: 'border-sky-400/35 bg-sky-500/10 text-sky-100',
};

const FinanceAlertCard = ({ title, message, tone = 'info' }) => {
  return (
    <div className={`rounded-lg border px-3 py-2.5 text-[14px] ${toneClassMap[tone] || toneClassMap.info}`}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1">{message}</p>
    </div>
  );
};

export default FinanceAlertCard;
