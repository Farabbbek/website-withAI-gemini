"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/layout/section-container";
import { ArrowRight, BookOpen } from "lucide-react";

function ParticleGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const particles: {
      x: number; y: number; z: number;
      originX: number; originY: number; originZ: number;
      px?: number; py?: number; scale?: number;
    }[] = [];
    const numParticles = 250;
    const nodeRgb = "155, 232, 93";
    const lineRgb = "103, 222, 201";

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        width = rect.width;
        height = rect.height;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const radius = Math.min(width, height) * 0.4;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    
    for (let i = 0; i < numParticles; i++) {
      const theta = 2 * Math.PI * i / goldenRatio;
      const phi = Math.acos(1 - 2 * (i + 0.5) / numParticles);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      particles.push({ x, y, z, originX: x, originY: y, originZ: z });
    }

    let angleX = 0;
    let angleY = 0;
    let isDragging = false;
    let previousTouch = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      previousTouch = { x: e.clientX, y: e.clientY };
      canvas.style.cursor = "grabbing";
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousTouch.x;
      const deltaY = e.clientY - previousTouch.y;
      velocity.x = deltaX * 0.005;
      velocity.y = deltaY * 0.005;
      previousTouch = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDragging = false;
      canvas.style.cursor = "grab";
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    canvas.style.cursor = "grab";
    canvas.style.touchAction = "none";

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      
      if (isDragging) {
        angleX += velocity.y;
        angleY += velocity.x;
        velocity.x *= 0.8;
        velocity.y *= 0.8;
      } else {
        angleX += 0.0015 + velocity.y;
        angleY += 0.0025 + velocity.x;
        velocity.x *= 0.95;
        velocity.y *= 0.95;
      }

      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];
        
        const currentRadius = Math.min(width, height) * 0.4;
        const scaleFactor = currentRadius / radius;
        
        const ox = p.originX * scaleFactor;
        const oy = p.originY * scaleFactor;
        const oz = p.originZ * scaleFactor;

        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const x1 = ox * cosY - oz * sinY;
        const z1 = oz * cosY + ox * sinY;

        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const y2 = oy * cosX - z1 * sinX;
        const z2 = z1 * cosX + oy * sinX;

        p.x = x1;
        p.y = y2;
        p.z = z2;
        
        const perspective = currentRadius * 2.5; 
        const scale = perspective / (perspective + z2);
        p.px = cx + x1 * scale;
        p.py = cy + y2 * scale;
        p.scale = scale;

        if (scale > 0) {
          ctx!.beginPath();
          ctx!.arc(p.px, p.py, 1.2 * scale, 0, 2 * Math.PI);
          ctx!.fillStyle = `rgba(${nodeRgb}, ${Math.max(0.14, (scale - 0.5) * 1.7)})`;
          ctx!.fill();
        }
      }

      ctx!.lineWidth = 0.5;
      const currentRadius = Math.min(width, height) * 0.4;
      const connectDistance = currentRadius * 0.45;

      for (let i = 0; i < numParticles; i++) {
        for (let j = i + 1; j < numParticles; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dz = p1.z - p2.z;
          const distSq = dx*dx + dy*dy + dz*dz;
          
          if (distSq < connectDistance * connectDistance) {
            const dist = Math.sqrt(distSq);
            ctx!.beginPath();
            ctx!.moveTo(p1.px, p1.py);
            ctx!.lineTo(p2.px, p2.py);
            
            const zAvg = (p1.z + p2.z) / 2;
            const depthAlpha = Math.max(0, 1 - (zAvg / currentRadius));
            const alpha = (1 - dist / connectDistance) * depthAlpha;
            
            if (alpha > 0.05) {
              ctx!.strokeStyle = `rgba(${lineRgb}, ${alpha * 0.26})`;
              ctx!.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <div className="relative w-full aspect-square flex items-center justify-center -translate-y-8 lg:translate-y-0 group">
      <div className="absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[100px] opacity-80 transition-opacity duration-700 group-hover:opacity-100 mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-lime)]/20 blur-[64px] opacity-70 transition-opacity duration-700 group-hover:opacity-90 mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-lime-soft)]/45 blur-[24px] opacity-70 transition-transform duration-700 group-hover:scale-110 mix-blend-screen animate-pulse" />
      <div className="absolute top-1/2 left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/85 blur-[4px] opacity-75 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-100 mix-blend-screen" />
      
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-10 h-full w-full drop-shadow-[0_0_18px_rgba(103,222,201,0.12)]"
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-[var(--bg)] font-sans lg:min-h-screen">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 12% 8%, rgba(138, 183, 255, 0.18), transparent 30%), radial-gradient(circle at 80% 24%, rgba(103, 222, 201, 0.16), transparent 26%), linear-gradient(180deg, rgba(18, 25, 37, 0.96) 0%, rgba(11, 16, 24, 1) 72%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_68%_68%_at_50%_50%,#000_12%,transparent_100%)] opacity-40" />
      
      <SectionContainer className="relative z-30 py-20 lg:py-0 w-full">
        <div className="absolute bottom-4 left-8 hidden flex-col gap-1 font-mono text-xs font-bold tracking-widest text-[var(--accent-lime)]/80 lg:flex">
          <span className="text-[10px] uppercase tracking-widest text-white/35">Vector Coords</span>
          0.71.0.63.00
        </div>

        <div className="grid items-center gap-8 lg:gap-16 lg:grid-cols-[1fr_1fr] w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-start"
          >
            <div className="mb-6 flex items-center gap-3 font-mono text-xs font-bold tracking-widest text-[var(--accent-lime)] md:mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-lime)] opacity-60"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-lime)]"></span>
              </span>
              STATUS: OPERATIONAL
            </div>

            <h1 className="text-6xl font-black leading-[1.05] tracking-tight text-[var(--text)] md:text-7xl lg:text-[84px]">
              Aetheris, <br />
              <span className="font-black italic text-[var(--accent-lime)] drop-shadow-[0_0_18px_rgba(155,232,93,0.18)]">
                Automated.
              </span>
            </h1>
            
            <p className="mt-6 max-w-[480px] text-base font-medium leading-relaxed text-[var(--text-muted)] md:mt-8 md:text-lg">
              Stop struggling with manual workflows. Aetheris is the visual interface that gives your AI super memory, plug-and-play skills, and a unified GUI.
            </p>

            <div className="mt-10 mb-8 border-l-2 border-[color:rgba(155,232,93,0.34)] py-1 pl-3 font-mono text-[11px] font-bold tracking-widest text-[color:rgba(155,232,93,0.82)] md:pl-4 md:text-xs">
              &gt; CLICK THE CORE TO INITIALIZE SEQUENCE_
            </div>

            <div className="flex flex-wrap gap-4 w-full sm:w-auto">
              <Button href="/demo" className="w-full rounded-full bg-[var(--text)] px-6 py-6 text-[13px] font-bold text-[#09111a] transition-all hover:bg-white hover:shadow-[0_10px_26px_rgba(243,246,251,0.18)] sm:w-auto md:px-8 md:text-sm">
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button href="/contact" variant="outline" className="w-full rounded-full border-[color:rgba(214,223,235,0.16)] bg-white/[0.03] px-6 py-6 text-[13px] font-medium text-[var(--text)] transition-all hover:border-[color:rgba(214,223,235,0.26)] hover:bg-white/[0.07] hover:text-white focus:ring-0 sm:w-auto md:px-8 md:text-sm">
                View Documentation <BookOpen className="ml-2 h-4 w-4 text-white/55" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative cursor-pointer w-full max-w-[500px] lg:max-w-none mx-auto"
          >
            <ParticleGlobe />
          </motion.div>
        </div>
        
        <div className="mt-12 flex flex-col items-center gap-1 font-mono text-[10px] font-bold tracking-widest text-[var(--accent-lime)]/80 lg:hidden">
          <span className="text-[9px] uppercase tracking-widest text-white/35">Vector Coords</span>
          0.71.0.63.00
        </div>
      </SectionContainer>
      
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/80 to-transparent" />
    </section>
  );
}
