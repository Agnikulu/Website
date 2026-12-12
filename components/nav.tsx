"use client";

import { useEffect, useRef, useState } from "react";

import { nav, site } from "@/config/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menu = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const y = window.scrollY + window.innerHeight * 0.35;
      let found: string | null = null;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) found = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) found = nav[nav.length - 1].id;
      setActive(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // keep the active pill visible when the menu overflows on small screens
  useEffect(() => {
    const ul = menu.current;
    const a = ul?.querySelector<HTMLAnchorElement>("a.active");
    if (ul && a && ul.scrollWidth > ul.clientWidth) {
      ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <a href="#top" className="mono">
          {site.name}
        </a>
        <ul className="menu" ref={menu}>
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? "active" : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
