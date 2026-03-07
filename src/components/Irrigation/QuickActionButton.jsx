const QuickActionButton = ({ label, tone = 'blue' }) => {
  const toneClassMap = {
    blue: 'border-sky-300/50 bg-sky-500/15 text-sky-100 hover:bg-sky-500/25',
    green: 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25',
    amber: 'border-amber-300/50 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25',
  };

  return (
    <button
      type="button"
      className={`w-full rounded-lg border px-3 py-3 text-left text-[14px] font-semibold transition ${toneClassMap[tone] || toneClassMap.blue}`}
    >
      {label}
    </button>
  );
};

export default QuickActionButton;
