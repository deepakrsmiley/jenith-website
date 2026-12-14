// Hollinmere Estate Wine List from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import WineBottle from "@/components/copypasteui/WineBottle";
const wines = [
    {
        id: "classic",
        name: "Classic Cuvée",
        vintage: "NV",
        style: "Sparkling",
        price: 34,
        tone: "rgb(233 214 150)",
        notes: "Green apple, brioche, a long chalky finish.",
        profile: { Body: 2, Acidity: 5, Sweetness: 1 },
        pair: "Oysters, fish and chips, a Tuesday night in",
    },
    {
        id: "rose",
        name: "Rosé de Noirs",
        vintage: "2022",
        style: "Sparkling",
        price: 42,
        tone: "rgb(232 160 150)",
        notes: "Wild strawberry, redcurrant and pink grapefruit.",
        profile: { Body: 3, Acidity: 4, Sweetness: 1 },
        pair: "Salmon, summer berries, a wedding toast",
    },
    {
        id: "bacchus",
        name: "Bacchus",
        vintage: "2024",
        style: "Still white",
        price: 22,
        tone: "rgb(226 216 130)",
        notes: "Elderflower, gooseberry and cut grass.",
        profile: { Body: 2, Acidity: 4, Sweetness: 2 },
        pair: "Goat's cheese, asparagus, Thai green curry",
    },
    {
        id: "pinot",
        name: "Pinot Noir",
        vintage: "2023",
        style: "Still red",
        price: 28,
        tone: "rgb(122 30 52)",
        notes: "Cherry, forest floor, silky and light.",
        profile: { Body: 3, Acidity: 4, Sweetness: 1 },
        pair: "Duck, mushrooms, roast chicken",
    },
];
export default function HollinmereWines() {
    const [sel, setSel] = useState(0);
    const [qty, setQty] = useState(6);
    const [noted, setNoted] = useState(null);
    const w = wines[sel];
    const discount = qty >= 12 ? 0.15 : qty >= 6 ? 0.1 : 0;
    const total = (w.price * qty * (1 - discount)).toFixed(2);
    return (_jsx("section", { id: "wines", className: "bg-background py-24 font-sans text-foreground", children: _jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [_jsxs("div", { className: "flex flex-wrap items-end justify-between gap-6", children: [_jsxs("h2", { className: "font-display text-5xl md:text-6xl", children: ["The ", _jsx("em", { children: "wines" })] }), _jsx("p", { className: "max-w-sm text-muted-foreground", children: "10% off any six bottles, 15% off twelve. Free delivery on mixed cases." })] }), _jsxs("div", { className: "mt-12 grid gap-10 lg:grid-cols-[1fr_1.15fr]", children: [_jsx("ul", { className: "border-t border-border", children: wines.map((x, i) => (_jsx("li", { className: "border-b border-border", children: _jsxs("button", { type: "button", onClick: () => {
                                        setSel(i);
                                        setNoted(null);
                                    }, "aria-pressed": sel === i, className: "group flex w-full items-center gap-5 py-5 text-left", children: [_jsx("span", { className: "relative h-14 w-5 shrink-0 overflow-hidden rounded-t-sm rounded-b-full border border-foreground/20", children: _jsx(motion.span, { initial: false, animate: { height: sel === i ? "80%" : "45%" }, className: "absolute inset-x-0 bottom-0", style: { background: x.tone } }) }), _jsxs("span", { className: "flex-1", children: [_jsxs("span", { className: `block font-display text-2xl transition-colors md:text-3xl ${sel === i ? "text-primary" : "group-hover:text-primary"}`, children: [x.name, " ", _jsx("span", { className: "text-lg text-muted-foreground", children: x.vintage })] }), _jsx("span", { className: "text-sm text-muted-foreground", children: x.style })] }), _jsxs("span", { className: "font-semibold tabular-nums", children: ["\u00A3", x.price] })] }) }, x.id))) }), _jsxs("div", { className: "rounded-[var(--radius)] bg-secondary text-secondary-foreground", children: [_jsxs("div", { className: "relative h-[340px] overflow-hidden rounded-t-[var(--radius)] bg-[radial-gradient(circle_at_50%_40%,#f7f3ea,transparent_62%),#e7dfd1] md:h-[420px]", children: [_jsx(WineBottle, { color: w.tone, name: w.name, vintage: w.vintage }), _jsx("p", { className: "pointer-events-none absolute bottom-4 left-6 text-xs font-semibold tracking-wide text-muted-foreground uppercase", children: "Drag to turn the bottle" })] }), _jsx(AnimatePresence, { mode: "wait", children: _jsxs(motion.div, { initial: { clipPath: "inset(0 0 100% 0)" }, animate: { clipPath: "inset(-100% -100% -100% -100%)" }, exit: { clipPath: "inset(0 0 100% 0)" }, transition: { duration: 0.35 }, className: "p-8 md:p-10", children: [_jsxs("div", { className: "flex items-start justify-between gap-4 md:gap-6", children: [_jsxs("div", { children: [_jsxs("p", { className: "text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase", children: [w.style, " \u00B7 ", w.vintage] }), _jsx("h3", { className: "mt-2 font-display text-4xl md:text-5xl", children: w.name }), _jsxs("p", { className: "mt-4 font-display text-xl italic", children: ["\"", w.notes, "\""] })] }), _jsx("span", { className: "size-12 shrink-0 rounded-full shadow-inner ring-4 ring-background md:size-16 md:ring-8", style: { background: w.tone }, "aria-hidden": true })] }), _jsx("dl", { className: "mt-8 space-y-3", children: Object.entries(w.profile).map(([k, v]) => (_jsxs("div", { className: "grid grid-cols-[6rem_1fr] items-center gap-4 text-sm", children: [_jsx("dt", { className: "text-muted-foreground", children: k }), _jsx("dd", { className: "flex gap-1", children: [1, 2, 3, 4, 5].map((n) => (_jsx(motion.span, { initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { delay: n * 0.05 }, className: `h-2 flex-1 origin-left rounded-full ${n <= v ? "bg-primary" : "bg-border"}` }, n))) })] }, k))) }), _jsxs("p", { className: "mt-6 text-sm", children: [_jsx("span", { className: "font-semibold", children: "Drink with:" }), " ", w.pair] }), _jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6", children: [_jsxs("div", { className: "flex items-center rounded-[var(--radius)] border border-border bg-background text-foreground", children: [_jsx("button", { type: "button", "aria-label": "Fewer bottles", onClick: () => setQty((q) => Math.max(1, q - 1)), className: "p-3", children: _jsx(Minus, { className: "size-4" }) }), _jsx("span", { className: "w-8 text-center font-semibold tabular-nums", children: qty }), _jsx("button", { type: "button", "aria-label": "More bottles", onClick: () => setQty((q) => Math.min(24, q + 1)), className: "p-3", children: _jsx(Plus, { className: "size-4" }) })] }), _jsxs("button", { type: "button", onClick: () => setNoted(`${qty} ${qty === 1 ? "bottle" : "bottles"} of ${w.name} ${w.vintage}, £${total}. Nothing is charged on this page. The cellar door takes the order.`), className: "flex-1 rounded-[var(--radius)] bg-primary px-6 py-3.5 text-center font-semibold text-primary-foreground", children: ["Add ", qty, " \u00B7 \u00A3", total] })] }), discount > 0 && _jsxs("p", { className: "mt-2 text-xs font-semibold text-muted-foreground", children: [discount * 100, "% case discount applied"] }), noted ? _jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: noted }) : null] }, w.id) })] })] })] }) }));
}
