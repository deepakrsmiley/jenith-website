// Hollinmere Estate Winery Hero from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Grape, Menu, X } from "lucide-react";
import WineBottle from "@/components/copypasteui/WineBottle";
const img = (id, w = 2400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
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
        if (!open)
            return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (event) => {
            if (event.key === "Escape")
                setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);
    return (_jsxs("section", { className: "relative isolate flex min-h-[100svh] flex-col overflow-hidden font-sans text-white", children: [_jsx(motion.img, { style: { y }, src: img("photo-1568930157403-9ad464e5f075"), alt: "Rolling vineyard hills at golden hour", className: "absolute inset-0 -z-10 h-[115%] w-full object-cover" }), _jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/45" }), _jsxs("header", { className: "mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6", children: [_jsxs("a", { href: "#estate", className: "font-display text-2xl", children: ["Hollinmere ", _jsx("em", { children: "Estate" })] }), _jsx("nav", { className: "hidden gap-8 text-sm lg:flex", "aria-label": "Estate", children: links.map((link) => (_jsx("a", { href: link.href, className: "opacity-85 hover:opacity-100", children: link.label }, link.label))) }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("a", { href: "#wines", className: "hidden rounded-[var(--radius)] bg-white px-5 py-2.5 text-sm font-semibold text-black sm:inline-block", children: "Shop wines" }), _jsx("button", { type: "button", "aria-label": "Open menu", "aria-expanded": open, "aria-controls": "estate-menu", className: "lg:hidden", onClick: () => setOpen(true), children: _jsx(Menu, { className: "size-6" }) })] })] }), open ? (_jsxs("div", { id: "estate-menu", className: "absolute inset-0 z-30 flex flex-col bg-[#140d10]/92 px-6 py-6 text-white backdrop-blur-md lg:hidden", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("p", { className: "font-display text-2xl", children: ["Hollinmere ", _jsx("em", { children: "Estate" })] }), _jsx("button", { type: "button", "aria-label": "Close menu", onClick: () => setOpen(false), children: _jsx(X, { className: "size-6" }) })] }), _jsxs("nav", { className: "mt-14 flex flex-col gap-5", "aria-label": "Estate mobile", children: [links.map((link) => (_jsx("a", { href: link.href, className: "font-display text-4xl", onClick: () => setOpen(false), children: link.label }, link.label))), _jsx("a", { href: "#wines", className: "mt-4 inline-flex w-fit rounded-[var(--radius)] bg-white px-5 py-3 text-sm font-semibold text-black", onClick: () => setOpen(false), children: "Shop wines" })] })] })) : null, _jsx("div", { className: "pointer-events-none absolute top-32 right-[max(1.5rem,calc((100%-80rem)/2+1.5rem))] bottom-64 z-10 hidden w-[300px] xl:block", children: _jsx(WineBottle, { color: "rgb(233 214 150)", name: "Classic Cuv\u00E9e", vintage: "NV", className: "pointer-events-auto h-full w-full" }) }), _jsxs("div", { className: "relative z-10 mx-auto mt-auto w-full max-w-7xl px-6 pb-14", children: [_jsxs(motion.p, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.3 }, className: "inline-flex items-center gap-2 text-sm", children: [_jsx(Grape, { className: "size-4" }), " Single-estate wines from the South Downs \u00B7 since 1987"] }), _jsxs(motion.h1, { initial: { clipPath: "inset(0 0 100% 0)" }, animate: { clipPath: "inset(-100% -100% -100% -100%)" }, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }, className: "mt-5 max-w-3xl font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] xl:max-w-4xl", children: ["Chalk, sun & ", _jsx("em", { children: "patience." })] }), _jsxs("div", { className: "mt-10 grid gap-6 border-t border-white/25 pt-6 md:grid-cols-[1fr_auto] md:items-end", children: [_jsx("p", { className: "max-w-lg text-lg text-white/85", children: "English sparkling and still wines from forty acres of south-facing chalk. Taste them at the cellar door, Thursday to Sunday, 11 to 5." }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsxs("a", { href: "#tastings", className: "group inline-flex items-center gap-2 rounded-[var(--radius)] bg-primary px-6 py-4 font-semibold text-primary-foreground", children: ["Book a tasting ", _jsx(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })] }), _jsx("a", { href: "#wines", className: "rounded-[var(--radius)] border border-white/60 px-6 py-4 font-semibold hover:bg-white hover:text-black", children: "Shop the 2024 release" })] })] })] })] }));
}
