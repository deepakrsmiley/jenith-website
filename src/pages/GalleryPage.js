import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { GalleryView } from "@/components/gallery/GalleryView";
import { PageHero } from "@/components/layout/PageHero";
import { PageMeta } from "@/components/seo/PageMeta";
export function GalleryPage() {
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: "Gallery | Nexcon Precast", description: "Illustrative photographs of concrete products, construction, manufacturing, infrastructure, and material close-ups." }), _jsx(PageHero, { eyebrow: "Gallery", title: "A visual reference for the products.", text: "Filter by subject and open any photograph. Frames move between yard, product, and installation views.", image: "/catalog/walls/stone-finish.jpg", images: [
                    "/catalog/walls/stone-finish.jpg",
                    "/catalog/walls/retaining-run.jpg",
                    "/catalog/tanks/water-tank-lift.jpg",
                    "/catalog/kerbs/dish-unit.jpg",
                    "/catalog/blocks/solid-block-top.jpg",
                ] }), _jsx("section", { className: "bg-mist py-16 md:py-24", children: _jsx("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: _jsx(GalleryView, {}) }) })] }));
}
