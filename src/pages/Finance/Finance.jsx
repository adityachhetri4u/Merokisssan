import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { financeData } from '../../data/mockData';

const Finance = () => {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-leaf-900">Finance & Risk Protection</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Loan Eligibility Indicator" value={financeData.loanEligibility} />

        <DashboardCard title="Micro-insurance Options">
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
            {financeData.microInsurance.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Financial Advisory" value={financeData.advisory} />
      </div>
    </section>
  );
};

export default Finance;
