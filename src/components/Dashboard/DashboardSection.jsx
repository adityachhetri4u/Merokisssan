const DashboardSection = ({ icon: Icon, title, subtitle, children, className = '' }) => {
  return (
    <article className={`rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4 shadow-[0_8px_20px_rgba(0,6,20,0.32)] ${className}`}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
            {Icon ? <Icon size={15} aria-hidden="true" /> : null}
            {title}
          </h3>
          {subtitle ? <p className="mt-1 text-[14px] text-leaf-200/85">{subtitle}</p> : null}
        </div>
      </div>
      {children}
    </article>
  );
};

export default DashboardSection;
