"use client";

import { motion } from "motion/react";

interface Particle {
  x: number;
  y: number;
  size: number;
  dur: number;
  del: number;
  op: number;
  scaleExtra: number;
  color: string;
}

const COLORS = ["bg-accent", "bg-accent/60", "bg-amber-200", "bg-white"];

const PARTICLES: Particle[] = [
  { x: 12, y: 85, size: 6, dur: 10, del: 0, op: 0.1, scaleExtra: 0, color: COLORS[0] },
  { x: 30, y: 90, size: 10, dur: 14, del: 2, op: 0.08, scaleExtra: 1, color: COLORS[1] },
  { x: 50, y: 80, size: 4, dur: 12, del: 4, op: 0.12, scaleExtra: 2, color: COLORS[2] },
  { x: 70, y: 95, size: 14, dur: 16, del: 1, op: 0.06, scaleExtra: 0, color: COLORS[0] },
  { x: 85, y: 82, size: 8, dur: 11, del: 3, op: 0.1, scaleExtra: 1, color: COLORS[3] },
  { x: 20, y: 78, size: 12, dur: 18, del: 5, op: 0.07, scaleExtra: 2, color: COLORS[1] },
  { x: 40, y: 92, size: 5, dur: 9, del: 0, op: 0.15, scaleExtra: 0, color: COLORS[0] },
  { x: 60, y: 88, size: 16, dur: 15, del: 6, op: 0.05, scaleExtra: 1, color: COLORS[2] },
  { x: 75, y: 75, size: 7, dur: 13, del: 2, op: 0.11, scaleExtra: 2, color: COLORS[3] },
  { x: 90, y: 93, size: 9, dur: 17, del: 4, op: 0.09, scaleExtra: 0, color: COLORS[0] },
  { x: 8, y: 95, size: 11, dur: 20, del: 7, op: 0.06, scaleExtra: 1, color: COLORS[1] },
  { x: 45, y: 76, size: 13, dur: 8, del: 1, op: 0.08, scaleExtra: 2, color: COLORS[2] },
  { x: 55, y: 98, size: 5, dur: 12, del: 3, op: 0.13, scaleExtra: 0, color: COLORS[0] },
  { x: 82, y: 88, size: 15, dur: 14, del: 5, op: 0.07, scaleExtra: 1, color: COLORS[3] },
  { x: 35, y: 84, size: 8, dur: 16, del: 0, op: 0.1, scaleExtra: 2, color: COLORS[1] },
  { x: 65, y: 78, size: 10, dur: 11, del: 6, op: 0.09, scaleExtra: 0, color: COLORS[0] },
];

export default function FloatingParticles({ count = 15 }: { count?: number }) {
  const particles = PARTICLES.slice(0, count);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${p.color}`}
          style={{
            left: `${p.x}%`,
            bottom: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.op,
          }}
          animate={{
            y: [0, -30, -60, -100],
            opacity: [p.op, p.op * 1.8, p.op, 0],
            scale: [1, 1.15 + p.scaleExtra * 0.05, 1.05, 0.7],
          }}
          transition={{
            duration: p.dur,
            delay: p.del,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
