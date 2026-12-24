import { useEffect, useState } from "react";

/**
 * Tracks which `[data-section]` element crosses the vertical centre of the
 * viewport. Returns its `data-section` id and `data-scene` value.
 */
export function useActiveSection() {
  const [active, setActive] = useState({ id: "hero", scene: "hero" });

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (!hit) return;
        const { section, scene = "hidden" } = hit.target.dataset;
        setActive((prev) => (prev.id === section ? prev : { id: section, scene }));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return active;
}
