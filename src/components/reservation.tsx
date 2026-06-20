"use client";

import { motion } from "motion/react";

export default function Reservation() {
  return (
    <section
      id="reserva"
      className="relative overflow-hidden bg-foreground px-6 py-24 scroll-mt-24 md:py-32"
    >
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-1/4 size-[500px] rounded-full bg-white/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: ["0%", "5%", "0%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 size-[400px] rounded-full bg-accent/10 blur-3xl"
          animate={{ scale: [1, 1.15, 1], x: ["0%", "-5%", "0%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-accent/5"
            style={{
              width: 40 + i * 30,
              height: 40 + i * 30,
              left: `${20 + i * 25}%`,
              bottom: "-10%",
            }}
            animate={{
              y: [0, -60 - i * 20, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 6 + i * 2,
              delay: i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-accent-light"
        >
          Reserva
        </motion.span>

        <h2 className="font-display text-3xl leading-tight text-balance text-background md:text-4xl">
          ¿Listo para una{" "}
          <span className="text-accent-light">experiencia única</span>?
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-4 max-w-md text-background/70 text-pretty"
        >
          Reserva tu mesa y déjate consentir. Te esperamos con una taza
          recién hecha.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="relative inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-foreground transition-colors hover:opacity-90"
          >
            <motion.span
              className="absolute inset-0 rounded-full bg-accent"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{ zIndex: -1 }}
            />
            Reservar ahora
          </motion.a>
          <motion.a
            href="tel:+523312345678"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-12 items-center justify-center rounded-full border border-background/20 px-8 text-sm font-semibold text-background transition-all hover:bg-background/10"
          >
            Llamar al local
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
