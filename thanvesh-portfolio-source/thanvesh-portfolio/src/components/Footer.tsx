import { ArrowUp, Mail } from 'lucide-react';
import { BrandIcon } from './BrandIcon';
import { navItems } from '../data/navigation';
import { personal } from '../data/personal';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-violet/10 bg-bg-2/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 py-14 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="display text-2xl font-bold tracking-[0.18em]">{personal.brand}</span>
          <p className="text-muted">Designed with curiosity. Built with intelligence.</p>
          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-violet/20 bg-card/60 text-white hover:border-violet/60 hover:shadow-[0_0_18px_-4px_rgba(155,92,255,0.8)] transition-all"
            >
              <BrandIcon name="siGithub" className="h-5 w-5" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-violet/20 bg-card/60 text-sm font-bold text-white hover:border-violet/60 hover:shadow-[0_0_18px_-4px_rgba(155,92,255,0.8)] transition-all"
            >
              in
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="grid h-11 w-11 place-items-center rounded-full border border-violet/20 bg-card/60 text-white hover:border-violet/60 hover:shadow-[0_0_18px_-4px_rgba(155,92,255,0.8)] transition-all"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-3 text-muted">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-violet/30 bg-purple/10 px-5 text-sm font-medium text-white hover:bg-purple/20 transition-colors"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
          <p className="text-sm text-muted">© {year} {personal.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
