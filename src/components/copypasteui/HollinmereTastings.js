// Hollinmere Estate Tastings from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { motion } from "motion/react";
import { Clock, Users } from "lucide-react";
const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const experiences = [
    {
        id: "door",
        name: "Cellar door flight",
        price: 15,
        length: "45 min",
        size: "Walk-in",
        max: 8,
        photo: "photo-1598306442928-4d90f32c6866",
        body: "Four wines on the terrace, with a cheese board from Alsop's dairy.",
    },
    {
        id: "walk",
        name: "Vineyard walk and lunch",
        price: 65,
        length: "3 hrs",
        size: "Up to 14",
        max: 14,
        photo: "photo-1558670460-cad0c19b1840",
        body: "A guided walk through the vines, six wines, and a long lunch in the winery.",
    },
    {
        id: "barrel",
        name: "Private barrel room",
        price: 120,
        length: "2 hrs",
        size: "2 to 8",
        max: 8,
        photo: "photo-1643087448435-72f70bd4ce88",
        body: "Taste from the barrel with our winemaker, then a few back vintages we keep for the cellar.",
    },
];
const dates = ["Thu 23", "Fri 24", "Sat 25", "Sun 26", "Thu 30", "Fri 31"];
export default function HollinmereTastings() {
    const [exp, setExp] = useState("walk");
    const [date, setDate] = useState("Sat 25");
    const [guests, setGuests] = useState(2);
    const [hold, setHold] = useState(null);
    const e = experiences.find((x) => x.id === exp);
    const tilt = (event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
    };
    return (_jsx("section", { id: "tastings", className: "bg-secondary py-24 font-sans text-secondary-foreground", children: _jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [_jsxs("div", { className: "flex flex-wrap items-end justify-between gap-6", children: [_jsxs("h2", { className: "font-display text-5xl md:text-6xl", children: ["Visit & ", _jsx("em", { children: "taste" })] }), _jsx("p", { className: "max-w-sm text-muted-foreground", children: "Thursday to Sunday, 11 to 5. For a wedding or a private hire, ask us at the cellar door. Those prices are not on this page yet." })] }), _jsx("div", { className: "mt-12 grid gap-5 md:grid-cols-3", style: { perspective: "1100px" }, children: experiences.map((x) => (_jsxs(motion.button, { type: "button", onClick: () => {
                            setExp(x.id);
                            setGuests((current) => Math.min(current, x.max));
                            setHold(null);
                        }, onMouseMove: tilt, onMouseLeave: (event) => {
                            event.currentTarget.style.transform = "";
                        }, "aria-pressed": exp === x.id, className: `overflow-hidden rounded-[var(--radius)] bg-card text-left text-card-foreground ring-2 transition-[box-shadow,transform] duration-200 ${exp === x.id ? "ring-primary" : "ring-transparent"}`, style: { transformStyle: "preserve-3d" }, children: [_jsx("img", { src: img(x.photo), alt: "", className: "aspect-[16/10] w-full object-cover" }), _jsxs("span", { className: "block p-6", children: [_jsxs("span", { className: "flex items-baseline justify-between gap-3", children: [_jsx("span", { className: "font-display text-2xl", children: x.name }), _jsxs("span", { className: "font-semibold", children: ["\u00A3", x.price] })] }), _jsx("span", { className: "mt-2 block text-sm text-muted-foreground", children: x.body }), _jsxs("span", { className: "mt-4 flex gap-4 text-xs font-semibold text-muted-foreground", children: [_jsxs("span", { className: "inline-flex items-center gap-1", children: [_jsx(Clock, { className: "size-3.5" }), " ", x.length] }), _jsxs("span", { className: "inline-flex items-center gap-1", children: [_jsx(Users, { className: "size-3.5" }), " ", x.size] })] })] })] }, x.id))) }), _jsxs("div", { className: "mt-8 grid gap-6 rounded-[var(--radius)] bg-background p-6 text-foreground md:grid-cols-[1fr_auto_auto] md:items-center md:p-8", children: [_jsxs("div", { children: [_jsxs("p", { className: "text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase", children: [e.name, " \u00B7 choose a date"] }), _jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: dates.map((d) => (_jsx("button", { type: "button", onClick: () => {
                                            setDate(d);
                                            setHold(null);
                                        }, "aria-pressed": date === d, className: `rounded-[var(--radius)] border px-3.5 py-2 text-sm font-semibold transition ${date === d ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`, children: d }, d))) })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: "text-sm text-muted-foreground", children: "Guests" }), _jsxs("div", { className: "flex items-center rounded-[var(--radius)] border border-border", children: [_jsx("button", { type: "button", "aria-label": "Fewer guests", onClick: () => setGuests((g) => Math.max(1, g - 1)), className: "px-3 py-2", children: "\u2212" }), _jsx("span", { className: "w-6 text-center font-semibold tabular-nums", children: guests }), _jsx("button", { type: "button", "aria-label": "More guests", onClick: () => setGuests((g) => Math.min(e.max, g + 1)), className: "px-3 py-2", children: "+" })] })] }), _jsxs("button", { type: "button", onClick: () => setHold(`${e.name} on ${date} October, ${guests} ${guests === 1 ? "guest" : "guests"}, £${e.price * guests}. Nothing is charged on this page. The cellar door confirms the booking.`), className: "rounded-[var(--radius)] bg-primary px-6 py-4 text-center font-semibold text-primary-foreground", children: ["Book ", date, " Oct \u00B7 \u00A3", e.price * guests] }), hold ? _jsx("p", { className: "text-sm text-muted-foreground md:col-span-3", children: hold }) : null] })] }) }));
}
