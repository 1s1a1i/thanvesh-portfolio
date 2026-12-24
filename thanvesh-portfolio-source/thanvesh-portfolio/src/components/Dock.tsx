import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Cpu, FolderKanban, GraduationCap, Home, Mail, User } from 'lucide-react';
import { navItems } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';

const icons: Record<string, typeof Home> = {
  home: Home,
  about: User,
  skills: Cpu,
  projects: FolderKanban,
  experience: Briefcase,
  education: GraduationCap,
  contact: Mail,
};

const sectionIds = navItems.map((item) => item.id);

/** Floating section dock for larger screens, echoing the station-style navigation of the reference. */
export function Dock() {
  const active = useActiveSection(sectionIds);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Section shortcuts"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-40 hidden md:flex justify-center"
    >
      <ul className="pointer-events-auto flex items-center gap-1.5 rounded-2xl glass glow-border px-2.5 py-2">
        {navItems.map((item) => {
          const Icon = icons[item.id] ?? BookOpen;
          const isActive = active === item.id;
          return (
            <li key={item.id} className="group relative">
              <button
                type="button"
                onClick={() => go(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'true' : undefined}
                className={`relative grid h-11 w-11 place-items-center rounded-xl transition-colors ${
                  isActive ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active"
                    className="absolute inset-0 rounded-xl bg-purple/30 shadow-[0_0_24px_-4px_rgba(155,92,255,0.9)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon className="relative h-5 w-5" aria-hidden="true" />
              </button>
              <span
                role="presentation"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-card px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 border border-violet/20"
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
