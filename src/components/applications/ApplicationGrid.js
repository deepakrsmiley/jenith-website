import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { applications } from "@/data/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
export function ApplicationGrid({ variant = "preview" }) {
    return (_jsx("div", { className: `grid gap-4 ${variant === "full" ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`, children: applications.map((item, index) => (_jsx(Reveal, { delay: index * 0.05, children: _jsx("article", { className: "group overflow-hidden rounded-sm bg-black", children: _jsxs("div", { className: "relative", children: [_jsx(Photo, { id: item.image, alt: `${item.title}. ${item.caption}`, className: `w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${variant === "full" ? "aspect-[16/10]" : "aspect-[4/3]"}`, sizes: variant === "full" ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 50vw" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }), _jsxs("div", { className: "absolute inset-x-0 bottom-0 p-5 text-white", children: [_jsx("h3", { className: "font-display text-[28px] font-medium text-white", children: item.title }), _jsx("p", { className: "mt-1 text-[14px] leading-snug text-white/80", children: item.caption })] })] }) }) }, item.slug))) }));
}
