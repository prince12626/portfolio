"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getCalApi } from "@calcom/embed-react";

const Hero = () => {
      const headingRef = useRef<HTMLHeadingElement>(null);
      const paraRef = useRef<HTMLParagraphElement>(null);
      const btnsRef = useRef<HTMLDivElement>(null);
      const stackRef = useRef<HTMLDivElement>(null);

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
                  gsap.timeline({ defaults: { ease: "power3.out" } })
                        .from(
                              headingRef.current,
                              { opacity: 0, y: 24, duration: 0.6 },
                              "-=0.3",
                        )
                        .from(
                              paraRef.current,
                              { opacity: 0, y: 16, duration: 0.5 },
                              "-=0.35",
                        )
                        .from(
                              btnsRef.current,
                              { opacity: 0, y: 12, duration: 0.4 },
                              "-=0.3",
                        )
                        .from(
                              stackRef.current,
                              { opacity: 0, duration: 0.5 },
                              "-=0.2",
                        );
            });

            return () => ctx.revert();
      }, []);

      return (
            <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
                  {" "}
                  <h1
                        ref={headingRef}
                        className="heading text-white leading-[1.15] tracking-tight mb-5"
                  >
                        Prince Chaurasiya – Full Stack Developer
                        <br />
                        <em
                              className="text-white/80 not-italic"
                              style={{ fontStyle: "italic" }}
                        >
                              who ships clean products.
                        </em>
                  </h1>
                  <p
                        ref={paraRef}
                        className="text-white/90 font-light text-[0.95rem] leading-relaxed max-w-160 mb-9"
                  >
                        I am Prince Chaurasiya, a Full Stack Developer
                        specializing in MERN stack and React Native. I build
                        fast, scalable web and mobile applications — from
                        backend APIs to pixel-perfect UIs.
                  </p>
                  <div ref={btnsRef} className="flex items-center gap-3.5">
                        <button className="px-6 py-2.5 rounded-full bg-white text-[#0d0d0d] text-sm font-medium hover:opacity-85 transition-opacity">
                              View My Projects
                        </button>
                        <button
                              data-cal-namespace="book-a-call"
                              data-cal-link="prince-chaurasiya-sxakbc/book-a-call"
                              data-cal-config='{"layout":"month_view"}'
                              className="px-6 py-2.5 rounded-full border border-white/30 text-white/70 text-sm hover:text-white hover:border-white/30 transition-all"
                        >
                              Book A Call
                        </button>
                  </div>
                  <div
                        ref={stackRef}
                        className="flex items-center gap-5 mt-12 flex-wrap justify-center"
                  >
                        {[
                              "MongoDB",
                              "Express",
                              "React",
                              "Node.js",
                              "React Native",
                        ].map((tech, i, arr) => (
                              <div
                                    key={tech}
                                    className="flex items-center gap-3"
                              >
                                    <span className="text-[0.68rem] uppercase tracking-widest text-white/90">
                                          {tech}
                                    </span>
                                    {i < arr.length - 1 && (
                                          <div className="w-0.75 h-0.75 rounded-full bg-white/40" />
                                    )}
                              </div>
                        ))}
                  </div>
            </section>
      );
};

export default Hero;
