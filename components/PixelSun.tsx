/**
 * The pixel sunrise. It reuses the square "data pixels" from the Nesara logo
 * to draw a rising sun — "Nesara" (ನೇಸರ) means the sun in Kannada.
 * Decorative only.
 */
const COLS = 25;
const ROWS = 13;
const CELL = 22;
const GAP = 5;
const STEP = CELL + GAP;
const CX = 12;
const CY = 12.5;

function hash(x: number, y: number) {
  return Math.abs(((x * 73856093) ^ (y * 19349663)) % 100);
}

type Px = { x: number; y: number; fill: string; o: number };

function buildPixels(): Px[] {
  const out: Px[] = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const d = Math.hypot(x - CX, y - CY);
      const h = hash(x, y);
      if (d <= 3.4) out.push({ x, y, fill: "#f6962a", o: 1 });
      else if (d <= 6.2) out.push({ x, y, fill: "#ea7e06", o: 1 });
      else if (d <= 8.4) out.push({ x, y, fill: "#ea7e06", o: h > 55 ? 0.35 : 0.6 });
      else if (d <= 11.5 && h < 24) out.push({ x, y, fill: h % 2 ? "#5aaede" : "#2a72ae", o: 0.85 });
      else if (y < 5 && h < 6) out.push({ x, y, fill: "#1e4482", o: 0.9 });
    }
  }
  return out;
}

const PIXELS = buildPixels();

export function PixelSun({ className }: { className?: string }) {
  const w = COLS * STEP - GAP;
  const h = ROWS * STEP - GAP;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h + 14}`}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      {PIXELS.map((p) => (
        <rect
          key={`${p.x}-${p.y}`}
          className="pixel"
          x={p.x * STEP}
          y={p.y * STEP}
          width={CELL}
          height={CELL}
          rx={3}
          fill={p.fill}
          style={{ "--o": p.o, "--row": ROWS - 1 - p.y } as React.CSSProperties}
        />
      ))}
      <rect x={0} y={h + 4} width={w} height={6} rx={3} fill="#1e4482" />
    </svg>
  );
}