import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { FiBell, FiSearch } from 'react-icons/fi';

const CardNav = ({
  items,
  className = '',
  ease = 'power3.out',
  baseColor = '#fff',
  menuColor,
  theme = 'light',
  accentColor = '#4fd27b',
}) => {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);

  const calculateHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 200;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      const contentEl = navEl.querySelector('.card-nav-content');
      if (contentEl) {
        const wasVisible = contentEl.style.visibility;
        const wasPointerEvents = contentEl.style.pointerEvents;
        const wasPosition = contentEl.style.position;
        const wasHeight = contentEl.style.height;

        contentEl.style.visibility = 'visible';
        contentEl.style.pointerEvents = 'auto';
        contentEl.style.position = 'static';
        contentEl.style.height = 'auto';

        contentEl.offsetHeight;

        const topBar = 58;
        const padding = 12;
        const contentHeight = contentEl.scrollHeight;

        contentEl.style.visibility = wasVisible;
        contentEl.style.pointerEvents = wasPointerEvents;
        contentEl.style.position = wasPosition;
        contentEl.style.height = wasHeight;

        return topBar + contentHeight + padding;
      }
    }

    return 196;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;

    gsap.set(navEl, { height: 58, overflow: 'hidden' });
    gsap.set(cardsRef.current, { y: 24, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(navEl, {
      height: calculateHeight,
      duration: 0.4,
      ease,
    });

    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.4, ease, stagger: 0.08 }, '-=0.1');

    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;

    return () => {
      tl?.kill();
      tlRef.current = null;
    };
  }, [ease, items]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;

      if (isExpanded) {
        const newHeight = calculateHeight();
        gsap.set(navRef.current, { height: newHeight });

        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          newTl.progress(1);
          tlRef.current = newTl;
        }
      } else {
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          tlRef.current = newTl;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isExpanded]);

  const toggleMenu = () => {
    let tl = tlRef.current;
    if (!tl) {
      tl = createTimeline();
      tlRef.current = tl;
    }
    if (!tl) return;

    if (!isExpanded) {
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      tl.play(0);
    } else {
      setIsHamburgerOpen(false);
      setIsExpanded(false);
      tl.reverse();
    }
  };

  const setCardRef = (i) => (el) => {
    if (el) cardsRef.current[i] = el;
  };

  const isDark = theme === 'dark';

  return (
    <div className={`card-nav-container relative w-full ${className}`}>
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? 'open' : ''} block h-[58px] rounded-xl border border-leaf-300/35 p-0 shadow-md`}
        style={{
          backgroundColor: baseColor,
          boxShadow: isDark ? '0 12px 35px rgba(0, 8, 24, 0.55)' : '0 8px 22px rgba(0, 0, 0, 0.12)',
        }}
      >
        <div className="card-nav-top absolute inset-x-0 top-0 z-[2] flex h-[58px] items-center justify-between gap-3 px-3 pt-2 pb-1 md:px-4">
          {/* Left: Logo / App name */}
          <div className="flex items-center">
            <span className="rounded-md border border-[#58f5a9]/40 bg-[#0e2a45] px-3 py-1 text-base font-semibold tracking-[0.08em] text-[#d8fff0]">
              MEROKISSAN
            </span>
          </div>

          {/* Center: Search bar (md and up) */}
          <div className="hidden flex-1 justify-center md:flex">
            <div className="relative w-full max-w-2xl">
              <FiSearch
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7df7b7]"
                size={16}
                aria-hidden="true"
              />
              <input
                type="text"
                className="holo-input h-9 w-full rounded-full border-[#58f5a9]/35 bg-[#0c2a43]/80 pl-10 pr-4 text-base"
                placeholder="Search crops, alerts, modules..."
                aria-label="Search"
              />
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-2">
            {/* Search icon on small screens */}
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#58f5a9]/40 bg-[#123b2b]/30 text-[#b7ffd6] transition hover:border-[#8fffc6] hover:text-[#ecfff4] md:hidden"
              aria-label="Search"
            >
              <FiSearch size={14} />
            </button>

            {/* Notification icon */}
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#58f5a9]/40 bg-[#0e2d48]/75 text-[#b7ffd6] transition hover:border-[#8fffc6] hover:text-[#ecfff4]"
              aria-label="Notifications"
            >
              <FiBell size={14} />
            </button>

            {/* Optional profile avatar */}
              <Link
                to="/profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#58f5a9]/45 bg-[#0e2238]/80 text-[14px] font-semibold text-[#d8fff0] transition hover:border-[#8fffc6]"
                aria-label="Profile"
              >
                MK
              </Link>

            {/* Hamburger / menu icon */}
            <button
              type="button"
              className={`hamburger-menu ${isHamburgerOpen ? 'open' : ''} group inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#58f5a9]/45`}
              onClick={toggleMenu}
              aria-label={isExpanded ? 'Close menu' : 'Open menu'}
              style={{ color: menuColor || '#000' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleMenu();
                }
              }}
            >
              <span className="sr-only">Toggle navigation menu</span>
              <div
                className={`hamburger-line absolute h-[2px] w-[14px] bg-current transition-[transform,opacity] duration-300 ease-linear [transform-origin:50%_50%] ${
                  isHamburgerOpen ? 'rotate-45' : '-translate-y-[4px]'
                } group-hover:opacity-75`}
              />
              <div
                className={`hamburger-line absolute h-[2px] w-[14px] bg-current transition-[transform,opacity] duration-300 ease-linear [transform-origin:50%_50%] ${
                  isHamburgerOpen ? '-rotate-45' : 'translate-y-[4px]'
                } group-hover:opacity-75`}
              />
            </button>
          </div>
        </div>

        <div
          className={`card-nav-content absolute bottom-0 left-0 right-0 top-[58px] z-[1] grid grid-cols-1 gap-1.5 p-2 ${
            isExpanded ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
          } md:grid-cols-2 lg:grid-cols-4`}
          aria-hidden={!isExpanded}
        >
          {(items || []).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card relative flex min-h-[76px] min-w-0 select-none flex-col gap-1 rounded-lg p-[9px_12px] md:min-h-[96px]"
              ref={setCardRef(idx)}
              style={{
                backgroundColor: item.bgColor,
                color: item.textColor,
                boxShadow: '0 5px 14px rgba(3, 13, 34, 0.32), inset 0 0 0 1px rgba(105, 232, 170, 0.1)',
                border: '1px solid rgba(98, 244, 171, 0.28)',
              }}
            >
              <div className="nav-card-label text-[16px] font-semibold tracking-[-0.2px] md:text-[17px]">{item.label}</div>
              <div className="nav-card-links mt-0.5 flex flex-col gap-[1px]">
                {item.links?.map((lnk, i) => (
                  <Link
                    key={`${lnk.label}-${i}`}
                    className="nav-card-link inline-flex cursor-pointer items-center gap-[6px] text-[14px] no-underline transition-colors duration-200 hover:text-[#b9ffd6] md:text-[14px]"
                    to={lnk.href || '/dashboard'}
                    aria-label={lnk.ariaLabel}
                    onClick={() => {
                      setIsHamburgerOpen(false);
                      setIsExpanded(false);
                      tlRef.current?.reverse();
                    }}
                  >
                    {lnk.label}
                    {lnk.href && !lnk.href.startsWith('/') ? <span aria-hidden="true">↗</span> : null}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="pointer-events-none mt-1 h-[2px] w-full rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
    </div>
  );
};

export default CardNav;
