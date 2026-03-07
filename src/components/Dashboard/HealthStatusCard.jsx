import { FiActivity } from 'react-icons/fi';
import DashboardSection from './DashboardSection';

const HealthStatusCard = ({ data, readiness }) => {
  return (
    <DashboardSection icon={FiActivity} title="Crop Health" subtitle={`Next upgrade: ${'⭐'.repeat(Math.min(4, Math.ceil(readiness / 25)))}`}>
      <div className="space-y-3 text-[14px] text-leaf-100">
        <div>
          <div className="mb-1 flex items-center justify-between text-[14px]">
            <span>Health Score</span>
            <span className="font-semibold">{data.health}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded bg-[#0a3556]">
            <div className="h-2 rounded bg-[#66f7bc]" style={{ width: `${data.health}%` }} />
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-[14px]">
            <span>Operational Readiness</span>
            <span className="font-semibold">{readiness}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded bg-[#0a3556]">
            <div className="h-2 rounded bg-sky-300" style={{ width: `${readiness}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-leaf-500/30 pt-2 text-[14px] text-leaf-100/95">
          <p>Stage: {data.growthStage}</p>
          <p>Harvest: {data.harvestIn}</p>
          <p>Pest Risk: {data.pestRisk}</p>
          <p>Status: Stable</p>
        </div>
      </div>
    </DashboardSection>
  );
};

export default HealthStatusCard;
