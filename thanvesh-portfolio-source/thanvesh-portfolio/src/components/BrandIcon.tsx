import { siC, siCss, siGit, siGithub, siHtml5, siJavascript, siOpenjdk, siPython, siSqlite } from 'simple-icons';

// Only the icons this site uses are imported, so the bundle does not include the whole library.
const icons: Record<string, { title: string; path: string } | undefined> = {
  siC,
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siOpenjdk,
  siPython,
  siSqlite,
};

/**
 * Renders a brand icon by simple-icons export name (for example "siPython").
 * Returns null for unknown names so callers can fall back to a text badge.
 */
export function BrandIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={icon.path} />
    </svg>
  );
}
