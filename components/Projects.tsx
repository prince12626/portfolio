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
  status: "live" | "development" | "wip" | "archived";
}

const statusConfig = {
  live: {
    label: "Live",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    dot: "bg-emerald-400",
  },
  development: {
    label: "Development",
    className: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    dot: "bg-yellow-400",
  },
  wip: {
    label: "In Progress",
    className: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    dot: "bg-yellow-400",
  },
  archived: {
    label: "Archived",
    className: "bg-zinc-800/50 text-zinc-500 border-zinc-700",
    dot: "bg-zinc-500",
  },
};

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const ExternalIcon = () => (
  <svg
    width="15"
    height="15"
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
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900/70">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-zinc-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-zinc-500/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            Featured
          </span>

          <span
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] ${status.className}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        <h3 className="subsubheading mb-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          {project.title}
        </h3>

        <p className="mb-5 max-w-xl text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-800 bg-zinc-800/50 px-2.5 py-1 text-[10px] font-medium text-zinc-500 transition-colors group-hover:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-zinc-200 px-4 py-2 text-xs font-semibold text-black transition-all duration-300 hover:scale-[0.97] hover:bg-white"
            >
              <ExternalIcon />
              Live Demo
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/70 px-4 py-2 text-xs font-medium text-zinc-300 transition-all duration-300 hover:border-zinc-500 hover:bg-zinc-700"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

const SmallCard = ({ project }: { project: Project }) => {
  const status = statusConfig[project.status];

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900/70">
      <div className="mb-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[9px] ${status.className}`}
        >
          <span className={`h-1 w-1 rounded-full ${status.dot}`} />
          {status.label}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-semibold tracking-tight text-zinc-200 transition-colors group-hover:text-white">
        {project.title}
      </h3>

      <p className="mb-4 flex-1 text-xs leading-relaxed text-zinc-500">
        {project.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-x-2.5 gap-y-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[9px] uppercase tracking-wider text-zinc-600 transition-colors group-hover:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-zinc-800 pt-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-md bg-zinc-200 px-3 py-1.5 text-[10px] font-semibold text-black transition-all hover:bg-white"
          >
            <ExternalIcon />
            Live
          </a>
        )}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-[10px] font-medium text-zinc-300 transition-colors hover:bg-zinc-700"
        >
          <GithubIcon />
          Code
        </a>
      </div>
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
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

  let itemIndex = 0;

  const setItem = () => {
    const idx = itemIndex++;

    return (el: HTMLDivElement | null) => {
      itemsRef.current[idx] = el;
    };
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative min-h-screen overflow-hidden border-y border-zinc-800 bg-black px-5 py-20 text-zinc-200 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Projects content - right side, robot space reserved on left */}

      <div className="relative z-10 ml-auto w-full max-w-4xl md:w-[64%] lg:mr-[3vw] lg:w-[60%]">
        <div ref={setItem()} className="mb-9 sm:mb-11">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">
            03 — Projects
          </p>

          <h2 className="subheading mb-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
            Selected <span className="text-zinc-600">Works.</span>
          </h2>

          <p className="max-w-sm text-xs leading-relaxed text-zinc-500 sm:text-sm">
            A collection of software that solves specific problems.
          </p>
        </div>

        <div className="space-y-4">
          {featured.map((project) => (
            <div key={project.id} ref={setItem()}>
              <FeaturedCard project={project} />
            </div>
          ))}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {rest.map((project) => (
                <div key={project.id} ref={setItem()}>
                  <SmallCard project={project} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div ref={setItem()} className="mt-8 sm:mt-10">
          <a
            href="https://github.com/Prince12626?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-zinc-800 px-5 py-2.5 text-xs font-medium text-zinc-400 transition-all duration-500 hover:border-zinc-500 hover:bg-zinc-200 hover:text-black sm:px-6"
          >
            Explore Archive
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <GithubIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
