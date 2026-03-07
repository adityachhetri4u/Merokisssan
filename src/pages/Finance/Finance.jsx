import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { financeData } from '../../data/mockData';

const Finance = () => {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Finance & Risk Protection</h2>
        <p className="hidden text-[11px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Income • Loans • Insurance
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Main content */}
        <div className="space-y-4 xl:col-span-7">
          <div className="grid gap-4 lg:grid-cols-4">
            <DashboardCard 
              title="Total Income" 
              value={financeData.financialSummary.totalIncome} 
              subtitle="This Season"
              delay={0.04} 
            />
            <DashboardCard 
              title="Total Expenses" 
              value={financeData.financialSummary.totalExpenses} 
              delay={0.08} 
            />
            <DashboardCard 
              title="Net Profit" 
              value={financeData.financialSummary.netProfit} 
              delay={0.12} 
            />
            <DashboardCard 
              title="Profit Margin" 
              value={financeData.financialSummary.profitMargin} 
              delay={0.16} 
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Recent Transactions" delay={0.20}>
              <div className="space-y-2">
                {financeData.recentTransactions.map((transaction, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-leaf-50">{transaction.description}</p>
                      <p className="text-xs text-leaf-300">{transaction.date}</p>
                    </div>
                    <span className={`ml-3 font-semibold ${
                      transaction.type === 'income' ? 'text-earth-300' : 'text-red-300'
                    }`}>
                      {transaction.amount}
                    </span>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Loan Details" delay={0.24}>
              <div className="space-y-3">
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Active Loans</span>
                  <span className="font-medium text-leaf-50">{financeData.loanDetails.activeLoans}</span>
                </div>
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Total Borrowed</span>
                  <span className="font-medium text-leaf-50">{financeData.loanDetails.totalBorrowed}</span>
                </div>
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Remaining</span>
                  <span className="font-medium text-yellow-300">{financeData.loanDetails.remainingBalance}</span>
                </div>
                <div className="rounded border border-earth-500/40 bg-earth-900/40 p-3">
                  <p className="text-xs text-leaf-200">Next Payment</p>
                  <p className="mt-1 font-medium text-earth-300">{financeData.loanDetails.nextPayment}</p>
                  <p className="mt-1 text-xs text-leaf-300">Interest Rate: {financeData.loanDetails.interestRate}</p>
                </div>
              </div>
            </DashboardCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Loan Eligibility" delay={0.28}>
              <div className="space-y-3">
                <div className="rounded border border-earth-500/40 bg-earth-900/40 p-4">
                  <p className="text-lg font-medium text-earth-300">{financeData.loanEligibility}</p>
                  <p className="mt-2 text-sm text-leaf-200">{financeData.advisory}</p>
                </div>
              </div>
            </DashboardCard>

            <DashboardCard title="Insurance Plans" delay={0.32}>
              <div className="space-y-3">
                {financeData.insurancePlans.map((plan, index) => (
                  <div key={index} className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-leaf-50">{plan.name}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs ${
                        plan.status === 'Active' ? 'bg-earth-500/20 text-earth-300' :
                        'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {plan.status}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-leaf-200">
                      <span>Coverage: {plan.coverage}</span>
                      <span>Premium: {plan.premium}</span>
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Savings Goal Progress" delay={0.36}>
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-leaf-100">
                  <span>Target</span>
                  <span>{financeData.savingsGoal.target}</span>
                </div>
                <div className="h-4 rounded-full bg-leaf-900/60">
                  <div
                    className="h-4 rounded-full bg-gradient-to-r from-earth-500 to-leaf-400"
                    style={{ width: `${financeData.savingsGoal.percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-leaf-200">Current Savings: {financeData.savingsGoal.current}</span>
                  <span className="font-medium text-earth-300">{financeData.savingsGoal.percentage}%</span>
                </div>
              </div>
            </DashboardCard>

            <DashboardCard title="Available Subsidies & Grants" delay={0.40}>
              <ul className="space-y-2 text-sm text-leaf-100">
                {financeData.subsidies.map((subsidy, index) => (
                  <li key={index} className="flex items-start rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                    <span className="mr-2 mt-0.5 text-earth-400">•</span>
                    <span>{subsidy}</span>
                  </li>
                ))}
              </ul>
            </DashboardCard>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 xl:col-span-5">
          <DashboardCard title="Payment Reminders" delay={0.44}>
            <ul className="space-y-2 text-[11px] text-leaf-100">
              <li className="rounded border border-yellow-500/40 bg-yellow-900/30 px-2.5 py-2">
                <span className="font-semibold text-yellow-300">Due Soon:</span> Loan EMI - NPR 8,500 (March 15)
              </li>
              <li className="rounded border border-earth-500/40 bg-earth-900/35 px-2.5 py-2">
                <span className="font-semibold text-earth-300">Upcoming:</span> Insurance Premium (March 20)
              </li>
              <li className="rounded border border-leaf-500/30 bg-leaf-900/35 px-2.5 py-2">
                <span className="font-semibold text-leaf-300">Reminder:</span> Tax filing deadline (March 31)
              </li>
            </ul>
          </DashboardCard>

          <DashboardCard title="Financial Tools" delay={0.48}>
            <div className="space-y-2">
              <button className="w-full rounded border border-earth-500/70 bg-earth-500/20 px-3 py-2 text-left text-xs font-medium text-earth-300 transition hover:bg-earth-500/30">
                Apply for Loan
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                Insurance Calculator
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                Subsidy Eligibility Check
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                Download Reports
              </button>
            </div>
          </DashboardCard>

          <DashboardCard title="Micro-insurance Options" delay={0.52}>
            <ul className="space-y-2 text-sm text-leaf-100">
              {financeData.microInsurance.map((option) => (
                <li key={option} className="rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                  <span className="text-leaf-50">{option}</span>
                </li>
              ))}
            </ul>
          </DashboardCard>

          <DashboardCard title="Financial Advisory" delay={0.56}>
            <div className="rounded border border-earth-500/40 bg-earth-900/40 p-3">
              <p className="text-xs leading-relaxed text-leaf-100">{financeData.advisory}</p>
            </div>
          </DashboardCard>

          <DashboardCard title="Monthly Summary" delay={0.60}>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                <span className="text-leaf-200">Revenue Sources</span>
                <span className="font-medium text-earth-300">4</span>
              </div>
              <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                <span className="text-leaf-200">Total Transactions</span>
                <span className="font-medium text-leaf-50">28</span>
              </div>
              <div className="flex justify-between rounded border border-earth-500/40 bg-earth-900/40 p-2">
                <span className="text-leaf-200">Profit Growth</span>
                <span className="font-medium text-earth-300">+15%</span>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Investment Opportunities" delay={0.64}>
            <div className="space-y-2 text-[11px] text-leaf-200">
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Equipment Upgrade</p>
                <p className="mt-1 text-leaf-300">Est. ROI: 18 months</p>
              </div>
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Drip Irrigation System</p>
                <p className="mt-1 text-leaf-300">Subsidy available: 40%</p>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </section>
  );
};

export default Finance;
