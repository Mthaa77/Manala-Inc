"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const Cinematic3DScene = dynamic(
  () => import("@/components/three/cinematic-scene").then((m) => m.Cinematic3DScene),
  {
    ssr: false,
    loading: () => <SceneFallback />,
  }
);

function SceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border border-forest/20 animate-pulse" />
        <div className="absolute inset-4 rounded-full border border-brass/20" />
      </div>
    </div>
  );
}

function StaticScene() {
  // Elegant static fallback for reduced motion / mobile
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-72 h-72 md:w-96 md:h-96">
        {/* Charcoal monolith */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-48 md:w-20 md:h-64 bg-gradient-to-b from-charcoal to-charcoal/80 rounded-sm shadow-2xl" />
        {/* Forest glass overlay */}
        <div className="absolute left-[58%] top-[40%] w-3 h-40 md:h-52 bg-forest/40 backdrop-blur-md rounded-sm rotate-3 shadow-xl" />
        {/* Ivory slab */}
        <div className="absolute left-[28%] top-[45%] w-3 h-32 md:h-40 bg-ivory-warm rounded-sm -rotate-2 shadow-lg" />
        {/* Brass ring */}
        <div className="absolute right-[20%] top-[18%] w-20 h-20 md:w-28 md:h-28 rounded-full border-[3px] border-brass/70 rotate-12" />
        {/* Stone sphere */}
        <div className="absolute right-[28%] bottom-[16%] w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-stone to-stone/70 shadow-lg" />
        {/* Brass plate */}
        <div className="absolute left-[30%] bottom-[20%] w-12 h-2 md:w-16 md:h-2.5 bg-brass rounded-full rotate-12 shadow-md" />
      </div>
    </div>
  );
}

export function HeroScene() {
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Show static fallback for reduced motion or very small screens
  if (mounted && (reduce || (isMobile && false))) {
    return <StaticScene />;
  }

  return (
    <div className="relative w-full h-full">
      <Cinematic3DScene className="absolute inset-0" />
    </div>
  );
}
