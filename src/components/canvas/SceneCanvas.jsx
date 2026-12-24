import { PerformanceMonitor, useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Component, Suspense, useEffect, useState } from "react";
import { Scene } from "./Scene";

class SceneErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    this.props.onError?.(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function LoadingIndicator({ isDesktop }) {
  const { progress, active } = useProgress();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active && progress === 100) {
      const timer = setTimeout(() => setDone(true), 400);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [active, progress]);

  if (done) return null;

  return (
    <div
      className={`absolute flex flex-col items-center gap-3 transition-opacity duration-500 ${
        progress === 100 ? "opacity-0" : "opacity-100"
      } ${isDesktop ? "right-[24%] top-1/2 -translate-y-1/2 translate-x-1/2" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"}`}
      role="status"
      aria-live="polite"
    >
      <span className="eyebrow">Loading studio · {Math.round(progress)}%</span>
      <span className="block h-px w-40 overflow-hidden bg-line">
        <span className="block h-full bg-ink transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </span>
    </div>
  );
}

export default function SceneCanvas({ mode, isDesktop, reducedMotion, pointer, onError }) {
  const visible = isDesktop ? mode !== "hidden" : mode === "hero";
  const [running, setRunning] = useState(visible);
  const native = window.devicePixelRatio || 1;
  // Desktop supersamples 1× displays for crisp avatar detail; phones stay capped for battery.
  const [dpr, setDpr] = useState(() => (isDesktop ? Math.min(Math.max(native, 1.5), 2) : Math.min(native, 1.5)));

  useEffect(() => {
    if (visible) {
      setRunning(true);
      return undefined;
    }
    // Let the fade-out finish before the render loop stops.
    const timer = setTimeout(() => setRunning(false), 800);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <div className={`scene-layer ${visible ? "" : "is-hidden"}`} aria-hidden="true">
      <SceneErrorBoundary onError={onError}>
        <Canvas
          dpr={dpr}
          frameloop={running ? "always" : "never"}
          camera={{ position: [0, 3, 10], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ pointerEvents: "none" }}
        >
          {/* Step down once and stay there: every DPR change reallocates the framebuffer and stalls a frame. */}
          <PerformanceMonitor onDecline={() => setDpr(Math.min(native, 1.25))} />
          <Suspense fallback={null}>
            <Scene mode={mode} isDesktop={isDesktop} reducedMotion={reducedMotion} pointer={pointer} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
      <LoadingIndicator isDesktop={isDesktop} />
    </div>
  );
}
