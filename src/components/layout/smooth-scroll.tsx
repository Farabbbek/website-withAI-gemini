"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const prevBodyHeight = document.body.style.height;
    const prevOverflow = document.body.style.overflow;

    let currentY = window.scrollY;
    let targetY = window.scrollY;

    const setY = gsap.quickSetter(content, "y", "px");

    const updateHeight = () => {
      document.body.style.height = `${content.getBoundingClientRect().height}px`;
      ScrollTrigger.refresh();
    };

    const onScroll = () => {
      targetY = window.scrollY;
    };

    gsap.set(viewport, {
      position: "fixed",
      inset: 0,
      overflow: "hidden",
      width: "100%",
      height: "100%",
    });

    gsap.set(content, {
      willChange: "transform",
    });

    updateHeight();
    onScroll();

    const ease = 0.095;
    const tick = () => {
      currentY += (targetY - currentY) * ease;
      if (Math.abs(targetY - currentY) < 0.1) {
        currentY = targetY;
      }
      setY(-currentY);
      ScrollTrigger.update();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateHeight);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateHeight);
      document.body.style.height = prevBodyHeight;
      document.body.style.overflow = prevOverflow;
      gsap.set(viewport, { clearProps: "all" });
      gsap.set(content, { clearProps: "all" });
      setY(0);
      window.scrollTo(0, targetY);
    };
  }, []);

  return (
    <div ref={viewportRef}>
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
