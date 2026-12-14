import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { getProduct, relatedProducts } from "@/data/products";
import { Lightbox } from "@/components/gallery/Lightbox";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductProfiles } from "@/components/products/ProductProfiles";
import { PageMeta } from "@/components/seo/PageMeta";
import { Button } from "@/components/ui/Button";
import { ImageCycle } from "@/components/ui/ImageCycle";
import { Photo } from "@/components/ui/Photo";
import { NotFoundPage } from "@/pages/NotFoundPage";
export function ProductDetailPage() {
    const { slug } = useParams();
    const product = getProduct(slug);
    const frames = product?.gallery.length ? product.gallery : product ? [product.image] : [];
    const [activeImage, setActiveImage] = useState(0);
    const [lightbox, setLightbox] = useState(null);
    const [hold, setHold] = useState(0);
    const [paused, setPaused] = useState(false);
    const reduce = useReducedMotion();
    useEffect(() => {
        setActiveImage(0);
        setPaused(false);
    }, [slug]);
    useEffect(() => {
        if (reduce || paused || frames.length < 2)
            return;
        const timer = window.setInterval(() => {
            setActiveImage((current) => (current + 1) % frames.length);
        }, 5600);
        return () => window.clearInterval(timer);
    }, [reduce, paused, frames.length, slug, hold]);
    if (!product)
        return _jsx(NotFoundPage, {});
    const gallery = product.gallery.map((image, index) => ({
        id: `${product.slug}-${index}`,
        title: `Photograph ${index + 1}`,
        product: product.name,
        image,
        category: "products",
        aspect: "wide",
        alt: `${product.name} photograph.`,
    }));
    const current = gallery[activeImage] ?? gallery[0];
    const related = relatedProducts(product.slug);
    return (_jsxs(_Fragment, { children: [_jsx(PageMeta, { title: `${product.name} | Nexcon Precast`, description: product.summary }), _jsx(PageHero, { eyebrow: "Products", title: product.name, text: product.summary, image: product.image }), _jsx("section", { className: "bg-white py-16 md:py-24", children: _jsxs("div", { className: "mx-auto grid w-full max-w-[1120px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]", children: [_jsxs("div", { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), children: [_jsx("button", { type: "button", className: "block w-full overflow-hidden rounded-sm text-left shadow-[0_24px_60px_rgba(0,0,0,0.08)]", onClick: () => setLightbox(activeImage), children: _jsx(ImageCycle, { images: frames, alt: current.alt, active: activeImage, frameClassName: "aspect-[4/3]", className: "h-full w-full object-cover", sizes: "(min-width: 1024px) 50vw, 100vw", showIndex: true }) }), _jsx("p", { className: "mt-3 text-[12px] text-muted", children: "Photographs alternate. Hover to pause, or select a frame. Open the large view to inspect it." }), _jsx("div", { className: "mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5", children: gallery.map((item, index) => (_jsx("button", { type: "button", className: `overflow-hidden rounded-xl transition ${index === activeImage ? "ring-2 ring-teal" : "opacity-80 hover:opacity-100"}`, onClick: () => {
                                            setActiveImage(index);
                                            setHold((value) => value + 1);
                                        }, "aria-label": `Show image ${index + 1} of ${product.name}`, "aria-current": index === activeImage, children: _jsx(Photo, { id: item.image, alt: "", className: "aspect-[4/3] w-full object-cover", sizes: "160px", width: 480, height: 360 }) }, item.id))) })] }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-muted", children: _jsx(Link, { to: "/products", className: "hover:text-navy", children: "All products" }) }), product.description.map((paragraph) => (_jsx("p", { className: "mt-4 text-muted", children: paragraph }, paragraph))), _jsx("h2", { className: "mt-8 text-2xl text-ink", children: "Information to include" }), _jsx("dl", { className: "mt-4 border-t border-line", children: product.parameters.map((parameter) => (_jsxs("div", { className: "border-b border-line py-4", children: [_jsx("dt", { className: "font-medium text-ink", children: parameter.label }), _jsx("dd", { className: "mt-1 text-muted", children: parameter.detail })] }, parameter.label))) }), _jsx("h2", { className: "mt-8 text-xl text-ink", children: "Typical applications" }), _jsx("ul", { className: "mt-3 flex flex-wrap gap-2", children: product.suitableFor.map((item) => (_jsx("li", { className: "rounded-full bg-[#f3efe8] px-4 py-2 text-[13px]", children: item }, item))) }), _jsxs("div", { className: "mt-8 flex flex-col gap-3 sm:flex-row", children: [_jsx(Button, { to: `/quote?product=${product.slug}`, arrow: true, children: "Enquire Now" }), _jsx(Button, { to: "/technical", variant: "light", children: "Technical & Quality" })] })] })] }) }), _jsx(ProductProfiles, { product: product }), _jsx("section", { className: "bg-mist py-16", children: _jsxs("div", { className: "mx-auto w-full max-w-[1120px] px-5 sm:px-8", children: [_jsx("h2", { className: "text-2xl text-ink", children: "Related products" }), _jsx("div", { className: "mt-8 grid gap-5 md:grid-cols-3", children: related.map((item, index) => (_jsx(ProductCard, { product: item, index: index }, item.slug))) })] }) }), lightbox !== null ? (_jsx(Lightbox, { items: gallery, index: lightbox, onClose: () => setLightbox(null), onIndex: setLightbox })) : null] }));
}
