"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

interface Project {
      id: number;
      title: string;
      description: string;
      tags: string[];
      liveUrl: string;
      githubUrl: string;
      featured: boolean;
      status: string;
}

const createDefaultProject = (): Project => ({
      id: Date.now(),
      title: "",
      description: "",
      tags: [],
      liveUrl: "",
      githubUrl: "",
      featured: false,
      status: "live",
});

export default function Page() {
      const router = useRouter();
      const [projects, setProjects] = useState<Project[]>([]);
      const [selectedProject, setSelectedProject] = useState<Project | null>(
            null,
      );

      const [formData, setFormData] = useState<Project>(createDefaultProject());

      const [tagInput, setTagInput] = useState("");
      const [isPending, startTransition] = useTransition();

      const handleLogout = async () => {
            await fetch("/api/logout", {
                  method: "POST",
            });
            router.push("/dashboard/login");
            router.refresh();
      };

      useEffect(() => {
            fetch("/api/projects")
                  .then((res) => res.json())
                  .then((data) => setProjects(data))
                  .catch(console.error);
      }, []);

      const saveProjects = async (updatedProjects: Project[]) => {
            setProjects(updatedProjects);

            await fetch("/api/projects", {
                  method: "POST",
                  headers: {
                        "Content-Type": "application/json",
                  },
                  body: JSON.stringify(updatedProjects),
            });
      };

      const handleCreateProject = async () => {
            if (!formData.title) return;

            const updatedProjects = [...projects, formData];

            await saveProjects(updatedProjects);

            setFormData(createDefaultProject());
      };

      const handleUpdateProject = async () => {
            if (!selectedProject) return;

            const updatedProjects = projects.map((project) =>
                  project.id === selectedProject.id ? formData : project,
            );

            await saveProjects(updatedProjects);

            setSelectedProject(null);
            setFormData(createDefaultProject());
      };

      const handleDeleteProject = async (id: number) => {
            const updatedProjects = projects.filter((p) => p.id !== id);

            await saveProjects(updatedProjects);
      };

      const startEdit = (project: Project) => {
            setSelectedProject(project);
            setFormData(project);
      };

      const addTag = () => {
            if (!tagInput.trim()) return;

            if (formData.tags.includes(tagInput)) return;

            setFormData({
                  ...formData,
                  tags: [...formData.tags, tagInput],
            });

            setTagInput("");
      };

      const removeTag = (tag: string) => {
            setFormData({
                  ...formData,
                  tags: formData.tags.filter((t) => t !== tag),
            });
      };

      return (
            <main className="min-h-screen bg-black text-white">
                  <div className="mx-auto max-w-7xl p-6 lg:p-10">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
                              <div>
                                    <p className="text-zinc-500 text-sm mb-3">
                                          Personal Portfolio CMS
                                    </p>

                                    <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-none">
                                          Dashboard
                                    </h1>
                              </div>

                              <div className="flex flex-col md:flex-row items-center gap-4">
                                    <div className="rounded-3xl border border-white/10 bg-white/3 px-6 py-5">
                                          <p className="text-zinc-500 text-sm">
                                                Total Projects
                                          </p>

                                          <h2 className="text-5xl font-black mt-2">
                                                {projects.length}
                                          </h2>
                                    </div>

                                    <button
                                          onClick={handleLogout}
                                          className="rounded-3xl border border-red-500/30 bg-red-500/10 px-6 py-5 text-red-400 hover:bg-red-500/20 transition duration-200 font-semibold"
                                    >
                                          Logout
                                    </button>
                              </div>
                        </div>

                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                              <div className="rounded-4xl border border-white/10 bg-white/3 p-6 lg:p-8">
                                    <div className="mb-8">
                                          <h2 className="text-3xl font-bold tracking-tight">
                                                {selectedProject
                                                      ? "Update Project"
                                                      : "Create Project"}
                                          </h2>

                                          <p className="text-zinc-500 mt-2">
                                                Manage and publish your
                                                portfolio projects.
                                          </p>
                                    </div>

                                    <div className="space-y-5">
                                          <div>
                                                <label className="text-sm text-zinc-400 block mb-2">
                                                      Project Title
                                                </label>

                                                <input
                                                      value={formData.title}
                                                      onChange={(e) =>
                                                            setFormData({
                                                                  ...formData,
                                                                  title: e
                                                                        .target
                                                                        .value,
                                                            })
                                                      }
                                                      placeholder="Spice & Ember"
                                                      className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 outline-none focus:border-white/20"
                                                />
                                          </div>

                                          <div>
                                                <label className="text-sm text-zinc-400 block mb-2">
                                                      Description
                                                </label>

                                                <textarea
                                                      rows={5}
                                                      value={
                                                            formData.description
                                                      }
                                                      onChange={(e) =>
                                                            setFormData({
                                                                  ...formData,
                                                                  description:
                                                                        e.target
                                                                              .value,
                                                            })
                                                      }
                                                      placeholder="Write project description..."
                                                      className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 outline-none resize-none focus:border-white/20"
                                                />
                                          </div>

                                          <div>
                                                <label className="text-sm text-zinc-400 block mb-2">
                                                      Tags
                                                </label>

                                                <div className="flex gap-3">
                                                      <input
                                                            value={tagInput}
                                                            onChange={(e) =>
                                                                  setTagInput(
                                                                        e.target
                                                                              .value,
                                                                  )
                                                            }
                                                            placeholder="Next.js"
                                                            className="flex-1 rounded-2xl border border-white/10 bg-black px-4 py-4 outline-none focus:border-white/20"
                                                      />

                                                      <button
                                                            onClick={addTag}
                                                            className="rounded-2xl bg-white text-black px-6 font-semibold"
                                                      >
                                                            Add
                                                      </button>
                                                </div>

                                                <div className="flex flex-wrap gap-2 mt-4">
                                                      {formData.tags.map(
                                                            (tag) => (
                                                                  <button
                                                                        key={
                                                                              tag
                                                                        }
                                                                        onClick={() =>
                                                                              removeTag(
                                                                                    tag,
                                                                              )
                                                                        }
                                                                        className="rounded-full bg-white text-black px-4 py-2 text-sm"
                                                                  >
                                                                        {tag} ✕
                                                                  </button>
                                                            ),
                                                      )}
                                                </div>
                                          </div>

                                          <div>
                                                <label className="text-sm text-zinc-400 block mb-2">
                                                      Live URL
                                                </label>

                                                <input
                                                      value={formData.liveUrl}
                                                      onChange={(e) =>
                                                            setFormData({
                                                                  ...formData,
                                                                  liveUrl: e
                                                                        .target
                                                                        .value,
                                                            })
                                                      }
                                                      placeholder="https://example.com"
                                                      className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 outline-none focus:border-white/20"
                                                />
                                          </div>

                                          <div>
                                                <label className="text-sm text-zinc-400 block mb-2">
                                                      Github URL
                                                </label>

                                                <input
                                                      value={formData.githubUrl}
                                                      onChange={(e) =>
                                                            setFormData({
                                                                  ...formData,
                                                                  githubUrl:
                                                                        e.target
                                                                              .value,
                                                            })
                                                      }
                                                      placeholder="https://github.com/..."
                                                      className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 outline-none focus:border-white/20"
                                                />
                                          </div>

                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                      <label className="text-sm text-zinc-400 block mb-2">
                                                            Status
                                                      </label>

                                                      <select
                                                            value={
                                                                  formData.status
                                                            }
                                                            onChange={(e) =>
                                                                  setFormData({
                                                                        ...formData,
                                                                        status: e
                                                                              .target
                                                                              .value,
                                                                  })
                                                            }
                                                            className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 outline-none focus:border-white/20"
                                                      >
                                                            <option value="live">
                                                                  Live
                                                            </option>

                                                            <option value="development">
                                                                  Development
                                                            </option>

                                                            <option value="archived">
                                                                  Archived
                                                            </option>
                                                      </select>
                                                </div>

                                                <div className="flex items-end">
                                                      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black px-4 py-4 w-full cursor-pointer">
                                                            <input
                                                                  type="checkbox"
                                                                  checked={
                                                                        formData.featured
                                                                  }
                                                                  onChange={(
                                                                        e,
                                                                  ) =>
                                                                        setFormData(
                                                                              {
                                                                                    ...formData,
                                                                                    featured: e
                                                                                          .target
                                                                                          .checked,
                                                                              },
                                                                        )
                                                                  }
                                                            />
                                                            Featured Project
                                                      </label>
                                                </div>
                                          </div>

                                          <button
                                                onClick={() =>
                                                      startTransition(() => {
                                                            selectedProject
                                                                  ? handleUpdateProject()
                                                                  : handleCreateProject();
                                                      })
                                                }
                                                className="w-full rounded-2xl bg-white text-black py-4 font-bold hover:scale-[1.01] transition-all"
                                          >
                                                {isPending
                                                      ? "Saving..."
                                                      : selectedProject
                                                        ? "Update Project"
                                                        : "Create Project"}
                                          </button>
                                    </div>
                              </div>

                              <div className="space-y-5">
                                    {projects.length === 0 && (
                                          <div className="rounded-4xl border border-dashed border-white/10 bg-white/2 p-10 text-center">
                                                <h2 className="text-2xl font-bold">
                                                      No Projects Yet
                                                </h2>

                                                <p className="text-zinc-500 mt-3">
                                                      Create your first project
                                                      from the left panel.
                                                </p>
                                          </div>
                                    )}

                                    {projects.map((project) => (
                                          <div
                                                key={project.id}
                                                className="rounded-4xl border border-white/10 bg-white/3 p-6 lg:p-7"
                                          >
                                                <div className="flex items-start justify-between gap-4">
                                                      <div>
                                                            <div className="flex flex-wrap items-center gap-3">
                                                                  <h2 className="text-3xl font-bold tracking-tight">
                                                                        {
                                                                              project.title
                                                                        }
                                                                  </h2>

                                                                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                                                                        {
                                                                              project.status
                                                                        }
                                                                  </span>

                                                                  {project.featured && (
                                                                        <span className="rounded-full bg-white text-black px-3 py-1 text-xs">
                                                                              Featured
                                                                        </span>
                                                                  )}
                                                            </div>

                                                            <p className="text-zinc-400 mt-5 leading-relaxed">
                                                                  {
                                                                        project.description
                                                                  }
                                                            </p>
                                                      </div>
                                                </div>

                                                <div className="flex flex-wrap gap-2 mt-5">
                                                      {project.tags.map(
                                                            (tag) => (
                                                                  <span
                                                                        key={
                                                                              tag
                                                                        }
                                                                        className="rounded-full border border-white/10 bg-black px-3 py-1 text-sm"
                                                                  >
                                                                        {tag}
                                                                  </span>
                                                            ),
                                                      )}
                                                </div>

                                                <div className="grid gap-3 mt-6">
                                                      <a
                                                            href={
                                                                  project.liveUrl
                                                            }
                                                            target="_blank"
                                                            className="rounded-2xl border border-white/10 bg-black px-4 py-3 hover:bg-white/5 transition-all"
                                                      >
                                                            🌐 {project.liveUrl}
                                                      </a>

                                                      <a
                                                            href={
                                                                  project.githubUrl
                                                            }
                                                            target="_blank"
                                                            className="rounded-2xl border border-white/10 bg-black px-4 py-3 hover:bg-white/5 transition-all"
                                                      >
                                                            💻{" "}
                                                            {project.githubUrl}
                                                      </a>
                                                </div>

                                                <div className="grid grid-cols-2 gap-3 mt-6">
                                                      <button
                                                            onClick={() =>
                                                                  startEdit(
                                                                        project,
                                                                  )
                                                            }
                                                            className="rounded-2xl bg-white text-black py-3 font-semibold"
                                                      >
                                                            Edit
                                                      </button>

                                                      <button
                                                            onClick={() =>
                                                                  handleDeleteProject(
                                                                        project.id,
                                                                  )
                                                            }
                                                            className="rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300 py-3"
                                                      >
                                                            Delete
                                                      </button>
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        </div>
                  </div>
            </main>
      );
}
