// Hollinmere Estate Wine Club from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
const img = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const tiers = [
    { id: 6, label: "6 bottles", price: 165, perks: ["Free tastings for two, always", "15% off everything", "First access to new releases"] },
    {
        id: 12,
        label: "12 bottles",
        price: 310,
        perks: ["Free tastings for four, always", "20% off everything", "Members' harvest lunch", "A magnum each Christmas"],
    },
];
export default function HollinmereClub() {
    const [tier, setTier] = useState(0);
    const [noted, setNoted] = useState(false);
    const t = tiers[tier];
    return (_jsxs("section", { id: "club", className: "relative isolate overflow-hidden py-24 font-sans text-white", children: [_jsx("img", { src: img("photo-1506377247377-2a5b3b417ebb"), alt: "", className: "absolute inset-0 -z-10 size-full object-cover" }), _jsx("div", { className: "absolute inset-0 -z-10 bg-black/65" }), _jsxs("div", { className: "mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs font-semibold tracking-[0.3em] text-white/75 uppercase", children: "The Hollinmere Club" }), _jsxs("h2", { className: "mt-4 font-display text-5xl leading-tight md:text-6xl", children: ["Four cases a year, ", _jsx("em", { children: "chosen by us." })] }), _jsx("p", { className: "mt-5 max-w-md text-white/85", children: "A quarterly case of our winemaker's picks, including small-batch wines we never sell to the public. Skip or cancel any time." })] }), _jsxs("div", { className: "rounded-[var(--radius)] bg-background p-8 text-foreground shadow-2xl", children: [_jsx("div", { className: "flex rounded-[var(--radius)] bg-muted p-1", children: tiers.map((x, i) => (_jsxs("button", { type: "button", onClick: () => {
                                        setTier(i);
                                        setNoted(false);
                                    }, "aria-pressed": tier === i, className: `relative flex-1 rounded-[var(--radius)] py-2.5 text-sm font-semibold ${tier === i ? "text-primary-foreground" : "text-muted-foreground"}`, children: [tier === i && _jsx(motion.span, { layoutId: "hollinmere-tier", className: "absolute inset-0 rounded-[var(--radius)] bg-primary" }), _jsx("span", { className: "relative", children: x.label })] }, x.id))) }), _jsxs("p", { className: "mt-8 flex items-baseline gap-2", children: [_jsxs(motion.span, { initial: { clipPath: "inset(0 0 100% 0)" }, animate: { clipPath: "inset(-100% -100% -100% -100%)" }, className: "font-display text-6xl", children: ["\u00A3", t.price] }, t.price), _jsx("span", { className: "text-muted-foreground", children: "per quarter, delivered" })] }), _jsx("ul", { className: "mt-6 space-y-3", children: t.perks.map((p) => (_jsxs("li", { className: "flex gap-3", children: [_jsx(Check, { className: "mt-0.5 size-4 shrink-0 text-primary" }), " ", p] }, p))) }), _jsxs("button", { type: "button", onClick: () => setNoted(true), className: "mt-8 block w-full rounded-[var(--radius)] bg-primary py-4 text-center font-semibold text-primary-foreground", children: ["Join for \u00A3", t.price, " a quarter"] }), _jsx("p", { className: "mt-3 text-center text-xs text-muted-foreground", children: "Next case ships 1 December. You must be 18 or over." }), noted ? (_jsxs("p", { className: "mt-3 text-center text-sm text-muted-foreground", children: [t.label, " club request noted. Nothing is charged on this page. You must be 18 or over to join."] })) : null] })] })] }));
}
