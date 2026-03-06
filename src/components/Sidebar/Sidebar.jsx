import { NavLink } from 'react-router-dom';

const Sidebar = ({ items }) => {
  return (
    <aside className="w-full border-b border-leaf-100 bg-white md:h-[calc(100vh-4rem)] md:w-64 md:border-b-0 md:border-r">
      <nav className="flex gap-2 overflow-x-auto p-3 md:flex-col md:overflow-visible">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition ${
                isActive
                  ? 'bg-leaf-600 text-white'
                  : 'bg-leaf-50 text-leaf-800 hover:bg-leaf-100'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
