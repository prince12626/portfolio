"use client";
import { useEffect } from "react";
import About from "@/components/About";
import LineWaves from "@/components/bg";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";

gsap.registerPlugin(ScrollTrigger);

const page = () => {
      useEffect(() => {
            const lenis = new Lenis({
                  duration: 1.2,
                  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                  smoothWheel: true,
                  touchMultiplier: 2,
            });

            lenis.on("scroll", ScrollTrigger.update);

            gsap.ticker.add((time) => {
                  lenis.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);

            return () => {
                  lenis.destroy();
            };
      }, []);

      return (
            <>
                  <LineWaves />
                  <div className="fixed inset-0 bg-black/60 z-10" />
                  <div className="relative z-20">
                        <Navbar />
                        <Hero />
                        <About />
                        <Skills />
                        <Projects />
                        <Contact />
                  </div>
            </>
      );
};

export default page;
