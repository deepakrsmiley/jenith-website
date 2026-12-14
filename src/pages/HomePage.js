import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { company } from "@/data/site";
import { technicalGroups } from "@/data/content";
import { galleryItems } from "@/data/gallery";
import { ApplicationGrid } from "@/components/applications/ApplicationGrid";
import { ContactSection } from "@/components/contact/ContactSection";
import { FaqList } from "@/components/faq/FaqList";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { WhyNexcrete } from "@/components/home/WhyNexcrete";
import { PageMeta } from "@/components/seo/PageMeta";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function HomePage() {
    const preview = galleryItems.slice(0, 6);
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: company.name,
        slogan: company.tagline,
        description: company.summary,
    };
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: "Nexcon Precast | Concrete Solutions", description: "Reliable precast concrete and construction material solutions for industrial, commercial, residential, and infrastructure projects." }), _jsx("script", { type: "application/ld+json", children: JSON.stringify(structuredData) }), _jsx(Hero, {}), _jsx(Introduction, {}), _jsx(ProductShowcase, {}), _jsx("section", { id: "technical", className: "bg-white py-24 md:py-36", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx(SectionHeading, { eyebrow: "Technical & quality", title: "Specifications are confirmed for the enquiry.", text: "Use the parameters below when you request a quotation. Confirmed values are issued after technical review. This site does not publish a fixed schedule of sizes or grades." }), _jsx("div", { className: "mt-10 grid gap-4 md:grid-cols-2", children: technicalGroups.map((group) => (_jsxs("article", { className: "rounded-sm bg-[#f3efe8] p-6", children: [_jsx("h3", { className: "text-xl text-ink", children: group.title }), _jsx("ul", { className: "mt-3 space-y-1 text-muted", children: group.parameters.map((parameter) => (_jsx("li", { children: parameter.name }, parameter.name))) })] }, group.id))) }), _jsx(Link, { to: "/technical", className: "mt-8 inline-flex min-h-11 items-center text-[15px] font-medium text-teal", children: "Open the technical comparison" })] }) }), _jsx(ProcessTimeline, {}), _jsx("section", { id: "applications", className: "bg-white py-24 md:py-36", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx(SectionHeading, { eyebrow: "Applications", title: "Where these products are typically considered.", text: "Yard and installation photographs for the settings these products are built for." }), _jsx("div", { className: "mt-10", children: _jsx(ApplicationGrid, {}) })] }) }), _jsx("section", { id: "gallery", className: "bg-[#f3efe8] py-24 md:py-36", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx(SectionHeading, { eyebrow: "Gallery", title: "Products, yard, and installation.", text: "Photographs from the casting yard and from site installation, grouped with the product they belong to." }), _jsx("div", { className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: preview.map((item) => (_jsxs("figure", { children: [_jsx("div", { className: "overflow-hidden rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.08)]", children: _jsx(Photo, { id: item.image, alt: item.alt, className: "aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]", sizes: "(min-width: 1024px) 33vw, 50vw" }) }), _jsx("figcaption", { className: "mt-2 text-sm text-muted", children: item.product })] }, item.id))) }), _jsx(Link, { to: "/gallery", className: "mt-8 inline-flex min-h-11 items-center text-[15px] font-medium text-teal", children: "View the gallery" })] }) }), _jsx(WhyNexcrete, {}), _jsx("section", { id: "faq", className: "bg-white py-24 md:py-36", children: _jsxs("div", { className: "mx-auto w-full max-w-[860px] px-5 sm:px-8", children: [_jsx(SectionHeading, { eyebrow: "Questions", title: "Practical answers before you enquire." }), _jsx("div", { className: "mt-8", children: _jsx(FaqList, {}) })] }) }), _jsx(ContactSection, {})] }));
}
