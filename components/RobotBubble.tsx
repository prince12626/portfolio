"use client";

// components/RobotBubble.tsx
import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { SECTIONS, getSection } from "@/lib/sections";
import type { HeadScreen } from "@/components/robot/RobotModel";

interface RobotBubbleProps {
  /** Robot ke sar ki screen position (RobotModel har frame update karta hai) */
  head: MutableRefObject<HeadScreen>;
}

export default function RobotBubble({ head }: RobotBubbleProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [fullText, setFullText] = useState("");
  const [shown, setShown] = useState("");
  const [loading, setLoading] = useState(false);

  const cache = useRef(new Map<string, string>());
  const boxRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);

  // 0) Bubble ko robot ke sar ke upar chipkao (React re-render ke bina, seedha DOM pe)
  useEffect(() => {
    let raf = 0;

    const tick = () => {
      const el = boxRef.current;
      const tail = tailRef.current;

      if (el) {
        const { x, y, visible } = head.current;
        const w = el.offsetWidth;
        const h = el.offsetHeight;

        const MARGIN = 12; // screen ke kinare se doori
        const TAIL_SPACE = 30; // thought-bubble ke dots ki jagah

        const left = Math.min(
          Math.max(x - w / 2, MARGIN),
          Math.max(window.innerWidth - w - MARGIN, MARGIN),
        );
        const top = Math.max(y - h - TAIL_SPACE, MARGIN);

        el.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        el.style.opacity = visible ? "1" : "0";

        // Dots hamesha sar ki taraf point karein, bubble clamp ho tab bhi
        if (tail) {
          tail.style.left = `${Math.min(Math.max(x - left, 20), w - 20)}px`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [head]);

  // 1) Kaunsa section screen ke beech (50% line) mei hai
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId(e.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  // 2) Section badle to (thoda ruk ke) explanation lao
  useEffect(() => {
    if (!activeId) return;

    const section = getSection(activeId);
    if (!section) return;

    const hit = cache.current.get(activeId);
    if (hit) {
      setFullText(hit);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setShown("");
    setFullText("");
    setLoading(true);

    // debounce: fast scroll mei har section pe API call na ho
    const timer = setTimeout(async () => {
      let text = section.fallback;
      try {
        const res = await fetch("/api/explain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sectionId: activeId }),
          signal: controller.signal,
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && typeof data.text === "string" && data.text) {
          text = data.text;
        }
      } catch {
        if (controller.signal.aborted) return; // naya section aa gaya
      }

      cache.current.set(activeId, text);
      setFullText(text);
      setLoading(false);
    }, 600);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [activeId]);

  // 3) Typing effect
  useEffect(() => {
    if (!fullText) return;

    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(id);
    }, 22);

    return () => clearInterval(id);
  }, [fullText]);

  if (!loading && !shown) return null;

  const typing = loading || shown.length < fullText.length;

  return (
    <div
      ref={boxRef}
      aria-live="polite"
      className="pointer-events-none fixed left-0 top-0 z-30 w-[min(80vw,17rem)] opacity-0 transition-opacity duration-300 will-change-transform"
    >
      {/* Thought bubble */}
      <div className="rounded-2xl border border-white/10 bg-black/70 px-4 py-3 text-sm leading-relaxed text-white/80 backdrop-blur-md">
        {loading && !shown ? (
          <span className="animate-pulse">...</span>
        ) : (
          <>
            {shown}
            {typing && <span className="ml-0.5 animate-pulse">▍</span>}
          </>
        )}
      </div>

      {/* Thought dots: bubble se sar ki taraf */}
      <div ref={tailRef} className="absolute top-full" style={{ left: "50%" }}>
        <span className="absolute left-0 top-[4px] h-3 w-3 -translate-x-1/2 rounded-full border border-white/10 bg-black/70" />
        <span className="absolute left-0 top-[19px] h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-white/10 bg-black/70" />
      </div>
    </div>
  );
}
