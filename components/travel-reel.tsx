"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { TravelPhoto } from "@/config/content";

// A film strip of photos that rolls on its own, pauses for hover, wheel, touch or drag,
// and opens a photo full size on click. The strip is rendered twice so it loops seamlessly.
export function TravelReel({ photos }: { photos: TravelPhoto[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const track = el.firstElementChild as HTMLElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = 40;
    let paused = false;
    let resume: ReturnType<typeof setTimeout> | undefined;
    let pos = 0;
    let last = performance.now();
    let raf = 0;
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;

    const half = () => track.scrollWidth / 2;
    const hold = (ms = 2500) => {
      paused = true;
      clearTimeout(resume);
      resume = setTimeout(() => {
        paused = false;
        pos = el.scrollLeft;
      }, ms);
    };
    const enter = () => {
      paused = true;
      clearTimeout(resume);
    };
    const leave = () => hold(600);
    const wheel = () => hold();
    const touch = () => hold(4000);
    const pdown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const pmove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) {
        moved = true;
        el.classList.add("drag");
      }
      el.scrollLeft = startLeft - dx;
    };
    const pup = () => {
      if (!down) return;
      down = false;
      setTimeout(() => el.classList.remove("drag"), 0);
      hold(1500);
    };
    // a drag should not count as a click on the frame under the pointer
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const scroll = () => {
      const h = half();
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0 && paused) el.scrollLeft += h;
    };
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!paused && !still && !down) {
        pos += speed * dt;
        if (pos >= half()) pos -= half();
        el.scrollLeft = pos;
      } else pos = el.scrollLeft;
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("wheel", wheel, { passive: true });
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("pointerdown", pdown);
    window.addEventListener("pointermove", pmove);
    window.addEventListener("pointerup", pup);
    el.addEventListener("click", click, true);
    el.addEventListener("scroll", scroll);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resume);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("pointerdown", pdown);
      window.removeEventListener("pointermove", pmove);
      window.removeEventListener("pointerup", pup);
      el.removeEventListener("click", click, true);
      el.removeEventListener("scroll", scroll);
    };
  }, []);

  // lightbox keyboard controls
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight")
        setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setOpen((i) =>
          i === null ? i : (i - 1 + photos.length) % photos.length
        );
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, photos.length]);

  const frames = (dup: boolean) =>
    photos.map((p, i) => {
      const n = String(i + 1).padStart(2, "0");
      return (
        <button
          key={`${dup}-${p.src}`}
          type="button"
          className="fr"
          onClick={() => setOpen(i)}
          tabIndex={dup ? -1 : undefined}
          aria-hidden={dup || undefined}
          aria-label={dup ? undefined : `Open photo: ${p.title}, ${p.place}`}
        >
          <span className="edge">
            {n}A ▸ {n}
          </span>
          <span className="pic" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
            <Image
              src={p.src}
              alt={dup ? "" : `${p.title}, ${p.place}`}
              width={p.w}
              height={p.h}
              sizes="420px"
              draggable={false}
            />
          </span>
          <span className="cap">
            <b>{p.title}</b>
            <span>
              {p.place} <i>· {p.when}</i>
            </span>
          </span>
        </button>
      );
    });

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="reelscroll" ref={ref}>
        <div className="reeltrack">
          {frames(false)}
          {frames(true)}
        </div>
      </div>
      {current &&
        open !== null &&
        // portal to <body>: the reel is rotated, which would otherwise trap a fixed overlay inside it
        createPortal(
          <div
            className="lb"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title}, ${current.place}`}
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              className="lb-nav prev"
              aria-label="Previous photo"
              onClick={(e) => (
                e.stopPropagation(),
                setOpen((open - 1 + photos.length) % photos.length)
              )}
            >
              ‹
            </button>
            <figure onClick={(e) => e.stopPropagation()}>
              <Image
                src={current.src}
                alt={`${current.title}, ${current.place}`}
                width={current.w}
                height={current.h}
                sizes="92vw"
                quality={90}
              />
              <figcaption>
                <b>{current.title}</b> · {current.place} · {current.when} ·{" "}
                {open + 1} / {photos.length}
              </figcaption>
            </figure>
            <button
              type="button"
              className="lb-nav next"
              aria-label="Next photo"
              onClick={(e) => (
                e.stopPropagation(),
                setOpen((open + 1) % photos.length)
              )}
            >
              ›
            </button>
            <button
              type="button"
              className="lb-close"
              aria-label="Close"
              onClick={() => setOpen(null)}
            >
              ×
            </button>
          </div>,
          document.body
        )}
    </>
  );
}
