"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  "MongoDB",
  "Express.js",
  "React",
  "Node.js",
  "React Native",
  "Next.js",
  "TypeScript",
  "Expo",
];

const stats = [
      { num: 2, suffix: "+", desc: "Years building" },
      { num: 3, suffix: "+", desc: "Projects shipped" },
      { num: 10, suffix: "th", desc: "Still in school" },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);
  const chipsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const statsRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isMobile) {
      numbersRef.current.forEach((el, i) => {
        if (el) el.innerText = stats[i].num.toString();
      });
      return;
    }

    const ctx = gsap.context(() => {
      const reveals = revealRefs.current.filter(Boolean);
      gsap.set(reveals, { y: 40, opacity: 0 });
      gsap.to(reveals, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const chips = chipsRef.current.filter(Boolean);
      gsap.set(chips, { y: 16, opacity: 0, scale: 0.92 });
      gsap.to(chips, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-chips",
          start: "top 92%",
          once: true,
        },
      });

      numbersRef.current.forEach((numRef, i) => {
        if (!numRef) return;
        gsap.fromTo(
          numRef,
          { innerText: 0 },
          {
            innerText: stats[i].num,
            duration: 2,
            snap: { innerText: 1 },
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 95%",
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  let revealIndex = 0;
  const setReveal = () => {
    const idx = revealIndex++;
    return (el: HTMLElement | null) => {
      revealRefs.current[idx] = el;
    };
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="h-screen bg-black border-y border-zinc-400/40 flex items-center px-6 pt-24 pb-8 overflow-hidden"
    >
      {/* Content right edge ke paas, left side robot ke liye khaali */}
      <div className="w-full flex md:justify-end">
        <div ref={contentRef} className="max-w-2xl md:mr-[3vw] lg:mr-[5vw]">
          <p
            ref={setReveal()}
            className="text-[0.68rem] uppercase tracking-[0.2em] text-zinc-500 mb-4 font-bold"
          >
            01 — About me
          </p>

          <h2
            ref={setReveal()}
            className="text-4xl subheading md:text-5xl text-zinc-200 leading-[1.1] mb-5 font-semibold tracking-tight"
          >
            Self-taught dev,
            <br />
            <span className="text-zinc-400 italic font-serif opacity-80">
              still in school.
            </span>
          </h2>

          <p
            ref={setReveal()}
            className="text-base text-zinc-400 font-light leading-relaxed max-w-md"
          >
            I&apos;m a 10th grade student who started coding out of curiosity
            and never stopped. I build products with a focus on speed and
            aesthetic.
          </p>

          <p
            ref={setReveal()}
            className="text-[0.68rem] uppercase tracking-[0.2em] text-zinc-500 mt-8 mb-4 font-bold"
          >
            Tech stack
          </p>

          <div ref={setReveal()} className="skills-chips flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span
                key={skill}
                ref={(el) => {
                  chipsRef.current[i] = el;
                }}
                className="px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/40 backdrop-blur-sm text-sm text-zinc-300 font-medium cursor-default transition-colors duration-300 hover:border-zinc-600 hover:bg-zinc-800/50 hover:text-zinc-100"
              >
                {skill}
              </span>
            ))}
          </div>

          <div
            ref={setReveal()}
            className="w-full h-px bg-linear-to-r from-zinc-700/50 to-transparent my-8"
          />

          <div
            ref={setReveal()}
            className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5"
          >
            <div ref={statsRef} className="flex gap-10">
              {stats.map((stat, i) => (
                <div key={stat.desc} className="group">
                  <p className="text-3xl font-medium text-zinc-200 mb-1">
                    <span
                      ref={(el) => {
                        numbersRef.current[i] = el;
                      }}
                    >
                      0
                    </span>
                    {stat.suffix}
                  </p>
                  <p className="text-[0.65rem] text-zinc-600 uppercase tracking-[0.15em] font-bold group-hover:text-zinc-400 transition-colors">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="https://github.com/Prince12626"
              target="_blank"
              className="inline-flex items-center gap-3 text-[0.75rem] text-zinc-300 border border-zinc-700 bg-zinc-800/40 px-6 py-2.5 rounded-full hover:bg-zinc-700/50 hover:border-zinc-500 transition-all duration-500 group"
            >
              <img
                src="https://img.icons8.com/ios11/512/FFFFFF/github.png"
                alt="github"
                className="size-4 opacity-60 group-hover:opacity-100 transition-opacity"
              />
              github.com/Prince12626
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
