"use client";

import { motion } from "framer-motion";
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
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const isTallElement =
            entry.boundingClientRect.height > window.innerHeight * 0.75;

          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.06 || isTallElement)
          ) {
            setVisible(true);
          } else if (!entry.isIntersecting) {
            setVisible(false);
          }
        }
      },
      { threshold: [0, 0.06, 0.15] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const offset = {
    up: { y: 14, x: 0 },
    down: { y: -14, x: 0 },
    left: { x: 14, y: 0 },
    right: { x: -14, y: 0 },
  }[direction];

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={
          immediate ? { opacity: 0, x: offset.x, y: offset.y } : false
        }
        animate={
          visible
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: offset.x, y: offset.y }
        }
        transition={{
          duration: 0.45,
          delay: visible ? delay : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
