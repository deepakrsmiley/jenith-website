import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { QuoteForm } from "@/components/quote/QuoteForm";
export function ContactSection() {
    return (_jsx("section", { id: "contact", className: "bg-[#f3efe8] py-24 md:py-32", children: _jsxs("div", { className: "mx-auto w-full max-w-[680px] px-5 sm:px-8", children: [_jsx("p", { className: "text-[11px] font-medium uppercase tracking-[0.28em] text-teal", children: "Quotation" }), _jsx("h2", { className: "mt-3 text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] text-ink md:text-[52px]", children: "Request a quotation." }), _jsx("p", { className: "mt-4 max-w-lg text-[17px] leading-relaxed text-muted", children: "Three short steps. Tell us who you are, what you need, and where it should go." }), _jsx("div", { className: "mt-10", children: _jsx(QuoteForm, {}) })] }) }));
}
