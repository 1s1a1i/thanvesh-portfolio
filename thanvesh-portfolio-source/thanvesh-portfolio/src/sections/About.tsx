import { motion } from 'framer-motion';
import { Award, Brain, Rocket, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { personal } from '../data/personal';

const focusAreas = [
  { icon: Brain, label: 'Artificial Intelligence & Machine Learning' },
  { icon: Rocket, label: 'Software engineering and innovative products' },
  { icon: Award, label: 'Hackathons and real-world problem solving' },
  { icon: Users, label: 'Technical leadership and team collaboration' },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader eyebrow="About" title="Beyond the Code." />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial portrait with animated glow */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <motion.div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-purple/25 blur-3xl"
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="glow-border relative overflow-hidden rounded-[2rem] bg-card">
                <img
                  src={personal.profileImage}
                  alt={personal.profileImageAlt}
                  width={1000}
                  height={1250}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" aria-hidden="true" />
              </div>
              <div className="glass absolute -right-3 -bottom-5 rounded-2xl px-5 py-4 sm:-right-6">
                <p className="display text-3xl font-bold text-white">{personal.cgpa}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">CGPA</p>
              </div>
            </div>
          </Reveal>

          {/* Narrative */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              {personal.aboutParagraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className={i === 0 ? 'text-xl sm:text-2xl leading-relaxed text-white' : 'text-muted text-lg leading-relaxed'}>
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <blockquote className="border-l-2 border-violet/60 pl-5 text-lg text-lavender italic leading-relaxed">
                {personal.careerGoal}
              </blockquote>
            </Reveal>

            <Reveal delay={0.15} className="grid gap-3 sm:grid-cols-2">
              {focusAreas.map(({ icon: Icon, label }) => (
                <div key={label} className="glass flex items-center gap-3 rounded-2xl p-4 transition-colors hover:border-violet/40">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple/15 text-violet">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-white/90">{label}</span>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="flex flex-wrap gap-2.5" aria-label="Highlights">
                {personal.aboutHighlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-full border border-violet/30 bg-purple/10 px-4 py-2 text-sm font-medium text-lavender"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
