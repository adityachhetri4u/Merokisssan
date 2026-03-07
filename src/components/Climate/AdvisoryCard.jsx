import { FiAlertTriangle, FiCloudDrizzle, FiShield } from 'react-icons/fi';

const severityColorMap = {
  low: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100',
  medium: 'border-amber-400/40 bg-amber-500/10 text-amber-100',
  high: 'border-rose-400/40 bg-rose-500/10 text-rose-100',
};

const badgeColorMap = {
  low: 'bg-emerald-500/20 text-emerald-100',
  medium: 'bg-amber-500/20 text-amber-100',
  high: 'bg-rose-500/20 text-rose-100',
};

const iconMap = {
  pest: FiShield,
  fertilizer: FiCloudDrizzle,
  disease: FiAlertTriangle,
};

const AdvisoryCard = ({ title, description, severity = 'low', icon = 'pest' }) => {
  const key = severity.toLowerCase();
  const Icon = iconMap[icon] || FiShield;

  return (
    <div
      className={`flex h-full flex-col gap-2 rounded-lg border px-3 py-3 text-[14px] shadow-[0_0_0_1px_rgba(15,118,110,0.25)] ${
        severityColorMap[key] || severityColorMap.low
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h4 className="inline-flex items-center gap-1.5 text-[14px] font-semibold uppercase tracking-[0.12em]">
          <Icon size={14} aria-hidden="true" />
          {title}
        </h4>
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[14px] font-medium uppercase tracking-[0.12em] ${
            badgeColorMap[key] || badgeColorMap.low
          }`}
        >
          {severity}
        </span>
      </div>
      <p className="text-[14px] leading-snug text-leaf-100/90">{description}</p>
    </div>
  );
};

export default AdvisoryCard;

