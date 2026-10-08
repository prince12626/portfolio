"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
      {
            category: "Frontend",
            skills: [
                  "HTML",
                  "CSS",
                  "JavaScript",
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
            ],
      },
      {
            category: "Animation",
            skills: ["GSAP", "Framer Motion", "Three.js"],
      },
      {
            category: "Backend",
            skills: ["Node.js", "Express", "MongoDB", "Firebase", "Supabase", "NestJS"],
      },
      {
            category: "Tools",
            skills: ["Git", "GitHub", "VS Code", "Figma", "cURL"],
      },
];

const Skills = () => {
      const sectionRef = useRef<HTMLDivElement>(null);
      const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

      useEffect(() => {
            const ctx = gsap.context(() => {
                  // 1. Heading aur Subtext ka entrance
                  gsap.from(".skills-header > *", {
                        y: 30,
                        opacity: 0,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power4.out",
                        scrollTrigger: {
                              trigger: sectionRef.current,
                              start: "top 80%",
                        },
                  });

                  // 2. Cards ka smooth entrance (Staggered)
                  gsap.fromTo(
                        cardsRef.current,
                        {
                              opacity: 0,
                              y: 60,
                              scale: 0.95,
                        },
                        {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              duration: 1.2,
                              ease: "power3.out",
                              stagger: 0.15,
                              scrollTrigger: {
                                    trigger: ".skills-grid",
                                    start: "top 85%",
                                    toggleActions: "play none none none",
                              },
                        },
                  );
            }, sectionRef);

            return () => ctx.revert();
      }, []);

      return (
            <section
                  ref={sectionRef}
                  id="skills"
                  className="min-h-screen bg-black text-white px-6 py-28 overflow-hidden"
            >
                  <div className="max-w-6xl mx-auto">
                        {/* Heading Section */}
                        <div className="skills-header text-center mb-20">
                              <p className="text-xs tracking-[0.3em] text-white/40 uppercase mb-4">
                                    My Stack
                              </p>
                              <h2 className="text-4xl subheading md:text-5xl font-semibold tracking-tight">
                                    Skills & Technologies
                              </h2>
                              <p className="text-white/50 mt-4 text-sm max-w-xl mx-auto">
                                    Tools and technologies I use to build fast,
                                    scalable and beautiful products.
                              </p>
                        </div>

                        {/* Grid */}
                        <div className="skills-grid grid md:grid-cols-2 gap-8">
                              {skillCategories.map((cat, index) => (
                                    <div
                                          key={cat.category}
                                          ref={(el) => {
                                                cardsRef.current[index] = el;
                                          }}
                                          className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-white/30 transition-colors duration-500"
                                    >
                                          {/* Subtle Glow Effect */}
                                          <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 bg-radial-gradient from-white/5 to-transparent blur-2xl pointer-events-none" />

                                          <h3 className="text-xl subsubheading font-medium mb-6 text-white/90 group-hover:text-white transition-colors">
                                                {cat.category}
                                          </h3>

                                          <div className="flex flex-wrap gap-3">
                                                {cat.skills.map((skill) => (
                                                      <span
                                                            key={skill}
                                                            className="px-4 py-1.5 text-xs rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                                                      >
                                                            {skill}
                                                      </span>
                                                ))}
                                          </div>
                                    </div>
                              ))}
                        </div>

                        {/* Bottom CTA */}
                        <div className="mt-24 text-center opacity-70">
                              <p className="text-white/40 text-sm mb-4 italic">
                                    Always learning new technologies 🚀
                              </p>
                              <div className="inline-block px-6 py-2 rounded-full border border-white/10 text-xs tracking-widest uppercase text-white/50">
                                    More coming soon
                              </div>
                        </div>
                  </div>
            </section>
      );
};

export default Skills;
