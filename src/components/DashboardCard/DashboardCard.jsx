const DashboardCard = ({
  title,
  children,
  value,
  subtitle,
  delay = 0,
  className = '',
  contentClassName = '',
}) => {
  return (
    <div className={`holo-card ${className}`} style={{ '--delay': `${delay}s` }}>
      <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300">{title}</h3>
      {value && <p className="mt-1 text-xl font-semibold text-leaf-100">{value}</p>}
      {subtitle && <p className="mt-1 text-base text-leaf-200/80">{subtitle}</p>}
      {children && <div className={`mt-2 ${contentClassName}`}>{children}</div>}
    </div>
  );
};

export default DashboardCard;
