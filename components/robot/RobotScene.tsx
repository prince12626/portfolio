"use client";

import { MutableRefObject, Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import RobotModel, { type HeadScreen } from "./RobotModel";

interface RobotSceneProps {
  progress: MutableRefObject<number>;
  head?: MutableRefObject<HeadScreen>;
}

export default function RobotScene({ progress, head }: RobotSceneProps) {
  return (
    <Canvas
      style={{ pointerEvents: "none" }}
      camera={{
        position: [0, 1, 5],
        fov: 40,
      }}
      dpr={[1, 2]}
      gl={{
        alpha: true,
        antialias: true,
      }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight position={[5, 5, 5]} intensity={2} />

      <directionalLight position={[-5, 2, -3]} intensity={1} />

      <Suspense fallback={null}>
        <RobotModel progress={progress} head={head} />
      </Suspense>
    </Canvas>
  );
}
