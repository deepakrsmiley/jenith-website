// Hollinmere Estate Year in the Vineyard from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
const img = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const chapters = [
    {
        season: "Spring",
        title: "Budburst and frost watch",
        body: "In April we sleep in shifts, lighting bougies between the rows whenever the thermometer dips below zero.",
        photo: "photo-1563514227147-6d2ff665a6a0",
        alt: "Young vines in neat rows under a low sun",
    },
    {
        season: "Autumn",
        title: "Harvest by hand",
        body: "Every bunch is picked by a crew of forty neighbours over three weeks in October. Lunch is a long, loud affair.",
        photo: "photo-1537640538966-79f369143f8f",
        alt: "Clusters of dark grapes hanging in golden light",
    },
    {
        season: "Winter",
        title: "Two years in the chalk",
        body: "Our sparkling wines rest on their lees for at least 24 months in a cellar dug into the hillside.",
        photo: "photo-1692274073394-6ebd6a68d535",
        alt: "Long cellar tunnel lined with oak barrels",
    },
];
export default function HollinmereEstate() {
    return (_jsx("section", { id: "estate", className: "bg-primary py-24 font-sans text-primary-foreground [perspective:1200px]", children: _jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [_jsxs("div", { className: "grid gap-6 md:grid-cols-2 md:items-end", children: [_jsxs("h2", { className: "font-display text-5xl leading-tight md:text-6xl", children: ["A year at ", _jsx("em", { children: "Hollinmere" })] }), _jsx("p", { className: "max-w-md opacity-90 md:justify-self-end", children: "Forty acres, three grape varieties, one family. Here is what goes into every bottle before it reaches your glass." })] }), _jsx("div", { className: "mt-16 space-y-6", children: chapters.map((c, i) => (_jsxs(motion.article, { initial: { clipPath: "inset(0% 0% 99.5% 0%)", rotateX: 8 }, whileInView: { clipPath: "inset(-100% -100% -100% -100%)", rotateX: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.8 }, className: "group grid overflow-hidden rounded-[var(--radius)] border border-primary-foreground/25 md:grid-cols-2", children: [_jsx("div", { className: `relative min-h-[280px] overflow-hidden ${i % 2 ? "md:order-2" : ""}`, children: _jsx("img", { src: img(c.photo), alt: c.alt, className: "absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-105" }) }), _jsxs("div", { className: "flex flex-col justify-center p-8 md:p-14", children: [_jsx("p", { className: "font-display text-7xl italic opacity-90", children: String(i + 1).padStart(2, "0") }), _jsx("p", { className: "mt-2 text-xs font-semibold tracking-[0.3em] uppercase opacity-90", children: c.season }), _jsx("h3", { className: "mt-3 font-display text-3xl md:text-4xl", children: c.title }), _jsx("p", { className: "mt-4 max-w-md opacity-90", children: c.body })] })] }, c.season))) })] }) }));
}
