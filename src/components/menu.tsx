"use client";

import { motion } from "motion/react";
import Image from "next/image";
import TiltCard from "./tilt-card";

const items = [
  {
    name: "Espresso Aroma",
    desc: "Nuestra mezcla insignia. Granos de Etiopía y Colombia con notas a chocolate y cítricos.",
    price: "$3.50",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
  },
  {
    name: "Flat White",
    desc: "Doble shot de espresso con microespuma aterciopelada. Suave e intenso.",
    price: "$4.50",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  },
  {
    name: "Croissant de Almendras",
    desc: "Hojaldrado cada mañana con almendras laminadas y crema frangipane.",
    price: "$5.00",
    image: "/images/croissant-almendras.png",
  },
  {
    name: "Matcha Latte",
    desc: "Matcha ceremonial japonés batido a mano con leche de avena.",
    price: "$5.50",
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="px-6 py-24 scroll-mt-24 md:py-32">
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
            Nuestro menú
          </motion.span>
          <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl">
            Lo más destacado
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted text-pretty">
            Cada uno de nuestros productos está hecho con dedicación y los
            mejores ingredientes.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.2, 0, 0, 1],
              }}
              className="flex h-full"
            >
              <TiltCard className="group flex flex-col rounded-2xl bg-surface p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_32px_rgba(0,0,0,0.08)] will-change-transform">
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={400}
                    height={300}
                    className="w-full aspect-[4/3] object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full"
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">
                    {item.name}
                  </h3>
                  <motion.span
                    className="shrink-0 text-sm font-semibold text-accent"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.price}
                  </motion.span>
                </div>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted text-pretty">
                  {item.desc}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
