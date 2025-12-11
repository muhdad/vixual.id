"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import React from "react";

export default function Hero() {
  const xPct = useMotionValue(0.5);
  const yPct = useMotionValue(0.5);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    xPct.set(x / width);
    yPct.set(y / height);
  };

  const xMove = useTransform(xPct, [0, 1], [-20, 20]);
  const yMove = useTransform(yPct, [0, 1], [-20, 20]);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 relative overflow-hidden bg-vixual-yellow"
    >
      <div className="container mx-auto relative">
        <motion.div style={{ x: xMove, y: yMove }} className="relative z-10">
          <div className="font-bold leading-[0.85] tracking-tight pointer-events-none select-none">
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] text-vixual-red">
              Your creative,
            </h1>
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] text-vixual-red">
              Visual <span className="text-outline">Solution.</span>
            </h1>
          </div>
          <motion.div
            className="absolute inset-0 font-bold leading-[0.85] tracking-tight pointer-events-none select-none text-vixual-red"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 0.5,
            }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-[9rem]">
              Your creative,
            </h1>
            <h1 className="text-6xl md:text-8xl lg:text-[9rem]">
              Visual <span>Solution.</span>
            </h1>
          </motion.div>
        </motion.div>

        {/* SUBTEXT (Diam di tempat) */}
        <div className="flex flex-col md:flex-row justify-between items-end mt-16 md:mt-24 w-full relative z-0">
          <p className="max-w-md text-sm md:text-base font-medium text-vixual-dark leading-relaxed">
            Vixual is a trusted creative agency that offers complete services
            ranging from branding, graphic design, video production, to digital
            marketing. Realize your creative vision with us!
          </p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="hidden md:flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-vixual-dark"
          >
            <span>Scroll to Explore</span>
            <div className="w-12 h-px bg-vixual-text-vixual-dark"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
