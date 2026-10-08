"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function NotFound() {
      const containerRef = useRef<HTMLDivElement>(null);

      useEffect(() => {
            const ctx = gsap.context(() => {
                  gsap.from(".fade-up", {
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "power3.out",
                  });

                  gsap.from(".line", {
                        scaleX: 0,
                        duration: 0.6,
                        delay: 0.4,
                        ease: "power2.out",
                        transformOrigin: "center",
                  });
            }, containerRef);

            return () => ctx.revert();
      }, []);

      return (
            <main
                  ref={containerRef}
                  className="min-h-screen bg-black text-white flex flex-col items-center justify-center text-center px-6 font-mono"
            >
                  {/* 404 */}
                  <h1 className="fade-up text-[6rem] md:text-[8rem] font-bold tracking-tight">
                        404
                  </h1>

                  {/* Line */}
                  <div className="line w-24 h-[2px] bg-gray-500 my-4" />

                  {/* Text */}
                  <h2 className="fade-up text-lg md:text-xl text-gray-300">
                        Page not found
                  </h2>

                  <p className="fade-up text-sm text-gray-500 mt-2 max-w-sm">
                        The page you’re looking for doesn’t exist or has been
                        moved.
                  </p>

                  {/* CTA */}
                  <Link
                        href="/"
                        className="fade-up mt-6 px-6 py-2 border border-gray-600 text-sm uppercase tracking-wider hover:bg-white hover:text-black transition"
                  >
                        Go Home
                  </Link>
            </main>
      );
}
