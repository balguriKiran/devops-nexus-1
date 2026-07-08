export function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-faint">
            {eyebrow}
          </p>
        )}
        <h2 className="text-lg font-semibold text-text">{title}</h2>
      </div>
      {action}
    </div>
  );
}
