type Props = {
  label: string;
};

export function Pill({ label }: Props) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-panel px-3 py-1 text-xs font-semibold tracking-wide text-textMuted">
      {label}
    </span>
  );
}