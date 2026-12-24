import { MotionConfig, useReducedMotion } from "framer-motion";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Header } from "./components/layout/Header";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Education } from "./components/sections/Education";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { useActiveSection } from "./hooks/useActiveSection";
import { useMediaQuery } from "./hooks/useMediaQuery";

const SceneCanvas = lazy(() => import("./components/canvas/SceneCanvas"));

function canRender3D() {
  if (navigator.connection?.saveData) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function StaticStudio() {
  return (
    <div className="scene-layer" aria-hidden="true">
      <img
        src="/images/studio.webp"
        alt=""
        width={1200}
        height={910}
        className="absolute left-1/2 top-1/2 h-auto max-h-[92%] w-auto max-w-[88%] -translate-x-1/2 -translate-y-1/2 object-contain lg:left-[71%] lg:max-h-none lg:w-[38vw] lg:max-w-[44rem]"
      />
    </div>
  );
}

export default function App() {
  const { id: activeId, scene } = useActiveSection();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotion();
  const [use3D, setUse3D] = useState(() => canRender3D());
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Header activeId={activeId} />

      {use3D ? (
        <Suspense fallback={null}>
          <SceneCanvas
            mode={scene}
            isDesktop={isDesktop}
            reducedMotion={Boolean(reducedMotion)}
            pointer={pointer}
            onError={() => setUse3D(false)}
          />
        </Suspense>
      ) : (
        scene === "hero" && <StaticStudio />
      )}

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </MotionConfig>
  );
}
