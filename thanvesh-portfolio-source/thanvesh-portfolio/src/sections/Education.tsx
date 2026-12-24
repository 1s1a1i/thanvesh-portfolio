import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { certifications, education } from '../data/education';

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader eyebrow="Education" title="Academic Journey." />

        {/* Timeline */}
        <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
          {education.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.1} className="list-none">
              <article className={`glass glow-border group h-full rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5 ${i === 0 ? 'bg-card/90' : 'bg-card/60'}`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-purple/15 text-violet">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="display text-sm font-semibold text-violet">{item.period}</span>
                </div>
                <h3 className="display mt-6 text-xl font-bold leading-snug text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-lavender">{item.institution}</p>
                <p className="text-xs text-muted">{item.location}</p>
                <p className="mt-5 inline-flex rounded-full border border-violet/30 bg-purple/10 px-3 py-1 text-sm font-medium text-white">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </ol>

        {/* Certifications */}
        <div className="mt-24">
          <Reveal>
            <h3 className="display flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white">
              <Award className="h-6 w-6 text-violet" aria-hidden="true" />
              Certifications &amp; Achievements
            </h3>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal as="li" key={`${cert.title}-${cert.issuer ?? i}`} delay={i * 0.05} className="list-none">
                <div className="glass flex h-full flex-col gap-3 rounded-2xl p-5 transition-colors hover:border-violet/40">
                  {cert.image && (
                    <img
                      src={cert.image}
                      alt={`Certificate: ${cert.title}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  )}
                  <p className="font-semibold text-white">{cert.title}</p>
                  {cert.issuer && <p className="text-sm text-muted">{cert.issuer}</p>}
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-10 items-center gap-2 text-sm font-medium text-violet hover:text-white transition-colors"
                    >
                      View certificate <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
