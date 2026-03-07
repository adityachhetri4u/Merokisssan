const ActivityTimeline = ({ items }) => {
  return (
    <article className="holo-card h-full p-4">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Farm Activity Timeline</h3>
      <ul className="mt-4 space-y-4">
        {items.map((item) => (
          <li key={`${item.time}-${item.title}`} className="relative pl-6">
            <span className={`absolute left-0 top-1.5 h-3 w-3 rounded-full ${item.levelClass}`} />
            <p className="text-[15px] font-semibold text-white">{item.title}</p>
            <p className="text-[14px] text-leaf-100/90">{item.description}</p>
            <p className="text-[14px] uppercase tracking-[0.1em] text-leaf-200/80">{item.time}</p>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ActivityTimeline;
