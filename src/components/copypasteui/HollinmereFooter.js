// Hollinmere Estate Footer from CopyPasteUI — PolyForm Shield 1.0.0: https://polyformproject.org/licenses/shield/1.0.0
// Required Notice: Copyright 2026 Nidhin Radh P V and the CopyPasteUI contributors (https://copypasteui.dev)
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx("footer", { id: "visit", className: "bg-background font-sans text-foreground", children: _jsxs("div", { className: "mx-auto max-w-7xl px-6 py-20", children: [_jsxs("div", { className: "grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]", children: [_jsxs("div", { children: [_jsxs(motion.p, { initial: { clipPath: "inset(0% 0% 99.5% 0%)" }, whileInView: { clipPath: "inset(-100% -100% -100% -100%)" }, viewport: { once: true }, className: "font-display text-5xl", children: ["Hollinmere ", _jsx("em", { children: "Estate" })] }), _jsx("p", { className: "mt-4 max-w-xs text-sm text-muted-foreground", children: "A family vineyard on the South Downs. Forty acres of south-facing chalk, worked by the same family since 1987." }), _jsx("p", { className: "mt-3 max-w-xs text-sm text-muted-foreground", children: "Phone, email, gift vouchers and trade terms are not listed yet." })] }), cols.map((c) => (_jsxs("nav", { "aria-label": c.title, children: [_jsx("p", { className: "text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase", children: c.title }), _jsx("ul", { className: "mt-4 space-y-2 text-sm", children: c.links.map((l) => (_jsx("li", { children: _jsx("a", { href: l.href, className: "hover:text-primary", children: l.label }) }, l.label))) })] }, c.title))), _jsxs("div", { className: "space-y-3 text-sm", children: [_jsxs("p", { className: "flex gap-2", children: [_jsx(MapPin, { className: "size-4 shrink-0 text-primary" }), " Hollinmere Lane, Ditchling. Postcode still to confirm."] }), _jsxs("p", { className: "flex gap-2", children: [_jsx(Clock, { className: "size-4 shrink-0 text-primary" }), " Cellar door Thu to Sun, 11 to 5"] }), _jsxs("p", { className: "flex gap-2", children: [_jsx(AtSign, { className: "size-4 shrink-0 text-primary" }), " hollinmereestate"] })] })] }), _jsxs("div", { className: "mt-16 flex flex-wrap justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground", children: [_jsxs("p", { children: ["\u00A9 2026 Hollinmere Estate Vineyards Ltd \u00B7 You must be 18 or over to buy wine.", " ", "\u00B7 Built with", " ", _jsx("a", { href: "https://copypasteui.dev", className: "underline underline-offset-2 hover:opacity-80", children: "CopyPasteUI" })] }), _jsxs("p", { children: ["Please enjoy responsibly \u00B7", " ", _jsx("a", { href: "https://www.drinkaware.co.uk", className: "underline underline-offset-2 hover:opacity-80", children: "drinkaware.co.uk" })] })] })] }) }));
}
