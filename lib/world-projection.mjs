// Natural Earth I projection (Šavrič, Jenny, Patterson & Hurni, 2011): a compromise world projection
// with gently rounded edges. Shared by scripts/build-atlas.mjs and the atlas component so baked
// coastlines and runtime pins always line up.

/** Latitude range shown on the map. Antarctica and the far Arctic are cropped off. */
export const LAT_RANGE = { south: -56, north: 84 };

/** Width of the map in viewBox units. */
export const MAP_WIDTH = 1000;

const R = Math.PI / 180;

function raw(lon, lat) {
  const l = lon * R;
  const p = lat * R;
  const p2 = p * p;
  const p4 = p2 * p2;
  const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
  const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
  return [x, y];
}

const [xMax] = raw(180, 0);
const [, yTop] = raw(0, LAT_RANGE.north);
const [, yBottom] = raw(0, LAT_RANGE.south);
const scale = MAP_WIDTH / (2 * xMax);

/** Height of the map in viewBox units. */
export const MAP_HEIGHT = Math.round((yTop - yBottom) * scale);

/**
 * Projects a longitude/latitude pair (degrees) to viewBox coordinates.
 * @param {number} lon
 * @param {number} lat
 * @returns {[number, number]}
 */
export function project(lon, lat) {
  const [x, y] = raw(lon, lat);
  return [(x + xMax) * scale, (yTop - y) * scale];
}
