"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navbar = () => {
      const links = ["Home", "About", "Projects", "Contact"];
      const [activeLink, setActiveLink] = useState("Home");
      const [isMenuOpen, setIsMenuOpen] = useState(false);

      const navbarRef = useRef<HTMLDivElement>(null);
      const logoRef = useRef<HTMLAnchorElement>(null);
      const linksRef = useRef<HTMLAnchorElement[]>([]);
      const ctaRef = useRef<HTMLAnchorElement>(null);
      const mobileMenuRef = useRef<HTMLDivElement>(null);

      // ── Initial Animation ─────────────────────────────
      useEffect(() => {
            const ctx = gsap.context(() => {
                  const tl = gsap.timeline({
                        defaults: { ease: "power3.out" },
                  });

                  tl.fromTo(
                        navbarRef.current,
                        { opacity: 0, y: -24, scale: 0.96 },
                        { opacity: 1, y: 0, scale: 1, duration: 0.6 },
                  )
                        .fromTo(
                              logoRef.current,
                              { opacity: 0, x: -10 },
                              { opacity: 1, x: 0, duration: 0.4 },
                              "-=0.35",
                        )
                        .fromTo(
                              linksRef.current,
                              { opacity: 0, y: -6 },
                              {
                                    opacity: 1,
                                    y: 0,
                                    duration: 0.4,
                                    stagger: 0.07,
                              },
                              "-=0.3",
                        )
                        .fromTo(
                              ctaRef.current,
                              { opacity: 0, x: 10 },
                              { opacity: 1, x: 0, duration: 0.4 },
                              "-=0.3",
                        );
            });

            return () => ctx.revert();
      }, []);

      // ── Mobile Menu Animation ─────────────────────────
      useEffect(() => {
            if (!mobileMenuRef.current) return;

            if (isMenuOpen) {
                  gsap.to(mobileMenuRef.current, {
                        clipPath: "circle(150% at 100% 0%)",
                        duration: 0.6,
                        ease: "power3.inOut",
                        pointerEvents: "auto",
                  });
            } else {
                  gsap.to(mobileMenuRef.current, {
                        clipPath: "circle(0% at 100% 0%)",
                        duration: 0.5,
                        ease: "power3.inOut",
                        pointerEvents: "none",
                  });
            }
      }, [isMenuOpen]);

      return (
            <>
                  {/* Navbar */}
                  <div className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-100 w-[95%] max-w-5xl">
                        <div
                              ref={navbarRef}
                              className="flex items-center justify-between px-4 md:px-6 py-2.5 rounded-full backdrop-blur-md bg-white/5 border border-white/10"
                        >
                              {/* Logo */}
                              <Link
                                    href="/"
                                    ref={logoRef}
                                    className="text-white name font-bold whitespace-nowrap"
                              >
                                    Prince Chaurasiya
                              </Link>

                              {/* Desktop Links */}
                              <div className="hidden md:flex items-center gap-7">
                                    {links.map((link, i) => (
                                          <Link
                                                href={`#${link.toLowerCase()}`}
                                                key={link}
                                                ref={(el) => {
                                                      if (el)
                                                            linksRef.current[
                                                                  i
                                                            ] = el;
                                                }}
                                                onClick={() =>
                                                      setActiveLink(link)
                                                }
                                                className={`relative text-sm transition ${
                                                      activeLink === link
                                                            ? "text-white"
                                                            : "text-white/50 hover:text-white"
                                                }`}
                                          >
                                                {link}
                                                {activeLink === link && (
                                                      <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-white/60" />
                                                )}
                                          </Link>
                                    ))}
                              </div>

                              {/* Right Side */}
                              <div className="flex items-center gap-3">
                                    {/* Desktop CTA */}
                                    <a
                                          ref={ctaRef}
                                          href="mailto:official.prince.chaurasiya@gmail.com"
                                          className="hidden sm:block px-4 bg-white/90 py-1.5 rounded-full border border-white/20 text-black text-sm transition"
                                    >
                                          Hire Me
                                    </a>

                                    {/* Mobile Toggle */}
                                    <button
                                          onClick={() =>
                                                setIsMenuOpen((prev) => !prev)
                                          }
                                          className="p-2 text-white md:hidden z-110"
                                    >
                                          {isMenuOpen ? (
                                                <X size={24} />
                                          ) : (
                                                <Menu size={24} />
                                          )}
                                    </button>
                              </div>
                        </div>
                  </div>

                  {/* Mobile Menu */}
                  <div
                        ref={mobileMenuRef}
                        style={{
                              clipPath: "circle(0% at 100% 0%)",
                              pointerEvents: "none",
                        }}
                        className="fixed inset-0 bg-black/95 backdrop-blur-xl z-90 flex flex-col items-center justify-center gap-8 md:hidden"
                  >
                        {links.map((link) => (
                              <Link
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    onClick={() => {
                                          setActiveLink(link);
                                          setIsMenuOpen(false);
                                    }}
                                    className={`text-3xl ${
                                          activeLink === link
                                                ? "text-white"
                                                : "text-white/40"
                                    }`}
                              >
                                    {link}
                              </Link>
                        ))}

                        {/* Mobile CTA */}
                        <a
                              href="mailto:official.prince.chaurasiya@gmail.com"
                              className="mt-6 px-8 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition"
                        >
                              Hire Me
                        </a>
                  </div>
            </>
      );
};

export default Navbar;
