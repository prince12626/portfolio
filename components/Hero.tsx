"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getCalApi } from "@calcom/embed-react";

const Hero = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({
        namespace: "book-a-call",
      });

      cal("ui", {
        theme: "dark",
        layout: "month_view",
        hideEventTypeDetails: false,
      });
    })();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(headingRef.current, {
          opacity: 0,
          y: 30,
          duration: 0.8,
        })
        .from(
          paraRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.5",
        )
        .from(
          btnsRef.current,
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
          },
          "-=0.4",
        )
        .from(
          stackRef.current,
          {
            opacity: 0,
            y: 12,
            duration: 0.5,
          },
          "-=0.35",
        )
        .from(
          robotRef.current,
          {
            opacity: 0,
            x: 35,
            duration: 1,
          },
          "-=0.8",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center px-6 pt-28 pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        <div className="relative z-10 flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
          <h1
            ref={headingRef}
            className="heading mb-6 max-w-3xl"
            style={{
              fontSize: "clamp(2.7rem, 5vw, 4.6rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.045em",
            }}
          >
            Prince Chaurasiya
            <br />
            <span>Full Stack Developer</span>
            <br />
            <em className="not-italic italic">who ships clean products.</em>
          </h1>

          <p
            ref={paraRef}
            className="mb-9 max-w-xl text-[0.95rem] font-light leading-relaxed text-white/75 sm:text-base"
          >
            I am Prince Chaurasiya, a Full Stack Developer specializing in MERN
            stack and React Native. I build fast, scalable web and mobile
            applications — from backend APIs to pixel-perfect UIs.
          </p>

          <div
            ref={btnsRef}
            className="flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#0d0d0d] transition-opacity hover:opacity-85"
            >
              View My Projects
            </button>

            <button
              data-cal-namespace="book-a-call"
              data-cal-link="prince-chaurasiya-sxakbc/book-a-call"
              data-cal-config='{"layout":"month_view"}'
              className="rounded-full border border-white/30 px-6 py-2.5 text-sm text-white/70 transition-all hover:border-white hover:text-white"
            >
              Book A Call
            </button>
          </div>

          <div
            ref={stackRef}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start"
          >
            {["MongoDB", "Express", "React", "Node.js", "React Native"].map(
              (tech, i, arr) => (
                <div key={tech} className="flex items-center gap-5">
                  <span className="text-[0.68rem] uppercase tracking-widest text-white/65">
                    {tech}
                  </span>

                  {i < arr.length - 1 && (
                    <div className="h-1 w-1 rounded-full bg-white/35" />
                  )}
                </div>
              ),
            )}
          </div>
        </div>

        {/* Shared Robot Canvas is mounted in page.tsx */}
        <div
          ref={robotRef}
          className="relative mx-auto h-[360px] w-full max-w-[600px] sm:h-[460px] lg:h-[min(72vh,680px)]"
        />
      </div>
    </section>
  );
};

export default Hero;
