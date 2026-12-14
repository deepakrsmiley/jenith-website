import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function SectionHeading({ eyebrow, title, text, invert = false, as = "h2" }) {
    const Heading = as;
    return (_jsxs("div", { className: "max-w-3xl", children: [eyebrow ? (_jsxs("p", { className: "flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-teal", children: [_jsx("span", { className: "h-px w-8 bg-teal", "aria-hidden": "true" }), eyebrow] })) : null, _jsx(Heading, { className: `mt-4 text-[42px] leading-[0.98] sm:text-[56px] md:text-[68px] ${invert ? "text-white" : "text-ink"}`, children: title }), text ? (_jsx("p", { className: `mt-6 max-w-xl text-[16px] leading-[1.7] font-light sm:text-[18px] ${invert ? "text-white/65" : "text-muted"}`, children: text })) : null] }));
}
