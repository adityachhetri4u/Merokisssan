import { FaChartLine, FaHandHoldingDollar, FaMoneyCheckDollar, FaPiggyBank } from 'react-icons/fa6';
import FinanceMetricCard from '../../components/Finance/FinanceMetricCard';
import TransactionItem from '../../components/Finance/TransactionItem';
import LoanSummaryCard from '../../components/Finance/LoanSummaryCard';
import InsuranceCard from '../../components/Finance/InsuranceCard';
import SavingsProgressCard from '../../components/Finance/SavingsProgressCard';
import FinanceAlertCard from '../../components/Finance/FinanceAlertCard';
import FinanceActionButton from '../../components/Finance/FinanceActionButton';
import { financeData } from '../../data/mockData';

const Finance = () => {
  const paymentReminders = [
    {
      title: 'Loan EMI Due Soon',
      message: 'NPR 8,500 due on March 15. Keep balance ready to avoid late fee.',
      tone: 'urgent',
    },
    {
      title: 'Insurance Premium',
      message: 'Equipment Protection premium is due on March 20.',
      tone: 'warning',
    },
    {
      title: 'Tax Filing Window',
      message: 'File seasonal tax statement before March 31.',
      tone: 'info',
    },
  ];

  const monthlySummary = [
    { label: 'Revenue Sources', value: '4', tone: 'text-sky-100' },
    { label: 'Total Transactions', value: String(financeData.recentTransactions.length), tone: 'text-leaf-100' },
    { label: 'Profit Growth', value: '+15%', tone: 'text-emerald-100' },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="page-title">Finance & Risk Protection</h2>
        <p className="text-[14px] uppercase tracking-[0.12em] text-leaf-300/80">
          Financial Overview • Transactions • Insurance • Planning
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FinanceMetricCard
          icon={FaMoneyCheckDollar}
          label="Total Income"
          value={financeData.financialSummary.totalIncome}
          description="Season-to-date inflow"
          trend="+11% vs last month"
          tone="green"
        />
        <FinanceMetricCard
          icon={FaHandHoldingDollar}
          label="Total Expenses"
          value={financeData.financialSummary.totalExpenses}
          description="Inputs, labor, and logistics"
          trend="-2% input waste"
          tone="red"
        />
        <FinanceMetricCard
          icon={FaChartLine}
          label="Net Profit"
          value={financeData.financialSummary.netProfit}
          description="After current liabilities"
          trend="+15% growth"
          tone="blue"
        />
        <FinanceMetricCard
          icon={FaPiggyBank}
          label="Profit Margin"
          value={financeData.financialSummary.profitMargin}
          description="Farm operation margin"
          trend="Stable"
          tone="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Transactions & Loans</h3>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <p className="text-[14px] font-semibold text-leaf-100">Recent Transactions</p>
                {financeData.recentTransactions.map((transaction, index) => (
                  <TransactionItem key={`${transaction.date}-${index}`} item={transaction} />
                ))}
              </div>
              <LoanSummaryCard loan={financeData.loanDetails} />
            </div>
          </section>

          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Insurance & Risk Protection</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {financeData.insurancePlans.map((plan, index) => (
                <InsuranceCard key={`${plan.name}-${index}`} plan={plan} />
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-sky-300/30 bg-sky-500/10 p-3 text-[14px] text-sky-100">
              <p className="font-semibold">Loan Eligibility</p>
              <p className="mt-1">{financeData.loanEligibility}</p>
              <p className="mt-1 text-[14px] text-leaf-100">{financeData.advisory}</p>
            </div>
          </section>

          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Financial Planning</h3>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              <SavingsProgressCard savings={financeData.savingsGoal} />
              <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
                <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-leaf-200">Available Subsidies & Grants</p>
                <ul className="mt-3 space-y-2">
                  {financeData.subsidies.map((subsidy, index) => (
                    <li key={`${subsidy}-${index}`} className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-3 py-2 text-[14px] text-leaf-100">
                      {subsidy}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-5 xl:col-span-4">
          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Tools & Alerts</h3>
            <div className="mt-3 space-y-2">
              {paymentReminders.map((reminder) => (
                <FinanceAlertCard
                  key={reminder.title}
                  title={reminder.title}
                  message={reminder.message}
                  tone={reminder.tone}
                />
              ))}
            </div>
            <div className="mt-3 space-y-2">
              <FinanceActionButton label="Apply for Loan" tone="green" />
              <FinanceActionButton label="Insurance Calculator" tone="blue" />
              <FinanceActionButton label="Subsidy Eligibility Check" tone="amber" />
              <FinanceActionButton label="Download Financial Reports" tone="blue" />
            </div>
          </section>

          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Micro-insurance Options</h3>
            <ul className="mt-3 space-y-2">
              {financeData.microInsurance.map((option) => (
                <li key={option} className="rounded-lg border border-leaf-300/25 bg-[#06213f]/75 px-3 py-2 text-[14px] text-leaf-100">
                  {option}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Monthly Summary</h3>
            <div className="mt-3 space-y-2">
              {monthlySummary.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg border border-leaf-300/25 bg-[#06213f]/75 px-3 py-2 text-[14px]">
                  <span className="text-leaf-200">{item.label}</span>
                  <span className={`font-semibold ${item.tone}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Financial Advisory</h3>
            <div className="mt-3 rounded-lg border border-sky-300/30 bg-sky-500/10 p-3 text-[14px] leading-relaxed text-sky-100">
              {financeData.advisory}
            </div>
          </section>

          <section className="rounded-2xl border border-leaf-300/30 bg-[#051a34]/80 p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-200">Investment Opportunities</h3>
            <div className="mt-3 space-y-2 text-[14px]">
              <div className="rounded-lg border border-leaf-300/25 bg-[#06213f]/75 p-3">
                <p className="font-semibold text-white">Equipment Upgrade</p>
                <p className="mt-1 text-leaf-200">Estimated ROI: 18 months</p>
              </div>
              <div className="rounded-lg border border-leaf-300/25 bg-[#06213f]/75 p-3">
                <p className="font-semibold text-white">Drip Irrigation System</p>
                <p className="mt-1 text-leaf-200">Subsidy available: 40%</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
};

export default Finance;
