"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Historia", href: "#historia" },
  { label: "Menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-display text-xl font-semibold tracking-tight text-foreground"
        >
          Café Aroma
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="absolute inset-x-3 bottom-1 h-px bg-foreground scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href="#reserva"
            className="ml-4 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background transition-all hover:opacity-90 active:scale-[0.96]"
          >
            Reservar
          </a>
        </div>

        <MobileMenu />
      </nav>
    </motion.header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-label="Abrir menú"
        onClick={() => setOpen(!open)}
        className="flex size-8 items-center justify-center"
      >
        <div className="flex flex-col gap-1">
          <span
            className={cn(
              "block h-px w-5 bg-foreground transition-all duration-300",
              open && "translate-y-[5px] rotate-45"
            )}
          />
          <span
            className={cn(
              "block h-px w-5 bg-foreground transition-all duration-300",
              open && "opacity-0"
            )}
          />
          <span
            className={cn(
              "block h-px w-5 bg-foreground transition-all duration-300",
              open && "-translate-y-[5px] -rotate-45"
            )}
          />
        </div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-0 right-0 border-t border-border bg-surface p-6 shadow-lg"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserva"
              onClick={() => setOpen(false)}
              className="rounded-full bg-foreground px-5 py-2 text-center text-xs font-semibold text-background"
            >
              Reservar
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
