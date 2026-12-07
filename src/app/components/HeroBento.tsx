
import { useEffect, useRef } from "react";
import BentoGrid from "@/imports/BentoGridVerticalScrollHeroBanner";

const GRID_WIDTH = 5000;

export default function HeroBento() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const updateScale = () => {
      const scale = container.clientWidth / GRID_WIDTH;

      container.style.setProperty("--bento-scale", String(scale));
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "#e1e6d8",
      }}
    >
      <div className="hero-bento-track">
        <div className="hero-bento-copy">
          <BentoGrid />
        </div>

        <div className="hero-bento-copy">
          <BentoGrid />
        </div>
      </div>
    </div>
  );
}
