import { motion } from 'framer-motion';
import { Flag } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { experience } from '../data/education';
import { achievements } from '../data/personal';

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Leadership & Journey."
          subtitle="Technical leadership in hackathons and the milestones that shaped my work."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          {/* Timeline of leadership */}
          <div className="relative">
            <motion.span
              aria-hidden="true"
              className="absolute left-[15px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-violet via-purple/60 to-transparent"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
            <ol className="flex flex-col gap-10">
              {experience.map((item, i) => (
                <Reveal as="li" key={item.role + i} delay={i * 0.1} className="relative pl-12 list-none">
                  <span className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-violet/50 bg-bg shadow-[0_0_20px_-4px_rgba(155,92,255,0.9)]">
                    <span className="h-2.5 w-2.5 rounded-full bg-violet" aria-hidden="true" />
                  </span>
                  <article className="glass glow-border rounded-3xl bg-card/70 p-6 sm:p-8">
                    <p className="eyebrow mb-2">{item.context}</p>
                    <h3 className="display text-2xl sm:text-3xl font-bold text-white">{item.role}</h3>
                    <p className="mt-1 text-lavender">{item.organization}</p>
                    <ul className="mt-5 grid gap-2.5 text-sm text-muted">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="mt-2 h-1 w-3 shrink-0 bg-violet/70" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Achievements */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <h3 className="display text-xl font-semibold text-white flex items-center gap-2">
                <Flag className="h-5 w-5 text-violet" aria-hidden="true" />
                Hackathon achievements
              </h3>
            </Reveal>
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="glass rounded-2xl p-5 transition-colors hover:border-violet/40">
                  <p className="font-semibold text-white">{a.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
