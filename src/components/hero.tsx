"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 pt-24">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-accent/3 blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: ["-50%", "-45%", "-50%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 size-[400px] rounded-full bg-accent-light/30 blur-3xl"
          animate={{ scale: [1, 1.15, 1], x: ["0%", "5%", "0%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 left-[10%] size-[300px] rounded-full bg-accent/5 blur-3xl"
          animate={{ scale: [1, 1.3, 1], y: ["0%", "-10%", "0%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Decorative coffee cup SVG */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{ opacity: { duration: 1.2, ease: [0.2, 0, 0, 1] }, y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 } }}
        className="absolute top-1/4 right-[10%] hidden opacity-20 md:block lg:opacity-30"
        aria-hidden
      >
        <svg width="120" height="160" viewBox="0 0 120 160" fill="none">
          <motion.path
            d="M35 45h50l10 65c0 11-8 20-18 20H43c-10 0-18-9-18-20l10-65z"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-accent"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          />
          <motion.path
            d="M75 50c15-5 25-15 25-25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-accent"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1.2, ease: "easeInOut" }}
          />
          <motion.path
            d="M40 38c0-5 5-12 20-12s20 7 20 12"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-accent/50"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1.5, ease: "easeInOut" }}
          />
          <motion.path
            d="M45 38 Q55 28 50 15 Q47 5 52 -5"
            stroke="#D97706"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-accent/20"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: [0, 0.3, 0.1, 0], pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M50 40 Q40 25 45 10 Q48 0 42 -8"
            stroke="#D97706"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-accent/15"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: [0, 0.25, 0.1, 0], pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 3.5, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="25"
            cy="95"
            rx="4"
            ry="6"
            className="fill-accent/20"
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: [0, 0.5, 0], y: [-10, -20], rotate: 360 }}
            transition={{ duration: 4, delay: 2, repeat: Infinity }}
          />
          <motion.ellipse
            cx="95"
            cy="100"
            rx="3"
            ry="5"
            className="fill-accent/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0], y: [-8, -18], rotate: -360 }}
            transition={{ duration: 5, delay: 3, repeat: Infinity }}
          />
        </svg>
      </motion.div>

      {/* Decorative floating elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute bottom-1/4 left-[8%] hidden md:block"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="size-3 rounded-full bg-accent"
        />
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="mt-4 size-2 rounded-full bg-accent/60"
        />
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="mt-6 size-4 rounded-full bg-accent/30"
        />
      </motion.div>

      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        >
          <motion.span
            className="mb-6 inline-block rounded-full border border-border px-4 py-1 text-xs font-medium text-muted"
            whileHover={{ scale: 1.04, borderColor: "rgba(217,119,6,0.3)" }}
            transition={{ duration: 0.2 }}
          >
            Desde 2015 en el corazón de la ciudad
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.2, 0, 0, 1] }}
          className="font-display text-5xl leading-[1.1] tracking-tight text-balance md:text-7xl lg:text-8xl"
        >
          Donde cada taza
          <br />
          <span className="relative">
            <span className="bg-gradient-to-r from-accent to-amber-400 bg-clip-text text-transparent">
              cuenta una historia
            </span>
            <motion.span
              className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-accent to-amber-400"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.2, delay: 1, ease: [0.2, 0, 0, 1] }}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0, 0, 1] }}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty"
        >
          Café de especialidad, pastelería artesanal y un espacio donde el
          tiempo se detiene. Te esperamos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.2, 0, 0, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <motion.a
            href="#reserva"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-semibold text-background transition-colors hover:opacity-90"
          >
            Reserva tu mesa
            <motion.span
              className="ml-2 inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.a>
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
          >
            Ver menú
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2"
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs font-medium text-muted">Descubre más</span>
          <div className="size-5 rounded-full border border-border" />
        </motion.div>
      </motion.div>
    </section>
  );
}
