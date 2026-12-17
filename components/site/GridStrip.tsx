/** The 12-column hairline grid strip with coloured blocks used between sections. */
export function GridStrip({ blocks = [] as { col: number; span?: number; color: string; h?: number }[], h = 142 }) {
  return (
    <div className="relative hline" style={{ height: h }} aria-hidden>
      <div className="absolute inset-0 grid grid-cols-12">
        {Array.from({ length: 12 }).map((_, i) => <div key={i} className="border-r border-line last:border-r-0" />)}
      </div>
      {blocks.map((b, i) => (
        <div key={i} className="absolute bottom-0" style={{ left: `${(b.col / 12) * 100}%`, width: `${((b.span ?? 1) / 12) * 100}%`, height: b.h ?? 36, background: b.color }} />
      ))}
    </div>
  );
}
