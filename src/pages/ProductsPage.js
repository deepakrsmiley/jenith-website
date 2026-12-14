import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { products } from "@/data/products";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/products/ProductCard";
import { PageMeta } from "@/components/seo/PageMeta";
export function ProductsPage() {
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: "Products | Nexcon Precast", description: "Precast walls, blocks, pavers, kerbs, drains, chambers, water tanks, culverts, crash barriers, cover slabs, and custom concrete products." }), _jsx(PageHero, { eyebrow: "Products", title: "Precast and concrete products for the work in front of you.", text: "Each category explains the information a quotation needs. Dimensions, grades, and availability are confirmed during review.", image: "/catalog/walls/installation.jpg", images: [
                    "/catalog/walls/installation.jpg",
                    "/catalog/walls/retaining-trench.jpg",
                    "/catalog/drains/u-drain-covers.jpg",
                    "/catalog/tanks/water-tank-lift.jpg",
                    "/catalog/blocks/solid-block-side.jpg",
                    "/catalog/precast/poles.jpg",
                ] }), _jsx("section", { className: "bg-[#f3efe8] py-20 md:py-32", children: _jsx("div", { className: "mx-auto grid w-full max-w-[1120px] gap-x-8 gap-y-16 px-5 sm:px-8 md:grid-cols-2 xl:grid-cols-3", children: products.map((product, index) => (_jsx(ProductCard, { product: product, index: index }, product.slug))) }) })] }));
}
