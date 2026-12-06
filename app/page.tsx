"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import About from "@/components/About";
import LineWaves from "@/components/bg";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Navbar from "@/components/Navbar";
import RobotScene from "@/components/robot/RobotScene";

gsap.registerPlugin(ScrollTrigger);

const Page = () => {
  // 0 = hero ke top pe, 1 = hero khatam. Robot isse apni position nikalta hai.
  const progress = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
      lenis.destroy();
      gsap.ticker.remove(raf);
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

      {/* Robot ab content ke upar (z-30), click ke liye transparent */}
      <div className="fixed inset-0 z-30 pointer-events-none">
        <RobotScene progress={progress} />
      </div>
    </>
  );
};

export default Page;
