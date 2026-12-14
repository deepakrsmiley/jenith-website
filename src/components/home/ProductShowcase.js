import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function ProductShowcase() {
    return (_jsx("section", { id: "products", className: "bg-[#f3efe8] py-24 md:py-36", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx(SectionHeading, { eyebrow: "Products", title: "A catalogue organised around the project.", text: "The catalogue covers blocks, pavers, kerbs, drains, walls, chambers, tanks, culverts, barriers, cover slabs, and custom precast. Open a category for the details needed in a quotation." }), _jsx("div", { className: "mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3", children: products.map((product, index) => (_jsx(ProductCard, { product: product, index: index }, product.slug))) })] }) }));
}
