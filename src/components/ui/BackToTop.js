import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
export function BackToTop() {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 700);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    if (!visible)
        return null;
    return (_jsx("button", { type: "button", className: "fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center bg-[#14110e]/90 text-[#e4d3b8] shadow-lg backdrop-blur-md transition-colors hover:bg-teal hover:text-ink sm:right-7 sm:bottom-7", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }), "aria-label": "Back to top", children: _jsx("svg", { viewBox: "0 0 20 20", className: "h-4 w-4", "aria-hidden": "true", children: _jsx("path", { d: "M10 4v12M5 9l5-5 5 5", fill: "none", stroke: "currentColor", strokeWidth: "1.4" }) }) }));
}
