import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { company } from "@/data/site";
export function Logo({ tone = "dark", compact = false }) {
    const text = tone === "light" ? "text-white" : "text-ink";
    const muted = tone === "light" ? "text-white/70" : "text-muted";
    return (_jsxs("span", { className: `flex items-center gap-3 ${text}`, children: [_jsxs("svg", { viewBox: "0 0 32 32", className: "h-8 w-8 shrink-0", "aria-hidden": "true", children: [_jsx("rect", { x: "2", y: "10", width: "6", height: "20", fill: "currentColor" }), _jsx("rect", { x: "13", y: "2", width: "6", height: "28", fill: "currentColor" }), _jsx("rect", { x: "24", y: "13", width: "6", height: "17", fill: "#a68456" })] }), _jsxs("span", { className: "leading-none", children: [_jsx("span", { className: "block font-display text-[22px] font-medium tracking-[0.01em] whitespace-nowrap", children: company.name }), compact ? null : (_jsx("span", { className: `mt-1 block text-[9px] font-medium uppercase tracking-[0.28em] ${muted}`, children: "Concrete" }))] })] }));
}
