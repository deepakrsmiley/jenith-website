// Hollinmere Estate Winery Hero from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Grape, Menu, X } from "lucide-react";
import WineBottle from "@/components/copypasteui/WineBottle";

const img = (id: string, w = 2400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const links = [
  { label: "Our wines", href: "#wines" },
  { label: "Visit & taste", href: "#tastings" },
  { label: "The estate", href: "#estate" },
  { label: "Wine club", href: "#club" },
  { label: "Weddings", href: "#tastings" },
];

export default function HollinmereHero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden font-sans text-white">
      <motion.img
        style={{ y }}
        src={img("photo-1568930157403-9ad464e5f075")}
        alt="Rolling vineyard hills at golden hour"
        className="absolute inset-0 -z-10 h-[115%] w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/45" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <a href="#estate" className="font-display text-2xl">
          Hollinmere <em>Estate</em>
        </a>
        <nav className="hidden gap-8 text-sm lg:flex" aria-label="Estate">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="opacity-85 hover:opacity-100">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href="#wines" className="hidden rounded-[var(--radius)] bg-white px-5 py-2.5 text-sm font-semibold text-black sm:inline-block">
            Shop wines
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="estate-menu"
            className="lg:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      {open ? (
        <div id="estate-menu" className="absolute inset-0 z-30 flex flex-col bg-[#140d10]/92 px-6 py-6 text-white backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl">
              Hollinmere <em>Estate</em>
            </p>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="size-6" />
            </button>
          </div>
          <nav className="mt-14 flex flex-col gap-5" aria-label="Estate mobile">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="font-display text-4xl" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#wines" className="mt-4 inline-flex w-fit rounded-[var(--radius)] bg-white px-5 py-3 text-sm font-semibold text-black" onClick={() => setOpen(false)}>
              Shop wines
            </a>
          </nav>
        </div>
      ) : null}

      <div className="pointer-events-none absolute top-32 right-[max(1.5rem,calc((100%-80rem)/2+1.5rem))] bottom-64 z-10 hidden w-[300px] xl:block">
        <WineBottle
          color="rgb(233 214 150)"
          name="Classic Cuvée"
          vintage="NV"
          className="pointer-events-auto h-full w-full"
        />
      </div>

      <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-6 pb-14">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 text-sm"
        >
          <Grape className="size-4" /> Single-estate wines from the South Downs · since 1987
        </motion.p>
        <motion.h1
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(-100% -100% -100% -100%)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-3xl font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] xl:max-w-4xl"
        >
          Chalk, sun &amp; <em>patience.</em>
        </motion.h1>
        <div className="mt-10 grid gap-6 border-t border-white/25 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-lg text-lg text-white/85">
            English sparkling and still wines from forty acres of south-facing chalk. Taste them at the cellar door, Thursday to Sunday, 11 to 5.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#tastings"
              className="group inline-flex items-center gap-2 rounded-[var(--radius)] bg-primary px-6 py-4 font-semibold text-primary-foreground"
            >
              Book a tasting <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#wines"
              className="rounded-[var(--radius)] border border-white/60 px-6 py-4 font-semibold hover:bg-white hover:text-black"
            >
              Shop the 2024 release
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
