import type { IconName } from "@/config/site.config";

/** Кольцо с чертой из лаунчера, нарисованное блоками */
export function LogoMark({ size = 32 }: { size?: number }) {
  const cells = [];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const d = Math.hypot(x - 7.5, y - 7.5);
      const slash = Math.abs(y - (12.6 - (x - 1) * 0.68)) < 0.75;
      if (slash) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="var(--logo-slash)" />);
      else if (d > 4.3 && d < 6.6)
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="var(--accent)" />);
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {cells}
    </svg>
  );
}

const icons: Record<IconName, string[]> = {
  server: ["########", "#.o....#", "########", "........", "########", "#.o....#", "########", "..####.."],
  version: ["...##...", ".##..##.", "##....##", ".##..##.", "#..##..#", ".##..##.", "#..##..#", "..####.."],
  build: ["...##...", ".######.", "###oo###", "##.##.##", "##.##.##", "###.####", ".######.", "...##..."],
  settings: ["...##...", ".#.##.#.", "..####..", "###..###", "###..###", "..####..", ".#.##.#.", "...##..."],
  update: ["..####..", ".#....#.", "#....###", "#.....#.", ".#.....#", "###....#", ".#....#.", "..####.."],
  mods: ["...##...", "...##...", ".######.", ".#######", "########", ".#######", ".######.", ".##..##."],
  friends: [".##..##.", ".##..##.", "........", "###..###", "########", "########", "###..###", "........"],
  workshop: ["..####..", ".##o###.", "##o###o#", "########", "###..###", "#o#..##.", ".######.", "..####.."],
};

export function PixelIcon({ name, size = 40 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
      {icons[name].flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c === "o" ? "var(--text)" : "var(--accent)"} />
          ),
        ),
      )}
    </svg>
  );
}

// Детерминированный "случай": сервер и браузер рисуют одинаковую картинку
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function ridge(peaks: [number, number][], fill: string, snow: boolean, seed: number) {
  const columns = [];
  for (let x = 0; x < 320; x += 4) {
    const top = Math.min(...peaks.map(([px, py]) => py + Math.abs(x - px) * 0.55));
    const y = Math.round((Math.min(top, 158) + rnd(x + seed) * 4) / 4) * 4;
    columns.push(<rect key={x} x={x} y={y} width="4" height={180 - y} fill={fill} />);
    if (snow && y < 114) columns.push(<rect key={`s${x}`} x={x} y={y} width="4" height={114 - y} fill="var(--snow)" />);
  }
  return columns;
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2" y="-8" width="4" height="8" fill="var(--trunk)" />
      <rect x="-10" y="-16" width="20" height="8" fill="var(--leaf)" />
      <rect x="-6" y="-24" width="12" height="8" fill="var(--leaf)" />
      <rect x="-2" y="-30" width="4" height="6" fill="var(--leaf)" />
      <rect x="-10" y="-16" width="4" height="4" fill="var(--leaf-light)" />
    </g>
  );
}

function Cloud({ x, y, slow }: { x: number; y: number; slow?: boolean }) {
  return (
    <g className={slow ? "cloud cloud-slow" : "cloud"}>
      <rect x={x} y={y} width="36" height="6" fill="var(--cloud)" />
      <rect x={x + 8} y={y - 4} width="18" height="4" fill="var(--cloud)" />
      <rect x={x + 6} y={y + 6} width="22" height="3" fill="var(--cloud)" />
    </g>
  );
}

export function Landscape({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="0" y={i === 0 ? 0 : 56 + i * 18} width="320" height={i === 0 ? 180 : 124 - i * 18} fill={`var(--sky-${i})`} />
      ))}
      <g className="stars">
        {Array.from({ length: 55 }, (_, i) => (
          <rect
            key={i}
            className={i % 4 === 0 ? "twinkle" : undefined}
            x={Math.floor(rnd(i) * 318)}
            y={Math.floor(rnd(i + 99) * 92)}
            width={i % 9 === 0 ? 1.2 : 0.6}
            height={i % 9 === 0 ? 1.2 : 0.6}
            fill="var(--star)"
          />
        ))}
      </g>
      {/* квадратное светило, как в Minecraft */}
      <rect x="194" y="8" width="22" height="22" fill="var(--sun)" opacity="0.3" />
      <rect x="197" y="11" width="16" height="16" fill="var(--sun)" />
      <Cloud x={24} y={34} />
      <Cloud x={150} y={60} slow />
      <Cloud x={262} y={26} slow />
      {ridge([[40, 122], [132, 122], [196, 100], [300, 108]], "var(--mount-far)", true, 7)}
      {ridge([[0, 130], [92, 142], [168, 138], [262, 126], [320, 136]], "var(--mount-near)", false, 31)}
      <rect x="0" y="160" width="320" height="4" fill="var(--grass)" />
      <rect x="0" y="164" width="320" height="16" fill="var(--soil)" />
      {Array.from({ length: 60 }, (_, i) => (
        <rect key={i} x={Math.floor(rnd(i + 5) * 79) * 4} y={164 + Math.floor(rnd(i + 8) * 4) * 4} width="4" height="4" fill="var(--soil-dark)" />
      ))}
      <Tree x={14} y={160} />
      <Tree x={36} y={160} s={0.7} />
      <Tree x={128} y={160} s={0.6} />
      <Tree x={276} y={160} s={0.8} />
      <Tree x={304} y={160} s={1.1} />
    </svg>
  );
}
