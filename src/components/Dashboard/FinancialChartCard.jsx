import { FiBarChart2 } from 'react-icons/fi';
import DashboardSection from './DashboardSection';

const FinancialChartCard = ({ financePanel, marketTrend }) => {
  const bars = financePanel.trend || [];

  return (
    <DashboardSection icon={FiBarChart2} title="Finance" subtitle="Income vs Expenses performance">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-2.5">
          <p className="text-[14px] uppercase tracking-[0.08em] text-leaf-200">Income</p>
          <p className="mt-1 text-[14px] font-semibold text-white">{financePanel.income}</p>
        </div>
        <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-2.5">
          <p className="text-[14px] uppercase tracking-[0.08em] text-leaf-200">Expenses</p>
          <p className="mt-1 text-[14px] font-semibold text-white">{financePanel.expenses}</p>
        </div>
        <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-2.5">
          <p className="text-[14px] uppercase tracking-[0.08em] text-leaf-200">Profit</p>
          <p className="mt-1 text-[14px] font-semibold text-white">{financePanel.profitPerMin}</p>
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-[14px] uppercase tracking-[0.08em] text-leaf-200">
          <span>7-day trend</span>
          <span className="text-[#66f7bc]">{marketTrend}</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {bars.map((point, index) => (
            <div key={`finance-bar-${index}`} className="rounded bg-[#0a3556]/80 p-1">
              <div className="h-16 rounded bg-[#0b4a6a]/70">
                <div className="w-full rounded bg-[#66f7bc]" style={{ height: `${point}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardSection>
  );
};

export default FinancialChartCard;
