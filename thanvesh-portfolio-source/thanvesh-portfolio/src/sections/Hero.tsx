import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BrandIcon } from '../components/BrandIcon';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { personal } from '../data/personal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useWebGL } from '../hooks/useWebGL';

// The 3D scene (Three.js) is split into its own chunk and loaded only when the hero renders.
const HeroScene = lazy(() => import('../components/three/HeroScene'));

function FallbackOrb() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="absolute inset-[14%] rounded-full bg-gradient-to-br from-violet/40 via-purple/30 to-transparent blur-2xl" />
      <div className="absolute inset-[24%] rounded-full border border-violet/40 shadow-[0_0_80px_-10px_rgba(155,92,255,0.8)]" />
      <div className="absolute inset-[34%] rounded-full bg-purple/40 blur-md" />
    </div>
  );
}

function RotatingTitle({ titles }: { titles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % titles.length), 2600);
    return () => window.clearInterval(id);
  }, [titles.length, reduced]);

  return (
    <span className="relative inline-flex h-8 sm:h-9 items-center overflow-hidden text-lg sm:text-2xl text-violet font-medium">
      <AnimatePresence mode="wait">
        <motion.span
          key={titles[index]}
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
          transition={{ duration: 0.45 }}
          className="whitespace-nowrap"
        >
          {titles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGL();
  const showScene = webgl === true;

  return (
    <section
      id="home"
      className="atmosphere relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Purple lighting and grid texture */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(213,184,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(213,184,255,0.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        {/* Copy */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="eyebrow"
          >
            {personal.professionalTitle}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="display text-[2.6rem] leading-[0.98] sm:text-7xl lg:text-[5.5rem] font-bold text-white"
          >
            Y. SAI
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-lavender via-violet to-purple drop-shadow-[0_0_30px_rgba(155,92,255,0.45)]">
              THANVESH
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center lg:justify-start"
          >
            <RotatingTitle titles={personal.animatedTitles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-xl sm:text-2xl font-semibold text-white"
          >
            {personal.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mx-auto lg:mx-0 max-w-xl text-muted text-base sm:text-lg leading-relaxed"
          >
            {personal.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-purple px-6 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(155,92,255,0.9)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Explore My Work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            {personal.resumeFile && (
              <a
                href={personal.resumeFile}
                download
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet/40 bg-card/50 px-6 text-sm font-semibold text-white backdrop-blur hover:border-violet hover:bg-purple/15 transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/10 px-6 text-sm font-semibold text-white hover:border-violet/50 hover:bg-white/5 transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex items-center justify-center lg:justify-start gap-3 pt-2"
            aria-label="Social links"
          >
            <li>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
              >
                <BrandIcon name="siGithub" className="h-4 w-4" /> GitHub
              </a>
            </li>
            <li>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-xs" aria-hidden="true">in</span> LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </a>
            </li>
          </motion.ul>
        </div>

        {/* 3D centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[420px] sm:max-w-[520px]"
        >
          <div className="pointer-events-none absolute inset-0 rounded-full bg-purple/20 blur-[90px]" aria-hidden="true" />
          <ErrorBoundary fallback={<FallbackOrb />}>
            {showScene ? (
              <Suspense fallback={<FallbackOrb />}>
                <HeroScene reducedMotion={reduced} />
              </Suspense>
            ) : (
              <FallbackOrb />
            )}
          </ErrorBoundary>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted hover:text-white sm:flex"
      >
        Scroll
        <span className="relative h-10 w-5 rounded-full border border-violet/40">
          <motion.span
            className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-violet"
            animate={reduced ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  );
}
