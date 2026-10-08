"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Custom SVG Icons Data ────────────────────────────
const socials = [
      {
            id: "github",
            label: "GitHub",
            handle: "@Prince12626",
            href: "https://github.com/Prince12626",
            hoverClass: "hover:border-white/40 hover:bg-white/10",
            iconColor: "group-hover:text-white",
            svg: (
                  <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 496 512"
                        height="20"
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                  >
                        <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.5 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5.7 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-.7zm-4.1-17.1c-1.3 1-1.3 3.3.3 5.2 1.6 2 4.3 2.6 5.6 1.6 1.3-1 1.3-3.3-.3-5.2-1.6-2-4.3-2.6-5.6-1.6z"></path>
                  </svg>
            ),
      },
      {
            id: "linkedin",
            label: "LinkedIn",
            handle: "merndev-prince-chaurasiya",
            href: "https://www.linkedin.com/in/merndev-prince-chaurasiya/",
            hoverClass: "hover:border-blue-500/40 hover:bg-blue-500/5",
            iconColor: "group-hover:text-[#0077B5]",
            svg: (
                  <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 448 512"
                        height="20"
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                  >
                        <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                  </svg>
            ),
      },
      {
            id: "instagram",
            label: "Instagram",
            handle: "@devprincechaurasiyaa",
            href: "https://www.instagram.com/devprincechaurasiyaa/",
            hoverClass: "hover:border-pink-500/40 hover:bg-pink-500/5",
            iconColor: "group-hover:text-[#E4405F]",
            svg: (
                  <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 448 512"
                        height="20"
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                  >
                        <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                  </svg>
            ),
      },
      {
            id: "whatsapp",
            label: "WhatsApp",
            handle: "Chat with me",
            href: "https://wa.me/917982783567",
            hoverClass: "hover:border-green-500/40 hover:bg-green-500/5",
            iconColor: "group-hover:text-[#25D366]",
            svg: (
                  <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 448 512"
                        height="20"
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                  >
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.1-3.2-5.5-.3-8.5 2.4-11.2 2.5-2.4 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.3 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.5 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
                  </svg>
            ),
      },
];

const Contact = () => {
      const sectionRef = useRef<HTMLDivElement>(null);
      const headingRef = useRef<HTMLDivElement>(null);
      const leftRef = useRef<HTMLDivElement>(null);
      const rightRef = useRef<HTMLDivElement>(null);
      const socialsRef = useRef<HTMLDivElement>(null);

      const [form, setForm] = useState({ name: "", email: "", message: "" });
      const [sending, setSending] = useState(false);
      const [sent, setSent] = useState(false);

      // ── Animations ─────────────────────────────────────
      useEffect(() => {
            const ctx = gsap.context(() => {
                  // Heading and Columns animation
                  gsap.fromTo(
                        [headingRef.current, leftRef.current, rightRef.current],
                        { opacity: 0, y: 30 },
                        {
                              opacity: 1,
                              y: 0,
                              duration: 1,
                              stagger: 0.15,
                              ease: "power3.out",
                              scrollTrigger: {
                                    trigger: sectionRef.current,
                                    start: "top 80%",
                              },
                        },
                  );

                  if (socialsRef.current) {
                        gsap.fromTo(
                              socialsRef.current.children,
                              { opacity: 0, x: 20 },
                              {
                                    opacity: 1,
                                    x: 0,
                                    duration: 0.8,
                                    stagger: 0.1,
                                    ease: "power2.out",
                                    scrollTrigger: {
                                          trigger: socialsRef.current,
                                          start: "top 85%",
                                    },
                              },
                        );
                  }
            }, sectionRef);

            return () => ctx.revert();
      }, []);

      const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();
            setSending(true);
            setSent(false);

            try {
                  const res = await fetch("/api/contact", {
                        method: "POST",
                        headers: {
                              "Content-Type": "application/json",
                        },
                        body: JSON.stringify(form),
                  });

                  const data = await res.json();

                  if (!res.ok) {
                        throw new Error(data.error || "Something went wrong");
                  }

                  setSent(true);
                  setForm({ name: "", email: "", message: "" });
            } catch (err: any) {
                  console.error(err.message);
                  alert(err.message); // optional: toast use kar sakta hai
            } finally {
                  setSending(false);
            }
      };

      return (
            <section
                  ref={sectionRef}
                  id="contact"
                  className="min-h-screen bg-black text-white px-6 py-28 selection:bg-white selection:text-black"
            >
                  <div className="max-w-5xl mx-auto">
                        <div ref={headingRef} className="mb-16">
                              <p className="text-xs tracking-[0.4em] text-white/30 uppercase mb-3">
                                    Availability: Open for projects
                              </p>
                              <h2 className="text-5xl heading md:text-7xl font-bold tracking-tighter">
                                    Let's build <br /> something{" "}
                                    <span className="text-white/50 italic">
                                          great.
                                    </span>
                              </h2>
                        </div>

                        <div className="grid md:grid-cols-5 gap-12">
                              {/* Contact Form */}
                              <div ref={leftRef} className="md:col-span-3">
                                    <form
                                          onSubmit={handleSubmit}
                                          className="space-y-6"
                                    >
                                          <div className="grid grid-cols-2 gap-4">
                                                <input
                                                      type="text"
                                                      placeholder="Name"
                                                      name="name"
                                                      value={form.name}
                                                      onChange={(e) =>
                                                            setForm({
                                                                  ...form,
                                                                  name: e.target
                                                                        .value,
                                                            })
                                                      }
                                                      className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-lg"
                                                      required
                                                />
                                                <input
                                                      type="email"
                                                      placeholder="Email"
                                                      name="email"
                                                      value={form.email}
                                                      onChange={(e) =>
                                                            setForm({
                                                                  ...form,
                                                                  email: e
                                                                        .target
                                                                        .value,
                                                            })
                                                      }
                                                      className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-lg"
                                                      required
                                                />
                                          </div>
                                          <textarea
                                                placeholder="How can I help?"
                                                rows={4}
                                                name="message"
                                                value={form.message}
                                                onChange={(e) =>
                                                      setForm({
                                                            ...form,
                                                            message: e.target
                                                                  .value,
                                                      })
                                                }
                                                className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-lg resize-none"
                                                required
                                          />
                                          <button
                                                type="submit"
                                                disabled={sending}
                                                className="group flex items-center gap-2 text-xl font-medium pt-4 hover:gap-4 transition-all"
                                          >
                                                {sending
                                                      ? "Sending..."
                                                      : sent
                                                        ? "Message Sent!"
                                                        : "Send Message"}
                                                {!sent && (
                                                      <span className="group-hover:translate-x-1 transition-transform">
                                                            →
                                                      </span>
                                                )}
                                          </button>
                                    </form>
                              </div>

                              {/* Social Links Side */}
                              <div
                                    ref={rightRef}
                                    className="md:col-span-2 space-y-8"
                              >
                                    <div>
                                          <h4 className="text-xs uppercase tracking-widest text-white/30 mb-6">
                                                Socials
                                          </h4>
                                          <div
                                                ref={socialsRef}
                                                className="grid gap-3"
                                          >
                                                {socials.map((s) => (
                                                      <a
                                                            key={s.id}
                                                            href={s.href}
                                                            target="_blank"
                                                            className={`group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/2 transition-all duration-300 ${s.hoverClass}`}
                                                      >
                                                            <div className="flex items-center gap-4">
                                                                  <div
                                                                        className={`text-white/30 transition-colors duration-500 ${s.iconColor}`}
                                                                  >
                                                                        {s.svg}
                                                                  </div>
                                                                  <span className="text-sm font-medium tracking-wide">
                                                                        {
                                                                              s.label
                                                                        }
                                                                  </span>
                                                            </div>
                                                            <svg
                                                                  className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                                                                  width="12"
                                                                  height="12"
                                                                  viewBox="0 0 12 12"
                                                                  fill="none"
                                                                  xmlns="http://www.w3.org/2000/svg"
                                                            >
                                                                  <path
                                                                        d="M1 11L11 1M11 1H1M11 1V11"
                                                                        stroke="currentColor"
                                                                        strokeWidth="2"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                  />
                                                            </svg>
                                                      </a>
                                                ))}
                                          </div>
                                    </div>

                                    <div className="pt-4">
                                          <h4 className="text-xs uppercase tracking-widest text-white/30 mb-2">
                                                Direct
                                          </h4>
                                          <a
                                                href="mailto:hello@princechaurasiya.in"
                                                className="text-lg hover:text-white/60 transition-colors"
                                          >
                                               hello@princechaurasiya.in
                                          </a>
                                    </div>
                              </div>
                        </div>
                  </div>
            </section>
      );
};

export default Contact;
