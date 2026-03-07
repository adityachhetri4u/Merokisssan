import CardNav from './CardNav';

const Navbar = ({ items }) => {
  const cardItems = [
    {
      label: 'Overview',
      bgColor: '#153b4a',
      textColor: '#e7fff3',
      links: [
        { label: 'Dashboard', ariaLabel: 'Go to Dashboard', href: '/dashboard' },
        { label: 'Climate', ariaLabel: 'Go to Climate Intelligence', href: '/climate' },
        { label: 'About', ariaLabel: 'Learn about MeroKissan', href: '/dashboard' },
      ],
    },
    {
      label: 'Operations',
      bgColor: '#1a4457',
      textColor: '#e7fff3',
      links: [
        { label: 'Irrigation', ariaLabel: 'Go to Irrigation and Water', href: '/irrigation' },
        { label: 'Storage', ariaLabel: 'Go to Storage and Post-Harvest', href: '/storage' },
        { label: 'Market', ariaLabel: 'Go to Market and Price', href: '/market' },
      ],
    },
    {
      label: 'Economy',
      bgColor: '#1f4d60',
      textColor: '#e7fff3',
      links: [
        { label: 'Finance', ariaLabel: 'Go to Finance and Risk', href: '/finance' },
        { label: 'Reports', ariaLabel: 'Open finance reports', href: '/finance' },
      ],
    },
    {
      label: 'Account',
      bgColor: '#245865',
      textColor: '#e7fff3',
      links: [
        { label: 'User Profile', ariaLabel: 'Go to user profile', href: '/profile' },
        { label: 'Settings', ariaLabel: 'Open settings', href: '/dashboard' },
        { label: 'Notifications', ariaLabel: 'Open notifications', href: '/dashboard' },
      ],
    },
  ];

  return (
    <header className="holo-header relative z-20 w-full border-b border-leaf-300/30 bg-[#020e24]/95 bg-gradient-to-b from-[#020b1a] to-[#031633] pb-4 pt-4 backdrop-blur md:pb-6 md:pt-6">
      <div className="mx-auto w-full max-w-[1600px] px-4 md:px-6 lg:px-8">
        <CardNav
          items={cardItems.length ? cardItems : items}
          baseColor="#031633"
          menuColor="#d5ffe9"
          accentColor="#68f7b0"
          ease="power3.out"
          theme="dark"
        />
      </div>
    </header>
  );
};

export default Navbar;
