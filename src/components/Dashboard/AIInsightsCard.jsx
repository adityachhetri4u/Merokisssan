import { FiCpu, FiCheckCircle } from 'react-icons/fi';
import DashboardSection from './DashboardSection';

const AIInsightsCard = ({ tips }) => {
  return (
    <DashboardSection icon={FiCpu} title="AI Insights" subtitle="Recommended actions">
      <ul className="space-y-2">
        {tips.map((tip) => (
          <li key={tip} className="flex items-start gap-2 rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2 text-[14px] text-leaf-100">
            <FiCheckCircle size={13} className="mt-0.5 shrink-0 text-[#66f7bc]" aria-hidden="true" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </DashboardSection>
  );
};

export default AIInsightsCard;
