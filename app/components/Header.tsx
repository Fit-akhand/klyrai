"use client";

import { useEffect, useRef, useState } from "react";

type Link = { href: string; label: string };

/**
 * Floating nav: firms up once you scroll, tracks the section in view with a sliding pill,
 * and has an animated mobile menu that closes on navigation, Escape or outside click.
 * Scroll/active state is written straight to the DOM so scrolling never re-renders React.
 */
export default function Header({ links, name, mailto }: { links: Link[]; name: string; mailto: string }) {
  const header = useRef<HTMLElement>(null);
  const linkBox = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = header.current;
    if (!h) return;

    const onScroll = () => {
      h.dataset.scrolled = String(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const movePill = (id: string) => {
      const box = linkBox.current;
      const p = pill.current;
      if (!box || !p) return;
      let target: HTMLElement | null = null;
      box.querySelectorAll<HTMLAnchorElement>("a").forEach((a) => {
        const on = a.getAttribute("href") === `#${id}`;
        a.dataset.active = String(on);
        if (on) target = a;
      });
      const t = target as HTMLElement | null;
      if (t) {
        p.style.opacity = "1";
        p.style.transform = `translateX(${t.offsetLeft}px)`;
        p.style.width = `${t.offsetWidth}px`;
      } else {
        p.style.opacity = "0";
      }
    };

    const ids = links.map((l) => l.href.slice(1));
    const visible = new Set<string>();
    let current = "";
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const next = ids.find((id) => visible.has(id)) ?? "";
        if (next !== current) {
          current = next;
          movePill(next);
        }
      },
      // a thin band across the middle of the viewport decides which section is "current"
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onResize = () => movePill(current);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, [links]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header ref={header} data-scrolled="false" className="site-header fixed inset-x-0 top-0 z-30 px-3">
      <nav className="site-nav mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-5">
        <a href="#top" className="group flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-xs font-bold text-black transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:rotate-[8deg] group-hover:scale-110">
            {name[0]}
          </span>
          {name}
        </a>

        <div ref={linkBox} className="relative hidden items-center text-sm md:flex">
          <span ref={pill} aria-hidden className="nav-pill" />
          {links.map((n) => (
            <a key={n.href} href={n.href} className="nav-link relative z-10 rounded-full px-3.5 py-1.5">
              {n.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href={mailto} className="btn btn-light px-4 py-1.5">
            Let&apos;s talk
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/5 md:hidden"
          >
            <span className="menu-icon" data-open={open} aria-hidden>
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="mobile-menu glass-blur mx-auto mt-2 max-w-6xl rounded-2xl p-2 md:hidden"
      >
        {links.map((n, i) => (
          <a
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
            className="mobile-link block rounded-xl px-4 py-3 text-base text-white/80 hover:bg-white/5 hover:text-white"
          >
            {n.label}
          </a>
        ))}
      </div>
    </header>
  );
}
