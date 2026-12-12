"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { site } from "@/config/content";

// A lanyard ID badge that swings like a damped pendulum and can be dragged.
export function Badge() {
  const rig = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rig.current;
    const zone = el?.parentElement;
    if (!el || !zone) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MAX_ANGLE = 1.1; // rad, about 63 degrees either way
    const MAX_SPEED = 7; // rad/s, caps the fling on release
    let theta = 0.18;
    let vel = 0;
    let dragging = false;
    let offset = 0;
    let target = 0; // where the pointer wants the badge while dragging
    let lastFrame = performance.now();
    let raf = 0;

    // Angle of the pointer around the strap's anchor point. The anchor is taken from the
    // un-rotated parent, so it does not move as the badge swings. Pointers above the anchor
    // are treated as level with it, which keeps the angle continuous instead of flipping sides.
    const pointerAngle = (e: PointerEvent) => {
      const z = zone.getBoundingClientRect();
      const dx = e.clientX - (z.left + z.width / 2);
      const dy = Math.max(e.clientY - z.top, 40);
      return -Math.atan2(dx, dy);
    };
    const clampAngle = (a: number) =>
      Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a));

    const down = (e: PointerEvent) => {
      dragging = true;
      el.classList.add("drag");
      el.setPointerCapture(e.pointerId);
      offset = theta - pointerAngle(e);
      target = theta;
      vel = 0;
    };
    const move = (e: PointerEvent) => {
      if (dragging) target = clampAngle(pointerAngle(e) + offset);
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("drag");
      vel = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, vel));
    };
    const tick = (t: number) => {
      const dt = Math.min(0.033, (t - lastFrame) / 1000);
      lastFrame = t;
      if (dragging) {
        // ease toward the pointer so fast flicks feel weighty instead of teleporting
        const prev = theta;
        theta += (target - theta) * (1 - Math.exp(-dt * 16));
        if (dt > 0) vel = 0.6 * vel + 0.4 * ((theta - prev) / dt);
      } else {
        if (still) {
          theta *= 0.85;
          vel = 0;
        } else {
          vel += (-14 * Math.sin(theta) - 1.6 * vel) * dt;
          theta += vel * dt;
          if (Math.abs(theta) > MAX_ANGLE) {
            // soft stop at the edge instead of spinning over the top
            theta = Math.sign(theta) * MAX_ANGLE;
            vel = -vel * 0.35;
          }
        }
      }
      el.style.transform = `rotate(${(theta * 57.2958).toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("lostpointercapture", up);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("lostpointercapture", up);
    };
  }, []);

  return (
    <div className="badge-zone" aria-label="ID badge, drag to swing">
      <div className="rig" ref={rig}>
        <div className="strap">
          <span>{`${site.short} · `.repeat(4)}</span>
        </div>
        <div className="clip" />
        <div className="badge">
          <div className="hole" />
          <div className="bt">{site.short} · Portfolio</div>
          <div className="bphoto">
            <Image
              src="/agnik-img.jpg"
              alt={site.name}
              fill
              sizes="250px"
              priority
              draggable={false}
            />
          </div>
          <div className="bname">
            {site.first}
            <br />
            <em>{site.last}</em>
          </div>
          <div className="brole">Software Engineer</div>
          <div className="bfoot">
            <span className="bseal">
              <Image
                src="/logos/umd-seal.svg"
                alt="University of Maryland seal"
                width={26}
                height={26}
                unoptimized
                draggable={false}
              />
              <span>
                University
                <br />
                of Maryland
              </span>
            </span>
            <span className="bar" />
          </div>
        </div>
      </div>
      <div className="hint">drag me ↺</div>
    </div>
  );
}
