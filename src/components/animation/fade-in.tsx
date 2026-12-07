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
  // Tracks vertical resting offset when hidden: +24 below viewport, -24 above viewport
  const [hiddenY, setHiddenY] = useState(direction === "down" ? -24 : 24);

  useEffect(() => {
    if (immediate) return;

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const rect = entry.boundingClientRect;
          const isTallElement = rect.height > window.innerHeight * 0.75;

          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.06 || isTallElement)
          ) {
            // If entering from top edge (scrolling up), ensure it starts from -24
            if (rect.top < 0 && rect.bottom < window.innerHeight * 0.85) {
              setHiddenY(-24);
            }
            setVisible(true);
          } else if (!entry.isIntersecting) {
            // Exited off the top (scrolling down) -> rest at -24
            // Exited off the bottom (scrolling up) -> rest at +24
            if (rect.bottom <= 0) {
              setHiddenY(-24);
            } else {
              setHiddenY(24);
            }
            setVisible(false);
          }
        }
      },
      { threshold: [0, 0.06, 0.15] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const hiddenX =
    direction === "left" ? 24 : direction === "right" ? -24 : 0;

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={
          immediate
            ? { opacity: 0, x: hiddenX, y: direction === "down" ? -20 : 20 }
            : false
        }
        animate={
          visible
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: hiddenX, y: hiddenY }
        }
        transition={{
          duration: visible ? 0.75 : 0.55,
          delay: visible ? delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
