import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ApplicationGrid } from "@/components/applications/ApplicationGrid";
import { PageHero } from "@/components/layout/PageHero";
import { PageMeta } from "@/components/seo/PageMeta";
import { Button } from "@/components/ui/Button";
export function ApplicationsPage() {
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: "Applications | Nexcon Precast", description: "Possible applications for Nexcon Precast products across residential, commercial, industrial, infrastructure, drainage, and paving work." }), _jsx(PageHero, { eyebrow: "Applications", title: "Settings where the products are commonly considered.", text: "These photographs show the products in the yard and during installation, across the kinds of work the catalogue supports.", image: "/catalog/walls/installation.jpg", images: [
                    "/catalog/walls/installation.jpg",
                    "/catalog/walls/retaining-trench.jpg",
                    "/catalog/drains/u-drain-covers.jpg",
                    "/catalog/tanks/water-tank-lift.jpg",
                ] }), _jsx("section", { className: "bg-white py-16 md:py-24", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx(ApplicationGrid, { variant: "full" }), _jsx("div", { className: "mt-12", children: _jsx(Button, { to: "/quote", arrow: true, children: "Discuss an application" }) })] }) })] }));
}
