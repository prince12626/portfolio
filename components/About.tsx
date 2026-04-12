"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

const skills = [
      { name: "MongoDB", type: "Database" },
      { name: "Express.js", type: "Backend" },
      { name: "React", type: "Frontend" },
      { name: "Node.js", type: "Runtime" },
      { name: "React Native", type: "Mobile" },
      { name: "Next.js", type: "Framework" },
      { name: "TypeScript", type: "Language" },
      { name: "Expo", type: "Mobile" },
];

const stats = [
      { num: 1, suffix: "+", desc: "Years building" },
      { num: 5, suffix: "+", desc: "Projects shipped" },
      { num: 10, suffix: "th", desc: "Still in school" },
];

const About = () => {
      const sectionRef = useRef<HTMLDivElement>(null);
      const leftRef = useRef<HTMLDivElement>(null);
      const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
      const statsRef = useRef<HTMLDivElement>(null);
      const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);
      const revealRefs = useRef<(HTMLElement | null)[]>([]);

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
                        stagger: 0.15,
                        ease: "power4.out",
                        scrollTrigger: {
                              trigger: leftRef.current,
                              start: "top 85%",
                              once: true,
                        },
                  });

                  const cards = cardsRef.current.filter(Boolean);
                  gsap.set(cards, { opacity: 0, y: 40, rotationX: -15 });
                  gsap.to(cards, {
                        opacity: 1,
                        y: 0,
                        rotationX: 0,
                        duration: 0.8,
                        stagger: 0.07,
                        ease: "power3.out",
                        scrollTrigger: {
                              trigger: ".skills-grid",
                              start: "top 85%",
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
                                          start: "top 90%",
                                          once: true,
                                    },
                              },
                        );
                  });

                  gsap.to(leftRef.current, {
                        y: -20,
                        scrollTrigger: {
                              trigger: sectionRef.current,
                              start: "top bottom",
                              end: "bottom top",
                              scrub: 1,
                        },
                  });
            }, sectionRef);

            return () => ctx.revert();
      }, []);

      const handleMouseMove = (
            e: React.MouseEvent<HTMLDivElement>,
            index: number,
      ) => {
            if (window.innerWidth < 768) return;
            const card = cardsRef.current[index];
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const dx = e.clientX - rect.left - rect.width / 2;
            const dy = e.clientY - rect.top - rect.height / 2;

            gsap.to(card, {
                  rotationY: dx / 10,
                  rotationX: -dy / 10,
                  x: dx / 20,
                  y: dy / 20,
                  duration: 0.3,
                  ease: "power2.out",
            });
      };

      const handleMouseLeave = (index: number) => {
            const card = cardsRef.current[index];
            if (!card) return;
            gsap.to(card, {
                  rotationY: 0,
                  rotationX: 0,
                  x: 0,
                  y: 0,
                  duration: 0.5,
                  ease: "elastic.out(1, 0.3)",
            });
      };

      return (
            <section
                  id="about"
                  ref={sectionRef}
                  className="min-h-screen bg-black border-y border-zinc-400/40 flex items-center justify-center px-6 py-32 overflow-hidden"
                  style={{ perspective: "1000px" }}
            >
                  <div className="grid md:grid-cols-2 gap-16 lg:gap-24 max-w-5xl w-full items-start">
                        <div ref={leftRef}>
                              <p
                                    ref={(el) => {
                                          revealRefs.current[0] = el;
                                    }}
                                    className="text-[0.68rem] uppercase tracking-[0.2em] text-zinc-500 mb-6 font-bold"
                              >
                                    01 — About me
                              </p>

                              <h2
                                    ref={(el) => {
                                          revealRefs.current[1] = el;
                                    }}
                                    className="text-4xl subheading md:text-5xl text-zinc-200 leading-[1.1] mb-8 font-semibold tracking-tight"
                              >
                                    Self-taught dev,
                                    <br />
                                    <span className="text-zinc-400 italic font-serif opacity-80">
                                          still in school.
                                    </span>
                              </h2>

                              <div
                                    ref={(el) => {
                                          revealRefs.current[2] = el;
                                    }}
                                    className="space-y-6 text-base text-zinc-400 font-light leading-relaxed max-w-md"
                              >
                                    <p>
                                          I&apos;m a 10th grade student who
                                          started coding out of curiosity and
                                          never stopped. I build products with a
                                          focus on speed and aesthetic.
                                    </p>
                                    <p className="text-zinc-500">
                                          Currently building at{" "}
                                          <span className="text-zinc-300">
                                                EM AUR
                                          </span>
                                          , focusing on social networking.
                                    </p>
                              </div>

                              <Link
                                    ref={(el) => {
                                          revealRefs.current[3] = el;
                                    }}
                                    href="https://github.com/Prince12626"
                                    target="_blank"
                                    className="inline-flex items-center gap-3 mt-10 text-[0.75rem] text-zinc-300 border border-zinc-700 bg-zinc-800/40 px-6 py-2.5 rounded-full hover:bg-zinc-700/50 hover:border-zinc-500 transition-all duration-500 group"
                              >
                                    <img
                                          src="https://img.icons8.com/ios11/512/FFFFFF/github.png"
                                          alt="github"
                                          className="size-4 opacity-60 group-hover:opacity-100 transition-opacity"
                                    />
                                    github.com/Prince12626
                              </Link>
                        </div>

                        <div className="relative">
                              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-zinc-500 mb-6 font-bold">
                                    Tech stack
                              </p>

                              <div className="skills-grid grid grid-cols-2 gap-4 mb-12">
                                    {skills.map((skill, i) => (
                                          <div
                                                key={skill.name}
                                                ref={(el) => {
                                                      cardsRef.current[i] = el;
                                                }}
                                                onMouseMove={(e) =>
                                                      handleMouseMove(e, i)
                                                }
                                                onMouseLeave={() =>
                                                      handleMouseLeave(i)
                                                }
                                                className="group relative px-5 py-5 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-sm cursor-default overflow-hidden"
                                          >
                                                <div className="absolute inset-0 bg-linear-to-br from-zinc-700/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                                <p className="relative text-sm text-zinc-300 font-medium group-hover:text-zinc-100 transition-colors">
                                                      {skill.name}
                                                </p>
                                                <p className="relative text-[0.65rem] text-zinc-600 mt-1 uppercase tracking-widest font-bold">
                                                      {skill.type}
                                                </p>
                                          </div>
                                    ))}
                              </div>

                              <div className="w-full h-px bg-linear-to-r from-zinc-700/30 to-transparent mb-10" />

                              <div ref={statsRef} className="flex gap-12">
                                    {stats.map((stat, i) => (
                                          <div
                                                key={stat.desc}
                                                className="group"
                                          >
                                                <p className="text-3xl font-medium text-zinc-200 mb-1">
                                                      <span
                                                            ref={(el) => {
                                                                  numbersRef.current[
                                                                        i
                                                                  ] = el;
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
                        </div>
                  </div>
            </section>
      );
};

export default About;
