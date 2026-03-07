import { FiInfo } from 'react-icons/fi';

const ClimateInsightCard = ({ title, icon: Icon = FiInfo, items = [], tone = 'blue' }) => {
  const toneClassMap = {
    blue: 'border-sky-300/35 bg-sky-500/10 text-sky-100',
    green: 'border-emerald-300/35 bg-emerald-500/10 text-emerald-100',
    amber: 'border-amber-300/35 bg-amber-500/10 text-amber-100',
  };

  return (
    <div className="holo-card p-4">
      <h3 className="inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300">
        <Icon size={15} aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className={`rounded-lg border px-2.5 py-2 text-[14px] leading-snug ${toneClassMap[tone] || toneClassMap.blue}`}
          >
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClimateInsightCard;
