import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems } from '../data/navigation';
import { personal } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (id: string) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    // On mobile, wait for the menu to collapse so the header height settles before scrolling.
    window.setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      wasOpen ? 260 : 0,
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-bg/65 backdrop-blur-xl border-b border-violet/10 shadow-[0_8px_32px_-16px_rgba(155,92,255,0.5)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          className="display group flex items-center gap-2 text-lg font-bold tracking-[0.18em] text-white"
          aria-label={`${personal.brand} home`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-violet/40 bg-purple/15 text-violet transition-shadow group-hover:shadow-[0_0_22px_-2px_rgba(155,92,255,0.9)]">
            T
          </span>
          {personal.brand}
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-white/5 bg-card/40 px-2 py-1.5 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.id);
                  }}
                  className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-purple/25 shadow-[inset_0_0_0_1px_rgba(182,138,255,0.45)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-violet/25 bg-card/60 text-white"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-4 mb-4 rounded-2xl glass glow-border p-3"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.id);
                      }}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                        isActive ? 'bg-purple/20 text-white' : 'text-muted hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
