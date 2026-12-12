import type { Icon } from "@/config/content";

export function Star({ className }: { className?: string }) {
  const outer = "M50 4 L62 36 L96 37 L69 58 L79 92 L50 72 L21 92 L31 58 L4 37 L38 36 Z";
  const inner = "M50 16 L59 40 L84 41 L64 56 L72 81 L50 66 L28 81 L36 56 L16 41 L41 40 Z";
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <pattern id="star-ging" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <rect width="8" height="8" fill="#D99A2B" />
          <rect width="1.5" height="8" fill="#fff" opacity=".35" />
        </pattern>
      </defs>
      <path d={outer} fill="#FBEFD6" stroke="#D99A2B" strokeWidth="2" />
      <path d={inner} fill="url(#star-ging)" stroke="#fff" strokeWidth="2" strokeDasharray="3 2" />
    </svg>
  );
}

// [x, width, height] blocks plus a few spires, tiled twice so the pan loops.
const towers: [number, number, number][] = [
  [0, 46, 28], [52, 26, 62], [84, 40, 44], [130, 22, 90], [158, 54, 36], [218, 30, 74], [254, 44, 52],
  [304, 24, 98], [334, 60, 30], [400, 34, 66], [440, 26, 84], [472, 52, 40], [530, 30, 104], [566, 44, 58],
  [616, 58, 34], [680, 28, 78], [714, 40, 50], [760, 22, 92], [788, 56, 38], [850, 32, 70], [888, 46, 46],
  [940, 26, 86], [972, 58, 32], [1036, 36, 64], [1078, 28, 96], [1112, 50, 42], [1168, 32, 60],
];

function Skyline() {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
      {towers.map(([x, w, h]) => (
        <rect key={x} x={x} y={120 - h} width={w} height={h} />
      ))}
      <path d="M141 30 L141 14 L143 14 L143 30 Z M541 16 L541 2 L543 2 L543 16 Z M1091 24 L1091 8 L1093 8 L1093 24 Z" />
    </svg>
  );
}

const pal: Record<string, string> = { H: "#1E1A18", S: "#E7B48F", E: "#1E1A18", C: "#FBF6EE", N: "#1D3A66", K: "#1E1A18" };
const body = [
  "...HHHHH....",
  "..HHHHHHH...",
  "..HSSSSSH...",
  "..SSESSES...",
  "..SSSSSSS...",
  "...SSSSS....",
  "..CCCCCCC...",
  ".SCCCCCCCS..",
  ".S.CCCCC.S..",
  "...CCCCC....",
];
const legsA = ["...NNNNN....", "...NN.NN....", "..NN...NN...", ".KK.....KK.."];
const legsB = ["...NNNNN....", "....NNN.....", "....NN.N....", "...KK..KK..."];

function Sprite({ rows, className }: { rows: string[]; className: string }) {
  return (
    <g className={className}>
      {rows.flatMap((row, y) =>
        row.split("").map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={pal[c]} />))
      )}
    </g>
  );
}

export function CityRun({ say }: { say: string }) {
  return (
    <div className="cityrun" aria-hidden="true">
      <div className="skyrow">
        <Skyline />
        <Skyline />
      </div>
      <div className="cr-ground" />
      <div className="cr-runner">
        <svg viewBox="0 0 12 14" shapeRendering="crispEdges">
          <Sprite rows={[...body, ...legsA]} className="pf1" />
          <Sprite rows={[...body, ...legsB]} className="pf2" />
        </svg>
      </div>
      <div className="cr-bub">{say}</div>
    </div>
  );
}

const icons: Record<Icon, React.ReactNode> = {
  agent: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 4v4M9 13h.01M15 13h.01M2 13v2M22 13v2" />
    </>
  ),
  nodes: (
    <>
      <circle cx="5" cy="6" r="2.4" />
      <circle cx="19" cy="6" r="2.4" />
      <circle cx="12" cy="18" r="2.4" />
      <path d="M7 7.5l3.5 8.5M17 7.5l-3.5 8.5M7.4 6h9.2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2M8.5 11h5" />
    </>
  ),
  pipe: (
    <>
      <path d="M3 6h7a3 3 0 013 3v6a3 3 0 003 3h5" />
      <path d="M18 15l3 3-3 3M3 3v6" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  pulse: <path d="M2 12h4l3-7 4 14 3-7h6" />,
};

export function InterestIcon({ name }: { name: Icon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}
