// Hollinmere Estate Footer from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";

import { motion } from "motion/react";
import { AtSign, Clock, MapPin } from "lucide-react";

const cols = [
  {
    title: "Wines",
    links: [
      { label: "Sparkling", href: "#wines" },
      { label: "Still", href: "#wines" },
      { label: "Mixed cases", href: "#wines" },
      { label: "Gift vouchers", href: "#visit" },
      { label: "Trade", href: "#visit" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Tastings", href: "#tastings" },
      { label: "Vineyard tours", href: "#estate" },
      { label: "Weddings", href: "#tastings" },
      { label: "Events", href: "#tastings" },
      { label: "Getting here", href: "#visit" },
    ],
  },
];

export default function HollinmereFooter() {
  return (
    <footer id="visit" className="bg-background font-sans text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <motion.p
              initial={{ clipPath: "inset(0% 0% 99.5% 0%)" }}
              whileInView={{ clipPath: "inset(-100% -100% -100% -100%)" }}
              viewport={{ once: true }}
              className="font-display text-5xl"
            >
              Hollinmere <em>Estate</em>
            </motion.p>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A family vineyard on the South Downs. Forty acres of south-facing chalk, worked by the same family since 1987.
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Phone, email, gift vouchers and trade terms are not listed yet.
            </p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">{c.title}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-primary">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="space-y-3 text-sm">
            <p className="flex gap-2">
              <MapPin className="size-4 shrink-0 text-primary" /> Hollinmere Lane, Ditchling. Postcode still to confirm.
            </p>
            <p className="flex gap-2">
              <Clock className="size-4 shrink-0 text-primary" /> Cellar door Thu to Sun, 11 to 5
            </p>
            <p className="flex gap-2">
              <AtSign className="size-4 shrink-0 text-primary" /> hollinmereestate
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            © 2026 Hollinmere Estate Vineyards Ltd · You must be 18 or over to buy wine.{" "}
            {/* Optional credit, for a link back to CopyPasteUI. Keep it, change it or remove it: it is not a licence requirement. */}
            · Built with{" "}
            <a href="https://copypasteui.dev" className="underline underline-offset-2 hover:opacity-80">
              CopyPasteUI
            </a>
          </p>
          <p>
            Please enjoy responsibly ·{" "}
            <a href="https://www.drinkaware.co.uk" className="underline underline-offset-2 hover:opacity-80">
              drinkaware.co.uk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
