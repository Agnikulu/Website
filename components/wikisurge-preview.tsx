import { atlas } from "@/components/atlas-data";
import { project } from "@/lib/world-projection.mjs";

// An illustrated take on the wikisurge.net dashboard: header, live stat tiles and the
// "global activity" map with trending pages (green) and edit wars (red). Figures are illustrative.
const stats = [
  { k: "Edits/sec", v: "2.5" },
  { k: "Edits today", v: "57K" },
  { k: "Hot pages", v: "117" },
  { k: "Trending", v: "444" },
];

// [lon, lat, size, kind]
const activity: [number, number, number, "trend" | "war"][] = [
  [-95, 39, 1, "trend"],
  [-87, 41.5, 0.8, "trend"],
  [-74, 40.7, 0.9, "war"],
  [-75, 4.5, 1.1, "trend"],
  [-47, -15.5, 0.6, "trend"],
  [10, 51, 1.3, "trend"],
  [2.3, 48.8, 0.7, "trend"],
  [18, 59, 0.7, "trend"],
  [12.5, 41.9, 0.8, "trend"],
  [35, 32, 1.1, "trend"],
  [44, 33.3, 0.6, "trend"],
  [77, 20, 0.7, "trend"],
  [101, 13.7, 0.7, "trend"],
  [139.7, 35.7, 0.8, "trend"],
  [151.2, -33.9, 0.9, "war"],
];

export function WikiSurgePreview() {
  return (
    <div className="ws" aria-hidden="true">
      <div className="ws-top">
        <span className="ws-brand">
          <svg viewBox="0 0 24 24">
            <path d="M2 12h4l3-7 4 14 3-7h6" />
          </svg>
          <span>
            <b>WikiSurge</b>
            <small>real-time intelligence</small>
          </span>
        </span>
        <span className="ws-live">
          <i /> live
        </span>
      </div>
      <div className="ws-stats">
        {stats.map((s) => (
          <span key={s.k}>
            <small>{s.k}</small>
            <b>{s.v}</b>
          </span>
        ))}
      </div>
      <div className="ws-map">
        <span className="ws-map-h">
          <i /> global activity <s>4 wars</s>
        </span>
        <svg viewBox={`0 40 ${atlas.width} ${atlas.height - 60}`}>
          <path d={atlas.mini} className="ws-land" />
          {activity.map(([lon, lat, size, kind]) => {
            const [x, y] = project(lon, lat);
            return (
              <g
                key={`${lon},${lat}`}
                className={`ws-dot ${kind}`}
                transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size * 1.7})`}
              >
                <circle r="16" className="halo" />
                <circle r="9" className="ring" />
                <circle r="4.5" className="core" />
              </g>
            );
          })}
        </svg>
      </div>
      <em className="ws-cta">Visit the live site ↗</em>
    </div>
  );
}
