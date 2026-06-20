"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";

const images = [
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    alt: "Café latte con arte",
    label: "Latte Art",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
    alt: "Taza de café y granos",
    label: "Nuestros granos",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
    alt: "Interior acogedor",
    label: "El espacio",
  },
  {
    src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80",
    alt: "Mesa con café y pastel",
    label: "Momentos",
  },
  {
    src: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&q=80",
    alt: "Barista preparando café",
    label: "Nuestro equipo",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    alt: "Capuccino con arte",
    label: "Especialidad",
  },
];

function GalleryImage({ img, i }: { img: typeof images[0]; i: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / 20;
    const deltaY = (e.clientY - centerY) / 20;
    x.set(deltaX);
    y.set(deltaY);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.5,
        delay: i * 0.1,
        ease: [0.2, 0, 0, 1],
      }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{
        rotateX: springY,
        rotateY: springX,
      }}
      className="group overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)] will-change-transform perspective-[800px]"
    >
      <div className="relative overflow-hidden">
        <Image
          src={img.src}
          alt={img.alt}
          width={600}
          height={500}
          className="w-full aspect-[6/5] object-cover transition-all duration-700 group-hover:scale-110 group-hover:saturate-100 saturate-[0.85]"
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <span className="text-sm font-medium text-white/90">{img.label}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section id="galeria" className="bg-surface px-6 py-24 scroll-mt-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Galería
          </motion.span>
          <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl">
            El ambiente de Café Aroma
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted text-pretty">
            Un vistazo a nuestro espacio, nuestra gente y lo que nos hace
            especiales.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <GalleryImage key={img.src} img={img} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
