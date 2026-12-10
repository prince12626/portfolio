"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Moon } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Navbar2() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = links
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = links.findIndex(
              (link) => link.href === `#${entry.target.id}`,
            );
            if (index !== -1) setActive(index);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const target = hovered ?? active;

  useEffect(() => {
    const el = linkRefs.current[target];
    if (el) {
      setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    }
  }, [target]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <nav
        aria-label="Main navigation"
        className={[
          "relative isolate flex w-full items-center justify-between",
          "box-border overflow-hidden rounded-full border p-2",
          "backdrop-blur-2xl backdrop-saturate-[1.8]",
          "transition-[max-width,height,background-color,border-color,box-shadow] duration-700",
          "motion-reduce:transition-none",
          EASE,
          scrolled ? "h-14 max-w-[310px]" : "h-16 max-w-[940px]",
          "border-white/[0.09] bg-neutral-900/45 text-white",
          "shadow-[0_10px_40px_-8px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05),inset_0_0_0_1px_rgba(255,255,255,0.02)]",
        ].join(" ")}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-linear-to-b from-white/[0.05] via-transparent to-transparent transition-opacity duration-700"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 -z-10 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
        />

        <a
          href="#home"
          aria-label="Prince Chaurasiya — Home"
          className="relative z-10 flex shrink-0 items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-neutral-500/60"
        >
          <span
            className={[
              "relative isolate grid shrink-0 place-items-center overflow-hidden rounded-full border",
              "transition-[width,height,background-color,border-color] duration-700",
              "motion-reduce:transition-none",
              EASE,
              scrolled ? "size-10" : "size-12",
              "border-white/15 bg-white/10",
            ].join(" ")}
          >
            <span className="text-sm font-medium tracking-tight">PC</span>
          </span>

          <span
            className={[
              "whitespace-nowrap font-medium tracking-[-0.04em] serif",
              "transition-[font-size,opacity] duration-500",
              "motion-reduce:transition-none name",
              EASE,
              scrolled
                ? "pr-1 text-[20px] opacity-100"
                : "text-[17px] opacity-100 sm:text-[19px]",
            ].join(" ")}
          >
            Prince Chaurasiya
          </span>
        </a>

        <div
          aria-hidden={scrolled}
          className={[
            "relative z-10 grid transition-[grid-template-columns,opacity,margin] duration-700",
            "motion-reduce:transition-none",
            EASE,
            scrolled
              ? "pointer-events-none ml-0 mr-0 grid-cols-[0fr] opacity-0"
              : "ml-auto mr-3 grid-cols-[1fr] opacity-100 sm:mr-5",
          ].join(" ")}
        >
          <div className="min-w-0 overflow-hidden">
            <div
              className="relative flex items-center gap-1 sm:gap-2"
              onMouseLeave={() => setHovered(null)}
            >
              <span
                aria-hidden="true"
                className={[
                  "pointer-events-none absolute inset-y-0 rounded-full",
                  "transition-[left,width,opacity,background-color] duration-500",
                  "motion-reduce:transition-none",
                  EASE,
                  pill.ready ? "opacity-100" : "opacity-0",
                  "bg-white/10",
                ].join(" ")}
                style={{ left: pill.left, width: pill.width }}
              />

              {links.map((link, index) => (
                <a
                  key={link.label}
                  ref={(el) => {
                    linkRefs.current[index] = el;
                  }}
                  href={link.href}
                  tabIndex={scrolled ? -1 : 0}
                  onMouseEnter={() => setHovered(index)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setActive(index)}
                  className={[
                    "group relative z-10 flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2",
                    "text-[13px] outline-none transition-colors duration-300 sm:px-4 sm:text-sm",
                    "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
                    index === active
                      ? "text-white"
                      : "text-white/60 hover:text-white",
                  ].join(" ")}
                >
                  {link.label}
                  {link.label === "Contact" && (
                    <ArrowUpRight
                      size={13}
                      className="-ml-1 w-0 translate-y-0.5 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-[13px] group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={[
            "relative z-10 grid shrink-0 place-items-center overflow-hidden rounded-full border outline-none",
            "transition-[width,height,background-color,border-color,transform] duration-700",
            "hover:scale-105 active:scale-95 motion-reduce:transition-none",
            "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
            EASE,
            scrolled ? "size-10" : "size-12",
            "border-white/[0.12] bg-white/[0.07] text-white",
          ].join(" ")}
        >
          <Moon size={18} strokeWidth={1.7} className="absolute" />
        </div>
      </nav>
    </header>
  );
}
