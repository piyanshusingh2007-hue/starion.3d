"use client";

import { useRef } from "react";
import gsap from "gsap";

/**
 * Magnetic hover wrapper: gently attracts the element toward the cursor.
 * Returns a ref to attach and pointer handlers.
 */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    gsap.to(el, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.35)" });
  };

  return { ref, handleMouseMove, handleMouseLeave };
}