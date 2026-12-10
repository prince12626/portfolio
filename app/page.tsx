"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Snap from "lenis/snap";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import About from "@/components/About";
import LineWaves from "@/components/bg";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Navbar2 from "@/components/Navbar2";
import RobotScene from "@/components/robot/RobotScene";
import RobotBubble from "@/components/RobotBubble";
import type { HeadScreen } from "@/components/robot/RobotModel";

gsap.registerPlugin(ScrollTrigger);

const Page = () => {
  // 0 = hero top, 1 = About (left), 2 = Skills (right). Robot isse apni position nikalta hai.
  const progress = useRef(0);

  // Robot ke sar ki screen position (RobotModel likhta hai, RobotBubble padhta hai)
  const head = useRef<HeadScreen>({ x: 0, y: 0, visible: false });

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

    // Soft snap: sirf section ke start pe, aur sirf jab bilkul paas ho
    const snap = new Snap(lenis, {
      type: "proximity",
      distanceThreshold: "13%",
      duration: 0.8,
      debounce: 180,
    });
    const sections = Array.from(document.querySelectorAll("section"));
    snap.addElements(sections, { align: ["start"] });

    // Har section ka alag segment (0→1). Sab jod ke 0→4 banta hai:
    // 0 Hero (right), 1 About (left), 2 Skills (right), 3 Projects (left), 4 Contact (right)
    const segmentIds = ["#home", "#about", "#skills", "#projects", "#contact"];
    const segmentP = segmentIds.map(() => 0);
    const update = () => {
      progress.current = segmentP.reduce((sum, v) => sum + v, 0);
    };

    const segmentTriggers = segmentIds.map((id, i) =>
      ScrollTrigger.create({
        trigger: id,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          segmentP[i] = self.progress;
          update();
        },
        onRefresh: (self) => {
          segmentP[i] = self.progress;
          update();
        },
      }),
    );

    return () => {
      segmentTriggers.forEach((t) => t.kill());
      snap.destroy();
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return (
    <>
      <LineWaves />

      <div className="fixed inset-0 bg-black/60 z-10" />

      <div className="relative z-20">
        <Navbar2 />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      {/* Robot content ke upar (z-30), click ke liye transparent */}
      <div className="fixed inset-0 z-30 pointer-events-none">
        <RobotScene progress={progress} head={head} />
      </div>

      {/* Robot ke sar ke upar thought bubble (z-30, pointer-events-none khud component mei hai) */}
      <RobotBubble head={head} />
    </>
  );
};

export default Page;
