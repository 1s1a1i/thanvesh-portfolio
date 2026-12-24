import { Reveal } from './Reveal';

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'left' }: Props) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'items-start';
  return (
    <Reveal className={`flex flex-col gap-4 max-w-3xl ${alignClass}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl">{subtitle}</p>
      )}
    </Reveal>
  );
}
