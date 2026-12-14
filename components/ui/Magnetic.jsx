"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function Magnetic({
  children,
  className = "",
  strength = 8,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-strength, Math.min(strength, (x / rect.width) * strength * 2)),
      y: Math.max(-strength, Math.min(strength, (y / rect.height) * strength * 2)),
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <span
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={`inline-flex ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s ease-out",
        willChange: "transform",
      }}
    >
      {children}
    </span>
  );
}
