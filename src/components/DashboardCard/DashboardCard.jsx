const DashboardCard = ({ title, children, value, subtitle }) => {
  return (
    <div className="rounded-xl border border-leaf-100 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-slate-500">{title}</h3>
      {value && <p className="mt-2 text-2xl font-semibold text-leaf-800">{value}</p>}
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
};

export default DashboardCard;
