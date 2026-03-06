const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-leaf-100 bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-leaf-700">MeroKissan</p>
          <h1 className="text-lg font-semibold text-leaf-900">Climate-Resilient Agriculture</h1>
        </div>
        <div className="rounded-full bg-earth-100 px-3 py-1 text-sm font-medium text-earth-700">
          Farmer View
        </div>
      </div>
    </header>
  );
};

export default Navbar;
