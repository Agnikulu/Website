import { atlas } from "@/components/atlas-data";
import { type AtlasPin, AtlasView } from "@/components/atlas-view";
import { type Visit } from "@/config/content";
import { project } from "@/lib/world-projection.mjs";

// The travel map. The world drawing is rendered here on the server and handed to the client view as
// children, so the ~90 KB of path data ships as SVG markup, not JavaScript. Pins are projected
// here too; the client view only positions and zooms them.
export function Atlas({ visits }: { visits: Visit[] }) {
  const visited = new Set(visits.map((v) => v.code));
  const pins: AtlasPin[] = visits.map((v) => {
    const [x, y] = project(v.pin.lon, v.pin.lat);
    return {
      code: v.code,
      country: v.country,
      region: v.region,
      x,
      y,
    };
  });

  return (
    <AtlasView
      width={atlas.width}
      height={atlas.height}
      pins={pins}
      visited={[...visited]}
      footer={
        <span>
          <i aria-hidden="true" />
          Places I&apos;ve been · {visits.length}{" "}
          {visits.length === 1 ? "stop" : "stops"}
        </span>
      }
    >
      <defs>
        <pattern
          id="atlas-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <line x1="0" y1="0" x2="0" y2="7" className="hatch" />
        </pattern>
        <clipPath id="atlas-globe">
          <path d={atlas.outline} />
        </clipPath>
      </defs>
      <path d={atlas.outline} className="sea" />
      <path d={atlas.outline} fill="url(#atlas-hatch)" className="sea-hatch" />
      <g clipPath="url(#atlas-globe)" className="base-land">
        <path d={atlas.graticule} className="grid" />
        {Object.entries(atlas.countries).map(([code, c]) => (
          <path
            key={code}
            d={c.d}
            className={visited.has(code) ? "land visited" : "land"}
          />
        ))}
      </g>
      <path d={atlas.outline} className="rim" />
    </AtlasView>
  );
}
