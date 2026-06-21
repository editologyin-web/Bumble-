/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ContainerScrollProps {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}

export default function ContainerScroll({ titleComponent, children }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // As we scroll, tilt from 20deg down to 0deg, scale from 0.9 to 1.0
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [15, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.92, 1]);
  const translateZ = useTransform(scrollYProgress, [0, 0.4], [-100, 0]);

  return (
    <div
      ref={containerRef}
      id="container-scroll-section"
      className="py-10 md:py-20 flex flex-col items-center justify-center relative select-none"
      style={{
        perspective: "1000px",
      }}
    >
      <div className="w-full relative z-10 text-center pb-8 md:pb-16 px-4">
        {titleComponent}
      </div>

      <motion.div
        style={{
          rotateX: rotateX,
          scale: scale,
          z: translateZ,
        }}
        className="w-full max-w-5xl mx-auto rounded-3xl border border-slate-200/80 bg-white/70 backdrop-blur-md p-2 md:p-4 shadow-2xl relative"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-3xl pointer-events-none" />
        <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-inner relative z-10">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
