type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
      <h2 className="text-3xl font-bold leading-tight text-text md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-3xl text-sm text-textMuted md:text-base">{subtitle}</p>}
    </div>
  );
}