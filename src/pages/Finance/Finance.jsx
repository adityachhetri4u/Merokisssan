import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { financeData } from '../../data/mockData';

const Finance = () => {
  return (
    <section className="space-y-4">
      <h2 className="page-title">Finance & Risk Protection</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Loan Eligibility Indicator" value={financeData.loanEligibility} delay={0.04} />

        <DashboardCard title="Micro-insurance Options" delay={0.08}>
          <ul className="list-disc space-y-1 pl-5 text-sm text-leaf-100">
            {financeData.microInsurance.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Financial Advisory" value={financeData.advisory} delay={0.12} />
      </div>
    </section>
  );
};

export default Finance;
