import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { whyItems } from "@/data/content";
import { LineIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function WhyNexcrete() {
    return (_jsx("section", { id: "why", className: "bg-[#14110e] py-28 text-white md:py-40", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx(SectionHeading, { invert: true, eyebrow: "Why Nexcon Precast", title: "A clear way to specify, review, and supply.", text: "The reasons below describe how an enquiry is handled. They are not claims of market position, lifespan, or certification." }), _jsx("div", { className: "mt-20 grid gap-12 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4", children: whyItems.map((item, index) => (_jsx(Reveal, { delay: index * 0.06, children: _jsxs("article", { className: "h-full", children: [_jsx("span", { className: "text-teal", children: _jsx(LineIcon, { name: item.icon }) }), _jsx("h3", { className: "mt-5 font-display text-[28px] font-medium text-white", children: item.title }), _jsx("p", { className: "mt-2 text-[15px] leading-snug text-white/70", children: item.text })] }) }, item.title))) })] }) }));
}
