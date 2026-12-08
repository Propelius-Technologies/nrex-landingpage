/**
 * Decorative barcode drawn from a string, so the same text always prints the
 * same bars and new input prints new ones. Not a scannable symbology.
 */
export function Barcode({ value, className = "", bars = 46 }: { value: string; className?: string; bars?: number }) {
  let h = 2166136261;
  const next = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) % 1000;
  };
  for (const c of value) h = Math.imul(h ^ c.charCodeAt(0), 16777619);

  const rects: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < bars; i++) {
    const w = 1 + (next() % 3);
    const gap = 1 + (next() % 2);
    rects.push({ x, w });
    x += w + gap;
  }

  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className={className} aria-hidden>
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={0} width={r.w} height={40} fill="currentColor" />
      ))}
    </svg>
  );
}
