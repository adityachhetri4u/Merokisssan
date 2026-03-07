const TransactionItem = ({ item }) => {
  const isIncome = item.type === 'income';

  return (
    <div className="flex items-center justify-between rounded-lg border border-leaf-300/25 bg-[#06213f]/70 px-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-[14px] font-semibold text-white">{item.description}</p>
        <p className="text-[14px] text-leaf-200">{item.date}</p>
      </div>
      <span className={`ml-3 text-[14px] font-semibold ${isIncome ? 'text-emerald-100' : 'text-rose-100'}`}>
        {isIncome ? '+' : ''}{item.amount}
      </span>
    </div>
  );
};

export default TransactionItem;
