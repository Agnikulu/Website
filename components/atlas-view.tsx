"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type AtlasPin = {
  code: string;
  country: string;
  region: string;
  x: number;
  y: number;
};

type View = { x: number; y: number; w: number };

const MAX_ZOOM = 20;
const DETAIL_URL = "/atlas/detail.json"; // high-detail outlines, written by scripts/build-atlas.mjs

// The travel map. Inline it is a static card; "atlas mode" opens it in a full-screen overlay where it
// can be zoomed (wheel, pinch, buttons, keyboard) and panned (drag). Zooming changes the SVG viewBox
// rather than scaling pixels, so coastlines stay sharp and strokes keep their weight.
export function AtlasView({
  width,
  height,
  pins,
  visited,
  children,
  footer,
}: {
  width: number;
  height: number;
  pins: AtlasPin[];
  visited: string[];
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <figure
        className="atlas rv"
        aria-label={`World map of places visited: ${pins.map((p) => p.country).join(", ")}`}
      >
        <span className="tape" />
        {open ? (
          <div
            className="atlas-map"
            style={{ aspectRatio: `${width} / ${height}` }}
          />
        ) : (
          <MapCanvas
            width={width}
            height={height}
            pins={pins}
            visited={visited}
            interactive={false}
            onOpen={() => setOpen(true)}
          >
            {children}
          </MapCanvas>
        )}
        <figcaption className="atlas-foot">
          {footer}
          <button
            type="button"
            className="atlas-open"
            onClick={() => setOpen(true)}
          >
            atlas mode <span aria-hidden="true">⤢</span>
          </button>
        </figcaption>
      </figure>
      {open &&
        createPortal(
          <AtlasOverlay onClose={() => setOpen(false)}>
            <MapCanvas
              width={width}
              height={height}
              pins={pins}
              visited={visited}
              interactive
            >
              {children}
            </MapCanvas>
          </AtlasOverlay>,
          document.body
        )}
    </>
  );
}

function AtlasOverlay({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [onClose]);

  return (
    <div
      className="atlas-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Atlas"
      onClick={onClose}
    >
      <div className="atlas-sheet" onClick={(e) => e.stopPropagation()}>
        {children}
        <button
          type="button"
          className="atlas-close"
          aria-label="Close atlas"
          onClick={onClose}
        >
          ×
        </button>
      </div>
    </div>
  );
}

// fetched once per page, the first time atlas mode opens
let detailCache: Promise<Record<string, string>> | null = null;
const loadDetail = () =>
  (detailCache ??= fetch(DETAIL_URL).then((r) => r.json()));

function MapCanvas({
  width,
  height,
  pins,
  visited,
  interactive,
  onOpen,
  children,
}: {
  width: number;
  height: number;
  pins: AtlasPin[];
  visited: string[];
  interactive: boolean;
  onOpen?: () => void;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  // inline the box has the map's aspect ratio; in atlas mode it fills the sheet, whatever its shape
  const [size, setSize] = useState({ w: 0, h: 0 });
  const ratio = interactive && size.w ? size.h / size.w : height / width;
  const maxW = Math.max(width, height / ratio); // widest view: the whole map fits
  const fit = useCallback(
    (): View => ({
      w: maxW,
      x: (width - maxW) / 2,
      y: (height - maxW * ratio) / 2,
    }),
    [maxW, width, height, ratio]
  );

  // null until the user moves the map: the view is then "fit the whole map", whatever the box shape
  const [rawView, setView] = useState<View | null>(null);
  const anim = useRef(0);

  const clamp = useCallback(
    (v: View): View => {
      const w = Math.min(maxW, Math.max(width / MAX_ZOOM, v.w));
      const h = w * ratio;
      const x =
        w >= width ? (width - w) / 2 : Math.min(width - w, Math.max(0, v.x));
      const y =
        h >= height ? (height - h) / 2 : Math.min(height - h, Math.max(0, v.y));
      return { w, x, y };
    },
    [width, height, ratio, maxW]
  );

  // the view actually shown: always valid for the current box shape
  const view = clamp(rawView ?? fit());
  const viewRef = useRef(view); // latest view, read by flyTo to start its animation
  useEffect(() => {
    viewRef.current = view;
  });

  // zoom by `factor` keeping the point (fx, fy), as fractions of the box, fixed on screen
  const zoomAt = useCallback(
    (factor: number, fx = 0.5, fy = 0.5) => {
      cancelAnimationFrame(anim.current);
      setView((prev) => {
        const v = clamp(prev ?? fit());
        const w = Math.min(maxW, Math.max(width / MAX_ZOOM, v.w / factor));
        return clamp({
          w,
          x: v.x + (v.w - w) * fx,
          y: v.y + (v.w - w) * ratio * fy,
        });
      });
    },
    [clamp, fit, width, ratio, maxW]
  );

  const flyTo = useCallback(
    (target: View) => {
      cancelAnimationFrame(anim.current);
      const from = viewRef.current;
      const to = clamp(target);
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / 700);
        const e = 1 - Math.pow(1 - k, 3);
        setView({
          x: from.x + (to.x - from.x) * e,
          y: from.y + (to.y - from.y) * e,
          w: from.w + (to.w - from.w) * e,
        });
        if (k < 1) anim.current = requestAnimationFrame(step);
      };
      anim.current = requestAnimationFrame(step);
    },
    [clamp]
  );

  // fly in on a country's pin
  const fitPin = (p: AtlasPin) => {
    const w = width / 10;
    flyTo({ w, x: p.x - w / 2, y: p.y - (w * ratio) / 2 });
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setSize({ w: e.contentRect.width, h: e.contentRect.height })
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [detail, setDetail] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    if (!interactive) return;
    let live = true;
    loadDetail()
      .then((d) => live && setDetail(d))
      .catch(() => {}); // the base map still works without the detail layer
    return () => {
      live = false;
    };
  }, [interactive]);

  // wheel, drag and pinch, only in atlas mode
  useEffect(() => {
    const el = box.current;
    if (!el || !interactive) return;
    const rel = (x: number, y: number) => {
      const r = el.getBoundingClientRect();
      return [(x - r.left) / r.width, (y - r.top) / r.height] as const;
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const [fx, fy] = rel(e.clientX, e.clientY);
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022)), fx, fy);
    };
    const pts = new Map<number, { x: number; y: number }>();
    let pinch = 0;
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      el.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      el.classList.add("grabbing");
      cancelAnimationFrame(anim.current);
    };
    const move = (e: PointerEvent) => {
      const prev = pts.get(e.pointerId);
      if (!prev) return;
      const cur = { x: e.clientX, y: e.clientY };
      pts.set(e.pointerId, cur);
      const r = el.getBoundingClientRect();
      if (pts.size === 1) {
        setView((p) => {
          const v = clamp(p ?? fit());
          return clamp({
            ...v,
            x: v.x - ((cur.x - prev.x) / r.width) * v.w,
            y: v.y - ((cur.y - prev.y) / r.width) * v.w,
          });
        });
      } else if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) {
          const [fx, fy] = rel((a.x + b.x) / 2, (a.y + b.y) / 2);
          zoomAt(d / pinch, fx, fy);
        }
        pinch = d;
      }
    };
    const up = (e: PointerEvent) => {
      pts.delete(e.pointerId);
      pinch = 0;
      if (!pts.size) el.classList.remove("grabbing");
    };
    const dbl = (e: MouseEvent) => {
      const [fx, fy] = rel(e.clientX, e.clientY);
      zoomAt(2, fx, fy);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "+" || e.key === "=") zoomAt(1.5);
      if (e.key === "-" || e.key === "_") zoomAt(1 / 1.5);
      if (e.key === "0") setView(null);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("dblclick", dbl);
    window.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("dblclick", dbl);
      window.removeEventListener("keydown", key);
      cancelAnimationFrame(anim.current);
    };
  }, [interactive, zoomAt, flyTo, clamp, fit]);

  const v = interactive && size.w ? view : { x: 0, y: 0, w: width };
  const vh = v.w * ratio;
  const zoom = maxW / v.w;
  const at = (x: number, y: number) => ({
    left: `${((x - v.x) / v.w) * 100}%`,
    top: `${((y - v.y) / vh) * 100}%`,
  });
  return (
    <div
      ref={box}
      className={`atlas-map${interactive ? " live" : ""}`}
      style={interactive ? undefined : { aspectRatio: `${width} / ${height}` }}
      onClick={interactive ? undefined : onOpen}
    >
      <svg
        viewBox={`${v.x} ${v.y} ${v.w} ${vh}`}
        className={`layer${zoom >= 1.8 ? " zoomed" : ""}${detail && zoom >= 1.8 ? " detailed" : ""}`}
        aria-hidden="true"
      >
        {children}
        {detail && zoom >= 1.8 && (
          <g clipPath="url(#atlas-globe)">
            {Object.entries(detail).map(([code, d]) => (
              <path
                key={code}
                d={d}
                className={visited.includes(code) ? "land visited" : "land"}
              />
            ))}
          </g>
        )}
      </svg>

      <Compass />

      {pins.map((p) => (
        <button
          key={p.code}
          type="button"
          className="pin"
          style={at(p.x, p.y)}
          aria-label={`${p.region}${interactive ? ", zoom in" : ""}`}
          onClick={(e) => {
            if (!interactive) return;
            e.stopPropagation();
            fitPin(p);
          }}
        >
          <i aria-hidden="true" />
          <span className="pin-tag" aria-hidden="true">
            <b>{p.region.split(" · ")[0]}</b>
            <small>{p.region.split(" · ").slice(1).join(" · ")}</small>
          </span>
        </button>
      ))}

      {interactive && (
        <div className="atlas-tools" onPointerDown={(e) => e.stopPropagation()}>
          <div className="atlas-zoom">
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => zoomAt(1.6)}
            >
              +
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => zoomAt(1 / 1.6)}
            >
              −
            </button>
            <button
              type="button"
              aria-label="Reset view"
              onClick={() => flyTo(fit())}
            >
              ⟲
            </button>
          </div>
          <div className="atlas-jump">
            {pins.map((p) => (
              <button key={p.code} type="button" onClick={() => fitPin(p)}>
                {p.region.split(" · ")[0]}
              </button>
            ))}
          </div>
          <span className="atlas-hint">
            scroll or pinch to zoom · drag to pan · esc to close
          </span>
        </div>
      )}
    </div>
  );
}

function Compass() {
  return (
    <svg className="compass" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" className="c-ring" />
      <circle cx="50" cy="50" r="38" className="c-ring thin" />
      {Array.from({ length: 16 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="8"
          x2="50"
          y2={i % 4 ? "12" : "15"}
          transform={`rotate(${i * 22.5} 50 50)`}
          className="c-tick"
        />
      ))}
      <path d="M50 14 L56 50 L50 86 L44 50 Z" className="c-ns" />
      <path d="M14 50 L50 45 L86 50 L50 55 Z" className="c-ew" />
      <path d="M50 14 L56 50 L44 50 Z" className="c-north" />
      <circle cx="50" cy="50" r="3" className="c-hub" />
      <text x="50" y="6" textAnchor="middle" className="c-n">
        N
      </text>
    </svg>
  );
}
