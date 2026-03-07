const LoanSummaryCard = ({ loan }) => {
  const items = [
    { label: 'Active Loans', value: `${loan.activeLoans}` },
    { label: 'Total Borrowed', value: loan.totalBorrowed },
    { label: 'Remaining Balance', value: loan.remainingBalance },
  ];

  return (
    <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
      <h3 className="mb-3 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">Loan Details</h3>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-2.5">
            <p className="text-[14px] uppercase tracking-[0.08em] text-leaf-200">{item.label}</p>
            <p className="mt-1 text-[14px] font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-amber-300/30 bg-amber-500/10 p-2.5 text-[14px] text-amber-100">
        <p>Next Payment: {loan.nextPayment}</p>
        <p className="text-[14px]">Interest Rate: {loan.interestRate}</p>
      </div>
    </div>
  );
};

export default LoanSummaryCard;
