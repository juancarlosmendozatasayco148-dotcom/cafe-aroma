"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import AnimatedCounter from "./animated-counter";

const words1 = "Café Aroma nació en 2015 de un sueño sencillo: crear un espacio donde la calidad del café se encontrara con la calidez de un hogar. Seleccionamos granos de origen ético y los tostamos con el cuidado que merecen.".split(" ");
const words2 = "Cada bebida que servimos cuenta con ingredientes frescos y de temporada. Nuestra pastelería se hornea cada mañana, porque creemos que lo artesanal se nota en cada bocado.".split(" ");

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6]);

  return (
    <section
      id="historia"
      className="relative bg-surface px-6 py-24 scroll-mt-24 md:py-32"
    >
      <motion.div
        className="absolute top-0 right-0 -z-10 size-64 rounded-full bg-accent/3 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 -z-10 size-48 rounded-full bg-accent-light/20 blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        ref={ref}
        className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Nuestra historia
          </motion.span>

          <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl">
            Un rincón creado para los{" "}
            <span className="relative text-accent">
              amantes del buen café
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-accent/40"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.2, 0, 0, 1] }}
              />
            </span>
          </h2>

          <div className="mt-6 space-y-4 text-muted leading-relaxed text-pretty">
            <p className="flex flex-wrap">
              {words1.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.025 }}
                  className="mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
            </p>
            <p className="flex flex-wrap">
              {words2.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.8 + i * 0.025 }}
                  className="mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-8">
            {[
              { to: 10, suffix: "+", label: "Años de experiencia" },
              { to: 15, suffix: "", label: "Variedades de café" },
              { to: 5000, suffix: "+", label: "Clientes al mes" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <AnimatedCounter
                  to={stat.to}
                  suffix={stat.suffix}
                  className="font-display text-2xl font-semibold text-accent"
                />
                <p className="text-xs text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div style={{ opacity }} className="relative">
          <div className="overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_32px_rgba(0,0,0,0.06)]">
            <motion.div style={{ y: imgY }}>
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="Interior de Café Aroma"
                width={800}
                height={600}
                className="size-full object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.2, 0, 0, 1] }}
            className="absolute -bottom-4 -right-4 hidden rounded-2xl bg-background p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_32px_rgba(0,0,0,0.06)] md:block"
          >
            <motion.div
              className="flex items-center gap-3"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="size-10 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 ring-2 ring-background"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold">+2,000</p>
                <p className="text-xs text-muted">clientes felices</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
