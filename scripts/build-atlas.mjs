// Generates components/atlas-data.ts: the world map behind the travel section, as SVG path data.
//
// Usage:
//   1. Download Natural Earth 50m admin-0 countries (public domain):
//      https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson
//   2. node scripts/build-atlas.mjs ne_50m_admin_0_countries.geojson
//
// Every country is baked in, keyed by its ADM0_A3 code, so marking a new country as visited is
// only a change in config/content.ts. Re-run this script only to change the map's detail or data.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { LAT_RANGE, MAP_HEIGHT, MAP_WIDTH, project } from "../lib/world-projection.mjs";

let TOLERANCE = 0.8; // simplification tolerance in viewBox units (lowered detail for the mini map below)
const MIN_AREA = 1.5; // drop islands smaller than this many square viewBox units

const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/build-atlas.mjs <ne_50m_admin_0_countries.geojson>");
  process.exit(1);
}

// Douglas-Peucker simplification of a closed ring. The ring is split at the point farthest from its
// start, because the start and end coincide and would give every point a zero distance otherwise.
function simplifyRing(ring) {
  const pts = ring.slice(0, -1);
  if (pts.length < 4) return pts;
  let far = 0;
  let best = -1;
  pts.forEach(([x, y], i) => {
    const d = Math.hypot(x - pts[0][0], y - pts[0][1]);
    if (d > best) {
      best = d;
      far = i;
    }
  });
  const a = simplify(pts.slice(0, far + 1));
  const b = simplify([...pts.slice(far), pts[0]]);
  return [...a, ...b.slice(1, -1)];
}

function simplify(pts) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let max = 0;
    let idx = -1;
    const [ax, ay] = pts[a];
    const [bx, by] = pts[b];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / len;
      if (d > max) {
        max = d;
        idx = i;
      }
    }
    if (max > TOLERANCE && idx > 0) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

const area = (pts) => Math.abs(pts.reduce((s, [x, y], i) => s + x * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * y, 0)) / 2;
const clampLat = ([lon, lat]) => [lon, Math.max(LAT_RANGE.south, Math.min(LAT_RANGE.north, lat))];
const toPath = (pts) => "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";

const countries = {};
for (const f of JSON.parse(fs.readFileSync(src, "utf8")).features) {
  const code = f.properties.ADM0_A3;
  const g = f.geometry;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
  const parts = [];
  for (const poly of polys) {
    const outer = poly[0];
    if (Math.max(...outer.map((p) => p[1])) < LAT_RANGE.south) continue; // Antarctica and nearby
    for (const ring of poly) {
      const pts = simplifyRing(ring.map(clampLat).map(([lon, lat]) => project(lon, lat)));
      if (pts.length < 3 || area(pts) < MIN_AREA) continue;
      parts.push(toPath(pts));
    }
  }
  if (parts.length) countries[code] = { name: f.properties.NAME, d: parts.join("") };
}

// A low-detail land silhouette (one path, whole-unit coordinates) for small decorative maps, such as
// the WikiSurge preview. Same viewBox as the main map.
TOLERANCE = 5;
const mini = [];
for (const f of JSON.parse(fs.readFileSync(src, "utf8")).features) {
  const g = f.geometry;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
  for (const poly of polys) {
    if (Math.max(...poly[0].map((p) => p[1])) < LAT_RANGE.south) continue;
    const pts = simplifyRing(poly[0].map(clampLat).map(([lon, lat]) => project(lon, lat)));
    if (pts.length < 3 || area(pts) < 60) continue;
    mini.push("M" + pts.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join("L") + "Z");
  }
}

// High-detail country outlines for zooming in atlas mode. Served as a static file and fetched only
// when atlas mode opens, so the page itself stays light.
TOLERANCE = 0.1;
const detail = {};
for (const f of JSON.parse(fs.readFileSync(src, "utf8")).features) {
  const g = f.geometry;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
  const parts = [];
  for (const poly of polys) {
    if (Math.max(...poly[0].map((p) => p[1])) < LAT_RANGE.south) continue;
    for (const ring of poly) {
      const pts = simplifyRing(ring.map(clampLat).map(([lon, lat]) => project(lon, lat)));
      if (pts.length < 3 || area(pts) < 0.02) continue;
      parts.push("M" + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L") + "Z");
    }
  }
  if (parts.length) detail[f.properties.ADM0_A3] = parts.join("");
}

// Map outline (the projection's rounded edge) and a 30° graticule, sampled as polylines.
const line = (pts) => "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
const range = (a, b, step) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);
const lats = range(LAT_RANGE.south, LAT_RANGE.north, 2);
const outline =
  line(lats.map((lat) => project(180, lat))) +
  line([...lats].reverse().map((lat) => project(-180, lat))).replace(/^M/, "L") +
  "Z";
const graticule = [
  ...range(-150, 150, 30).map((lon) => line(lats.map((lat) => project(lon, lat)))),
  ...[-30, 0, 30, 60].map((lat) => line(range(-180, 180, 5).map((lon) => project(lon, lat)))),
].join("");

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "components", "atlas-data.ts");
fs.writeFileSync(
  out,
  `// Generated by scripts/build-atlas.mjs from Natural Earth 50m admin-0 countries (public domain).
// Do not edit by hand.

export const atlas = {
  width: ${MAP_WIDTH},
  height: ${MAP_HEIGHT},
  outline: "${outline}",
  graticule: "${graticule}",
  /** Low-detail land silhouette for small decorative maps. */
  mini: "${mini.join("")}",
  /** Country outlines keyed by Natural Earth ADM0_A3 code. */
  countries: ${JSON.stringify(countries)} as Record<string, { name: string; d: string }>,
};
`
);
const detailOut = path.join(root, "public", "atlas", "detail.json");
fs.mkdirSync(path.dirname(detailOut), { recursive: true });
fs.writeFileSync(detailOut, JSON.stringify(detail));
console.log(`wrote ${detailOut}: ${(fs.statSync(detailOut).size / 1024).toFixed(0)} KB`);
console.log(`wrote ${out}: ${Object.keys(countries).length} countries, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
