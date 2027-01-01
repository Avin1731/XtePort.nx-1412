"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  immediate?: boolean;
}

export function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  immediate = false,
}: FadeInProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      return;
    }

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, prefersReducedMotion]);

  const offset = 14;
  const hiddenX =
    direction === "left" ? offset : direction === "right" ? -offset : 0;
  const hiddenY =
    direction === "down" ? -offset : direction === "up" ? offset : 0;

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={
          immediate
            ? { opacity: 0, x: hiddenX, y: hiddenY }
            : false
        }
        animate={
          visible
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: hiddenX, y: hiddenY }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.48,
          delay: visible && !prefersReducedMotion ? delay : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
