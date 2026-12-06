"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface RobotModelProps {
  progress: MutableRefObject<number>;
}

const BASE_SCALE = 2;

// Model ka front local +X pe hai, isliye camera ki taraf lane ke liye -90°
const BASE_ROTATION = -Math.PI / 2;

// Hero mein (right side pe) angle. Live tune se -20° aaya tha.
const START_ROTATION = -Math.PI / 9;

// Scroll pe ek poora 360° chakkar + left pe camera ki taraf thoda right (+20°).
// Chakkar ulti direction mein chahiye to: -Math.PI * 2 + Math.PI / 9
// Final angle badalna ho to sirf Math.PI / 9 badlo.
const END_ROTATION = Math.PI * 2 + Math.PI / 9;

export default function RobotModel({ progress }: RobotModelProps) {
  const { scene } = useGLTF("/models/robot.glb");
  const model = useMemo(() => scene.clone(true), [scene]);

  const moveRef = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);
  const initialized = useRef(false);

  useFrame((state, delta) => {
    const group = moveRef.current;
    const floater = floatRef.current;
    if (!group || !floater) return;

    const { width, height } = state.viewport;
    const p = progress.current;
    const isMobile = width < height;

    // Hero: right side -> baad mein left side
    const startX = isMobile ? 0 : width * 0.22;
    const endX = isMobile ? 0 : -width * 0.28;

    const targetX = THREE.MathUtils.lerp(startX, endX, p);
    const targetY = isMobile ? -height * 0.22 : 0;
    const targetRotY = THREE.MathUtils.lerp(START_ROTATION, END_ROTATION, p);
    const targetScale = isMobile ? BASE_SCALE * 0.6 : BASE_SCALE;

    if (!initialized.current) {
      group.position.set(targetX, targetY, 0);
      group.rotation.y = targetRotY;
      group.scale.setScalar(targetScale);
      initialized.current = true;
    } else {
      const lambda = 4;
      group.position.x = THREE.MathUtils.damp(
        group.position.x,
        targetX,
        lambda,
        delta,
      );
      group.position.y = THREE.MathUtils.damp(
        group.position.y,
        targetY,
        lambda,
        delta,
      );
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        targetRotY,
        lambda,
        delta,
      );
      const s = THREE.MathUtils.damp(group.scale.x, targetScale, lambda, delta);
      group.scale.setScalar(s);
    }

    // Idle float (alag inner group, scroll animation se clash nahi karega)
    const t = state.clock.elapsedTime;
    floater.position.y = Math.sin(t * 1.4) * 0.08;
    floater.rotation.z = Math.sin(t * 0.9) * 0.03;
  });

  return (
    <group ref={moveRef}>
      <group ref={floatRef}>
        <primitive object={model} rotation={[0, BASE_ROTATION, 0]} />
      </group>
    </group>
  );
}

useGLTF.preload("/models/robot.glb");
