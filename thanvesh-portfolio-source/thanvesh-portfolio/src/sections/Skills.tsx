import { Boxes, Code2, Database, Globe, Wrench, Brain, Users } from 'lucide-react';
import { BrandIcon } from '../components/BrandIcon';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { skillGroups } from '../data/skills';

const groupIcons: Record<string, typeof Code2> = {
  'Programming Languages': Code2,
  'Artificial Intelligence': Brain,
  'Data Analytics': Database,
  'Web Development': Globe,
  Tools: Wrench,
  'Core Competencies': Users,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Skills"
          title="My Tech Stack."
          subtitle="The languages, models and tools I use to build intelligent software."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const GroupIcon = groupIcons[group.title] ?? Boxes;
            return (
              <Reveal key={group.title} delay={i * 0.06} className="h-full">
                <article className="glass glow-border group flex h-full flex-col gap-5 rounded-3xl bg-card/70 p-6 transition-all duration-300 hover:-translate-y-1">
                  <header className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-purple/15 text-violet transition-colors group-hover:bg-purple/30">
                      <GroupIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="display text-lg font-semibold text-white">{group.title}</h3>
                  </header>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/60 px-3 py-1.5 text-sm text-white/90 transition-colors hover:border-violet/50 hover:text-white"
                      >
                        {item.icon ? (
                          <BrandIcon name={item.icon} className="h-3.5 w-3.5 text-violet" />
                        ) : item.short ? (
                          <span className="grid h-5 min-w-5 place-items-center rounded bg-purple/25 px-1 text-[10px] font-bold text-lavender" aria-hidden="true">
                            {item.short}
                          </span>
                        ) : null}
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
