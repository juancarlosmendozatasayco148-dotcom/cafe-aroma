"use client";

import { motion } from "motion/react";

const schedule = [
  { day: "Lunes a Viernes", hours: "7:00 — 20:00" },
  { day: "Sábado", hours: "8:00 — 22:00" },
  { day: "Domingo", hours: "9:00 — 18:00" },
];

const contacts = [
  {
    icon: "map",
    title: "Dirección",
    lines: ["Av. Independencia 1234", "Colonia Centro, C.P. 44100"],
  },
  {
    icon: "phone",
    title: "Teléfono",
    lines: ["+52 (33) 1234 5678"],
  },
  {
    icon: "email",
    title: "Email",
    lines: ["hola@cafearoma.com"],
  },
];

function ContactIcon({ icon }: { icon: string }) {
  return (
    <motion.div
      className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      {icon === "map" && (
        <svg className="size-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      )}
      {icon === "phone" && (
        <svg className="size-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      )}
      {icon === "email" && (
        <svg className="size-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      )}
    </motion.div>
  );
}

export default function Location() {
  return (
    <section id="contacto" className="relative px-6 py-24 scroll-mt-24 md:py-32">
      <motion.div
        className="absolute top-0 right-1/4 -z-10 size-64 rounded-full bg-accent/3 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 -z-10 size-48 rounded-full bg-accent-light/20 blur-3xl"
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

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
            Visítanos
          </motion.span>
          <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl">
            Estamos en el centro
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted text-pretty">
            Siempre hay una mesa esperándote.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            className="space-y-6"
          >
            {contacts.map((c) => (
              <motion.div
                key={c.title}
                className="flex items-start gap-4"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <ContactIcon icon={c.icon} />
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {c.title}
                  </h3>
                  {c.lines.map((line) => (
                    <p key={line} className="mt-1 text-muted">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-surface p-8 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_32px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_12px_40px_rgba(0,0,0,0.1)]"
          >
            <h3 className="font-display text-xl font-semibold">
              Horarios
            </h3>
            <ul className="mt-6 space-y-4">
              {schedule.map((item, i) => (
                <motion.li
                  key={item.day}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-foreground">
                    {item.day}
                  </span>
                  <span className="text-sm tabular-nums text-muted">
                    {item.hours}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
