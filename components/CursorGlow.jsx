"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const springX = useSpring(x, { stiffness: 90, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 90, damping: 22, mass: 0.6 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnabled(finePointer.matches && desktop.matches);
    update();
    finePointer.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled || reduceMotion) return;
    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, reduceMotion, x, y]);

  if (!enabled || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed -left-[17rem] -top-[17rem] -z-10 h-[34rem] w-[34rem] rounded-full"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
        background:
          "radial-gradient(circle, rgba(99,102,241,0.14) 0%, rgba(34,211,238,0.07) 38%, transparent 68%)",
      }}
    />
  );
}
