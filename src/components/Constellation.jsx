"use client";
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; // lightweight bundle

export default function ConstellationBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine); // load constellation-compatible features
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 -z-10"
      options={{
        background: { color: "transparent" },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
            resize: true,
          },
          modes: {
            grab: { distance: 180 }, // stronger grab effect
          },
        },
        particles: {
          number: { value: 120, density: { enable: true, area: 800 } }, // more particles
          color: { value: "#ffffff" },
          links: {
            color: "#ff00ff", // neon pink
            distance: 180,
            enable: true,
            opacity: 0.6, // brighter links
            width: 1.5,   // slightly thicker
          },
          move: {
            enable: true,
            speed: 1.2, // a little faster
            outModes: { default: "bounce" },
          },
          size: { value: { min: 1, max: 3 } },
          opacity: { value: 0.7 }, // brighter dots
        },
        detectRetina: true,
      }}
    />
  );
}
