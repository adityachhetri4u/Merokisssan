import { FiSun, FiDroplet, FiThermometer } from 'react-icons/fi';

const iconMap = {
  yield: FiThermometer,
  heat: FiSun,
  drought: FiDroplet,
};

const statusColorMap = {
  low: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/50',
  medium: 'text-amber-300 bg-amber-500/10 border-amber-400/50',
  high: 'text-rose-300 bg-rose-500/10 border-rose-400/50',
};

const barColorMap = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-400',
};

const ClimateMetricCard = ({
  title,
  value,
  unit,
  icon = 'yield',
  status = 'low',
  progress = 0,
  description,
}) => {
  const Icon = iconMap[icon] || FiThermometer;
  const statusKey = status.toLowerCase();

  return (
    <div className="holo-card flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
            <Icon size={16} />
          </span>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-300">{title}</h3>
        </div>
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] ${
            statusColorMap[statusKey] || statusColorMap.low
          }`}
        >
          {status}
        </span>
      </div>

      <div className="flex items-baseline gap-1 text-leaf-100">
        <span className="text-xl font-semibold">{value}</span>
        {unit ? <span className="text-[11px] text-leaf-300/90">{unit}</span> : null}
      </div>

      {description ? <p className="text-[11px] text-leaf-200">{description}</p> : null}

      <div className="mt-auto space-y-1.5">
        <div className="flex items-center justify-between text-[10px] text-leaf-300/90">
          <span>0</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded bg-leaf-900/60">
          <div
            className={`h-2 rounded ${barColorMap[statusKey] || barColorMap.low}`}
            style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ClimateMetricCard;

