import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { benefits } from "@/data/content";
import { introFrames } from "@/data/gallery";
import { company } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { ImageCycle } from "@/components/ui/ImageCycle";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function Introduction() {
    return (_jsx("section", { id: "introduction", className: "bg-white py-24 md:py-36", children: _jsxs("div", { className: "mx-auto grid w-full max-w-[1120px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]", children: [_jsx(Reveal, { children: _jsx("div", { className: "relative", children: _jsx(ImageCycle, { images: introFrames, alt: "Precast wall panels, columns, and chambers.", frameClassName: "aspect-[4/5] w-full rounded-sm shadow-[0_30px_80px_rgba(28,24,20,0.14)] sm:aspect-[5/4]", className: "h-full w-full object-cover", sizes: "(min-width: 1024px) 50vw, 100vw", interval: 6200, startAt: 2, showIndex: true }) }) }), _jsxs(Reveal, { delay: 0.08, children: [_jsx(SectionHeading, { eyebrow: `About ${company.name}`, title: "Building Trust Through Concrete Expertise.", text: company.introduction }), _jsx("div", { className: "mt-8 border-t border-line", children: benefits.map((benefit) => (_jsxs("div", { className: "grid grid-cols-[auto_1fr] gap-4 border-b border-line py-4", children: [_jsx("span", { className: "pt-1 text-[13px] font-medium text-teal", children: benefit.number }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg text-ink", children: benefit.title }), _jsx("p", { className: "mt-1 text-muted", children: benefit.text })] })] }, benefit.number))) }), _jsx("div", { className: "mt-8", children: _jsx(Button, { to: "/about", variant: "light", arrow: true, children: "About Our Company" }) })] })] }) }));
}
