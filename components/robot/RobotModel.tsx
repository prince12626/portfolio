"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

// Robot ke sar ki screen (pixel) position. RobotBubble isse padhta hai.
export type HeadScreen = { x: number; y: number; visible: boolean };

interface RobotModelProps {
  // Section progress:
  // 0 = Hero, 1 = About, 2 = Skills, 3 = Projects, 4 = Contact
  progress: MutableRefObject<number>;
  // Optional: har frame robot ke sar ki screen position yaha likhi jayegi
  head?: MutableRefObject<HeadScreen>;
}

// Base model configuration
const BASE_SCALE = 2;
const BASE_ROTATION = -Math.PI / 2;

// Sar ke top se bubble kitna upar rahe (world units). Zarurat ho to badal.
const HEAD_LIFT = 0.15;

// Robot rotation at each section waypoint.
// Order: Hero -> About -> Skills -> Projects -> Contact
const ROTATIONS = [
  -Math.PI / 9, // Hero
  Math.PI * 2 + Math.PI / 9, // About
  -Math.PI / 9 + Math.PI * 4, // Skills
  Math.PI * 6 + Math.PI / 9, // Projects
  -Math.PI / 9 + Math.PI * 4, // Contact
];

const LAST_SEGMENT = ROTATIONS.length - 1;

// Maximum animation speeds.
// These prevent the robot from moving too aggressively during fast scrolling.
const MAX_ROT_SPEED = 7; // Radians per second
const MAX_MOVE_SPEED = 7; // World units per second
const MAX_SCALE_SPEED = 3;

// Smooth interpolation with a maximum movement speed limit.
// This provides natural damping without allowing sudden jumps.
const dampClamped = (
  current: number,
  target: number,
  lambda: number,
  delta: number,
  maxSpeed: number,
) => {
  const diff = target - current;
  const step = diff * (1 - Math.exp(-lambda * delta));
  const maxStep = maxSpeed * delta;

  return current + THREE.MathUtils.clamp(step, -maxStep, maxStep);
};

export default function RobotModel({ progress, head }: RobotModelProps) {
  // Load and clone the GLTF model.
  const { scene } = useGLTF("/models/robot.glb");

  // Clone + sar ka top point (model ke apne local space mei) ek baar nikaal lo.
  const { model, headLocal } = useMemo(() => {
    const m = scene.clone(true);
    m.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(m);
    const center = box.getCenter(new THREE.Vector3());

    // Box world-space mei hai, usse model ke local space mei le aao
    const local = new THREE.Vector3(center.x, box.max.y, center.z).applyMatrix4(
      new THREE.Matrix4().copy(m.matrixWorld).invert(),
    );

    return { model: m, headLocal: local };
  }, [scene]);

  // Outer group handles scroll-based movement, rotation and scaling.
  const moveRef = useRef<THREE.Group>(null);

  // Inner group handles independent idle animations.
  const floatRef = useRef<THREE.Group>(null);

  // Prevents the initial position from animating from the origin.
  const initialized = useRef(false);

  // Per-frame reuse, taaki naye objects na banein
  const tmp = useTmpVector();

  useFrame((state, delta) => {
    const group = moveRef.current;
    const floater = floatRef.current;

    if (!group || !floater) return;

    // Limit delta to prevent large animation jumps after frame drops.
    const dt = Math.min(delta, 1 / 30);

    const { width, height } = state.viewport;

    // Current section progress, clamped between first and last waypoint.
    const p = THREE.MathUtils.clamp(progress.current, 0, LAST_SEGMENT);

    // Detect portrait/mobile viewport.
    const isMobile = width < height;

    // -----------------------------------------
    // 1. ROBOT HORIZONTAL POSITIONS
    // -----------------------------------------

    // Desktop: Robot moves between left and right sides.
    // Mobile: Keep the robot horizontally centered.
    const rightX = isMobile ? 0 : width * 0.22;
    const leftX = isMobile ? 0 : -width * 0.33;

    // Skills section position.
    const skillsX = isMobile ? 0 : width * 0.22;

    // Projects section position.
    const projectsX = isMobile ? 0 : -width * 0.35;

    // Contact section position.
    // Positive X places the robot on the RIGHT side.
    const contactX = isMobile ? 0 : width * 0.22;

    // Waypoint order must match the ROTATIONS array.
    // Hero (R) -> About (L) -> Skills (R) -> Projects (L) -> Contact (R)
    const xs = [rightX, leftX, skillsX, projectsX, contactX];

    // -----------------------------------------
    // 2. SECTION PROGRESS INTERPOLATION
    // -----------------------------------------

    // Identify the current section transition.
    const seg = Math.min(Math.floor(p), LAST_SEGMENT - 1);

    // Progress within the current transition (0 to 1).
    const q = p - seg;

    // Smoothly calculate target horizontal position.
    const targetX = THREE.MathUtils.lerp(xs[seg], xs[seg + 1], q);

    // Smoothly calculate target Y rotation.
    const targetRotY = THREE.MathUtils.lerp(
      ROTATIONS[seg],
      ROTATIONS[seg + 1],
      q,
    );

    // -----------------------------------------
    // 3. VERTICAL POSITION AND SCALE
    // -----------------------------------------

    // Desktop: Center vertically.
    // Mobile: Move slightly downward and reduce model size.
    const targetY = isMobile ? -height * 0.22 : 0;

    const targetScale = isMobile ? BASE_SCALE * 0.6 : BASE_SCALE;

    // -----------------------------------------
    // 4. APPLY INITIAL POSITION / SMOOTH MOVEMENT
    // -----------------------------------------

    if (!initialized.current) {
      // Set initial values directly to avoid an unwanted entrance animation.
      group.position.set(targetX, targetY, 0);
      group.rotation.y = targetRotY;
      group.scale.setScalar(targetScale);

      initialized.current = true;
    } else {
      const lambda = 4;

      // Horizontal movement.
      group.position.x = dampClamped(
        group.position.x,
        targetX,
        lambda,
        dt,
        MAX_MOVE_SPEED,
      );

      // Vertical movement.
      group.position.y = dampClamped(
        group.position.y,
        targetY,
        lambda,
        dt,
        MAX_MOVE_SPEED,
      );

      // Rotation.
      group.rotation.y = dampClamped(
        group.rotation.y,
        targetRotY,
        lambda,
        dt,
        MAX_ROT_SPEED,
      );

      // Scaling.
      const s = dampClamped(
        group.scale.x,
        targetScale,
        lambda,
        dt,
        MAX_SCALE_SPEED,
      );

      group.scale.setScalar(s);
    }

    // -----------------------------------------
    // 5. IDLE FLOAT ANIMATION
    // -----------------------------------------

    // Independent subtle floating animation.
    // Uses the inner group so it does not interfere with scroll movement.
    const t = state.clock.elapsedTime;

    floater.position.y = Math.sin(t * 1.4) * 0.08;
    floater.rotation.z = Math.sin(t * 0.9) * 0.03;

    // -----------------------------------------
    // 6. HEAD -> SCREEN POSITION (bubble ke liye)
    // -----------------------------------------
    if (head) {
      // Latest transforms ke saath world matrix refresh (sirf parents + model)
      model.updateWorldMatrix(true, false);

      tmp.copy(headLocal).applyMatrix4(model.matrixWorld);
      tmp.y += HEAD_LIFT;
      tmp.project(state.camera);

      head.current.x = (tmp.x * 0.5 + 0.5) * state.size.width;
      head.current.y = (-tmp.y * 0.5 + 0.5) * state.size.height;
      head.current.visible = tmp.z < 1;
    }
  });

  return (
    <group ref={moveRef}>
      <group ref={floatRef}>
        <primitive object={model} rotation={[0, BASE_ROTATION, 0]} />
      </group>
    </group>
  );
}

// Ek hi Vector3 baar baar reuse karne ke liye chhota helper
function useTmpVector() {
  const ref = useRef<THREE.Vector3 | null>(null);
  if (!ref.current) ref.current = new THREE.Vector3();
  return ref.current;
}

// Preload the model to reduce loading delay.
useGLTF.preload("/models/robot.glb");
