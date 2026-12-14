import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { PageMeta } from "@/components/seo/PageMeta";
import { QuoteForm } from "@/components/quote/QuoteForm";
export function QuotePage() {
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: "Request a Quote | Nexcon Precast", description: "Request a Nexcon Precast quotation with product details, quantity, delivery location, and any drawings." }), _jsx("section", { className: "bg-[#f3efe8] px-5 py-16 sm:px-8 md:py-24", children: _jsxs("div", { className: "mx-auto w-full max-w-[680px]", children: [_jsx("p", { className: "text-[11px] font-medium uppercase tracking-[0.28em] text-teal", children: "Quotation" }), _jsx("h1", { className: "mt-3 text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] text-ink md:text-[56px]", children: "Request a quotation." }), _jsx("p", { className: "mt-4 max-w-lg text-[17px] leading-relaxed text-muted", children: "A short request is enough to begin. A proposal follows review. Sending this does not place an order." }), _jsx("div", { className: "mt-10", children: _jsx(QuoteForm, {}) })] }) })] }));
}
