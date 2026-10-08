"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projectData from "@/data/projects.json";

gsap.registerPlugin(ScrollTrigger);

interface Project {
      id: number;
      title: string;
      description: string;
      tags: string[];
      liveUrl: string | null;
      githubUrl: string;
      featured: boolean;
      status: "live" | "wip" | "archived";
}

const statusConfig = {
      live: {
            label: "Live",
            className:
                  "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
            dot: "bg-emerald-400",
      },

      development: {
            label: "Development",
            className:
                  "bg-yellow-500/10 whitespace-nowrap text-yellow-400 border border-yellow-500/20",
            dot: "bg-yellow-400",
      },

      wip: {
            label: "In Progress",
            className:
                  "bg-yellow-500/10 whitespace-nowrap text-yellow-400 border border-yellow-500/20",
            dot: "bg-yellow-400",
      },

      archived: {
            label: "Archived",
            className: "bg-zinc-800/50 text-zinc-500 border border-zinc-700",
            dot: "bg-zinc-500",
      },
};

const GithubIcon = () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
);

const ExternalIcon = () => (
      <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
      >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
);

const FeaturedCard = ({ project }: { project: Project }) => {
      const status = statusConfig[project.status];
      return (
            <div className="group relative rounded-3xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl p-8 hover:border-zinc-500 transition-all duration-500 md:grid md:grid-cols-5 gap-10 items-center overflow-hidden">
                  <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-zinc-700/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="md:col-span-3 mb-6 md:mb-0">
                        <div className="flex items-center gap-3 mb-4">
                              <span className="text-xs tracking-[0.2em] uppercase text-zinc-500">
                                    Featured Project
                              </span>
                              <span
                                    className={`flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full ${status.className}`}
                              >
                                    <span
                                          className={`w-1.5 h-1.5 rounded-full ${status.dot}`}
                                    />
                                    {status.label}
                              </span>
                        </div>
                        <h3 className="text-3xl font-bold subsubheading tracking-tight mb-3 text-zinc-200">
                              {project.title}
                        </h3>
                        <p className="text-zinc-400 text-base leading-relaxed mb-6">
                              {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-8">
                              {project.tags.map((tag) => (
                                    <span
                                          key={tag}
                                          className="px-3 py-1 text-[11px] font-medium rounded-full bg-zinc-800/60 border border-zinc-700 text-zinc-500 group-hover:text-zinc-300 transition-colors"
                                    >
                                          {tag}
                                    </span>
                              ))}
                        </div>
                        <div className="flex gap-4">
                              {project.liveUrl && (
                                    <a
                                          href={project.liveUrl}
                                          target="_blank"
                                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-200 text-black text-sm font-semibold hover:scale-95 transition-transform"
                                    >
                                          <ExternalIcon /> Live Demo
                                    </a>
                              )}
                              <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-700 bg-zinc-800 text-zinc-300 text-sm font-medium hover:bg-zinc-700 transition-all"
                              >
                                    <GithubIcon /> GitHub
                              </a>
                        </div>
                  </div>
                  <div className="md:col-span-2 hidden md:flex rounded-2xl border border-zinc-800 bg-linear-to-br from-zinc-800/50 to-transparent p-6 h-64 flex-col gap-4">
                        <div className="space-y-3 opacity-20 group-hover:opacity-40 transition-opacity">
                              <div className="h-2 w-full bg-zinc-400 rounded-full" />
                              <div className="h-2 w-3/4 bg-zinc-400 rounded-full" />
                              <div className="h-32 w-full bg-zinc-700 rounded-xl mt-4" />
                        </div>
                  </div>
            </div>
      );
};

const SmallCard = ({ project }: { project: Project }) => {
      const status = statusConfig[project.status];
      return (
            <div className="group relative rounded-2xl border border-zinc-700 bg-zinc-900/40 p-6 hover:bg-zinc-800 transition-all duration-300 flex flex-col h-full">
                  <span
                        className={`self-start flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full mb-4 ${status.className}`}
                  >
                        <span
                              className={`w-1 h-1 rounded-full ${status.dot}`}
                        />
                        {status.label}
                  </span>
                  <h3 className="text-xl font-semibold mb-2 text-zinc-200 group-hover:text-emerald-400 transition-colors">
                        {project.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6 flex-1">
                        {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                              <span
                                    key={tag}
                                    className="text-[10px] text-zinc-600 uppercase tracking-wider"
                              >
                                    {tag}
                              </span>
                        ))}
                  </div>
                  <div className="flex gap-4 border-t border-zinc-800 pt-4">
                        {project.liveUrl && (
                              <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    className="text-black/80 bg-zinc-200 px-3 py-2 rounded-md hover:text-black transition-colors"
                              >
                                    <ExternalIcon />
                              </a>
                        )}
                        <a
                              href={project.githubUrl}
                              target="_blank"
                              className="text-black/80 bg-zinc-200 px-3 py-2 rounded-md hover:text-black transition-colors"
                        >
                              <GithubIcon />
                        </a>
                  </div>
            </div>
      );
};

const Projects = () => {
      const sectionRef = useRef<HTMLDivElement>(null);
      const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

      const projects = projectData as Project[];
      const visibleProjects = projects.filter((p) => p.status !== "archived");

      const featured = visibleProjects.filter((p) => p.featured);

      const rest = visibleProjects.filter((p) => !p.featured);

      useEffect(() => {
            const ctx = gsap.context(() => {
                  const validItems = itemsRef.current.filter(Boolean);
                  gsap.fromTo(
                        validItems,
                        { opacity: 0, y: 40 },
                        {
                              opacity: 1,
                              y: 0,
                              duration: 1,
                              stagger: 0.1,
                              ease: "expo.out",
                              scrollTrigger: {
                                    trigger: sectionRef.current,
                                    start: "top 75%",
                              },
                        },
                  );
            }, sectionRef);
            return () => ctx.revert();
      }, []);

      return (
            <section
                  ref={sectionRef}
                  id="projects"
                  className="min-h-screen border-y border-zinc-700 bg-black text-zinc-200 px-6 py-32"
            >
                  <div className="max-w-5xl mx-auto">
                        <div
                              ref={(el) => {
                                    itemsRef.current[0] = el;
                              }}
                              className="mb-20"
                        >
                              <h2 className="text-5xl md:text-6xl subheading font-bold tracking-tighter mb-4">
                                    Selected{" "}
                                    <span className="text-zinc-500">Works</span>
                              </h2>
                              <p className="text-zinc-500 max-w-sm">
                                    A collection of software that solves
                                    specific problems.
                              </p>
                        </div>

                        <div className="space-y-6">
                              {featured.map((project, i) => (
                                    <div
                                          key={project.id}
                                          ref={(el) => {
                                                itemsRef.current[i + 1] = el;
                                          }}
                                    >
                                          <FeaturedCard project={project} />
                                    </div>
                              ))}

                              <div className="grid md:grid-cols-2 gap-6">
                                    {rest.map((project, i) => (
                                          <div
                                                key={project.id}
                                                ref={(el) => {
                                                      itemsRef.current[
                                                            featured.length +
                                                                  i +
                                                                  1
                                                      ] = el;
                                                }}
                                          >
                                                <SmallCard project={project} />
                                          </div>
                                    ))}
                              </div>
                        </div>

                        <div
                              ref={(el) => {
                                    itemsRef.current[projects.length + 1] = el;
                              }}
                              className="mt-20 flex justify-center"
                        >
                              <a
                                    href="https://github.com/Prince12626?tab=repositories"
                                    target="_blank"
                                    className="group flex items-center gap-3 px-8 py-3 rounded-full border border-zinc-700 hover:bg-zinc-200 hover:text-black transition-all duration-500 font-medium"
                              >
                                    Explore Archive <GithubIcon />
                              </a>
                        </div>
                  </div>
            </section>
      );
};

export default Projects;
