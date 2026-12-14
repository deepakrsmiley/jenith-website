import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { PageHero } from "@/components/layout/PageHero";
import { PageMeta } from "@/components/seo/PageMeta";
import { TechnicalExplorer } from "@/components/technical/TechnicalExplorer";
export function TechnicalPage() {
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: "Technical & Quality | Nexcon Precast", description: "Enquiry parameters for walls, drains, blocks, pavers, kerbs, chambers, tanks, culverts, barriers, cover slabs, and custom precast." }), _jsx(PageHero, { eyebrow: "Technical & Quality", title: "A specification interface for the details that matter.", text: "Send the parameters for the product you need. Nexcon Precast confirms feasibility and specifications during review. Test reports are not shown unless a document exists.", image: "/catalog/precast/column-stubs.jpg" }), _jsx("section", { className: "bg-white py-16 md:py-24", children: _jsx("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: _jsx(TechnicalExplorer, {}) }) }), _jsx(ProcessTimeline, {})] }));
}
