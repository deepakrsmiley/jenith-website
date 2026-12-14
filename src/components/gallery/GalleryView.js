import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { galleryFilters, galleryItems } from "@/data/gallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Photo } from "@/components/ui/Photo";
const aspectClass = {
    wide: "aspect-[4/3]",
    tall: "aspect-[3/4]",
    square: "aspect-square",
};
export function GalleryView() {
    const [filter, setFilter] = useState("all");
    const [openIndex, setOpenIndex] = useState(null);
    const visible = useMemo(() => (filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter)), [filter]);
    return (_jsxs("div", { children: [_jsx("div", { className: "flex gap-2 overflow-x-auto pb-2", role: "toolbar", "aria-label": "Gallery filters", children: galleryFilters.map((item) => {
                    const selected = filter === item.id;
                    return (_jsx("button", { type: "button", "aria-pressed": selected, className: `h-9 shrink-0 px-4 text-[11px] font-medium uppercase tracking-[0.16em] ${selected ? "bg-ink text-[#faf7f2]" : "bg-[#ebe4da] text-ink"}`, onClick: () => {
                            setFilter(item.id);
                            setOpenIndex(null);
                        }, children: item.label }, item.id));
                }) }), _jsx("div", { className: "masonry mt-6", children: visible.map((item, index) => (_jsxs("article", { className: "masonry-item", children: [_jsx("button", { type: "button", className: "group block w-full overflow-hidden rounded-sm text-left shadow-[0_16px_40px_rgba(0,0,0,0.06)]", onClick: () => setOpenIndex(index), children: _jsx(Photo, { id: item.image, alt: item.alt, className: `${aspectClass[item.aspect]} w-full object-cover transition duration-700 group-hover:scale-[1.04]`, sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" }) }), _jsx("span", { className: "mt-3 block text-[15px] font-medium text-ink", children: item.product }), _jsx("span", { className: "mt-1 block text-[12px] text-muted", children: item.title })] }, item.id))) }), openIndex !== null ? (_jsx(Lightbox, { items: visible, index: openIndex, onClose: () => setOpenIndex(null), onIndex: setOpenIndex })) : null] }));
}
