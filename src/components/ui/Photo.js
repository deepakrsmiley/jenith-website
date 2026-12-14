import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
import { unsplash } from "@/lib/photos";
export function Photo({ id, alt, className = "", priority = false, sizes = "100vw", width = 1600, height = 1066, }) {
    const [failed, setFailed] = useState(false);
    if (failed) {
        return (_jsx("div", { className: `flex items-end rounded-sm bg-[#1d1d1f] p-4 text-[12px] text-white/70 ${className}`, role: "img", "aria-label": alt, children: "Image unavailable" }));
    }
    const local = id.startsWith("/");
    const imageProps = {
        src: local ? `${import.meta.env.BASE_URL}${id.slice(1)}` : unsplash(id, 1600),
        alt,
        width,
        height,
        className,
        loading: priority ? "eager" : "lazy",
        decoding: "async",
        onError: () => setFailed(true),
    };
    if (!local) {
        imageProps.srcSet = [640, 960, 1280, 1600].map((size) => `${unsplash(id, size)} ${size}w`).join(", ");
        imageProps.sizes = sizes;
    }
    if (priority) {
        imageProps.fetchPriority = "high";
    }
    return _jsx("img", { ...imageProps });
}
