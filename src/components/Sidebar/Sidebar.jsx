const utilityItems = ['User Profile', 'Settings', 'About'];

const Sidebar = ({ isOpen, onClose, onToggle }) => {
  return (
    <>
      {isOpen && <button className="holo-overlay md:hidden" onClick={onClose} type="button" aria-label="Close sidebar" />}

      <aside
        className={`holo-panel fixed left-0 top-0 z-40 h-screen w-64 border-y-0 border-l-0 transition-all duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:w-16 md:translate-x-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-3">
          <div>
            <button className="holo-action-btn mb-4" onClick={onToggle} type="button">
              {isOpen ? '<' : '>'}
            </button>

            <p className={`mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-leaf-200 ${isOpen ? 'opacity-100' : 'md:opacity-0'}`}>
              MeroKissan
            </p>

            <nav className="space-y-2">
              {utilityItems.map((item, index) => (
                <button
                  key={item}
                  className="holo-nav-link holo-sidebar-item w-full text-left"
                  style={{ '--delay': `${index * 0.06}s` }}
                  type="button"
                >
                  {isOpen ? item : item.charAt(0)}
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-2">
            <button className="holo-action-btn w-full" type="button">Theme</button>
            <button className="holo-action-btn w-full" type="button">Logout</button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
