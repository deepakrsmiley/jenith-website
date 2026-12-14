import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
export function Lightbox({ items, index, onClose, onIndex }) {
    const reduce = useReducedMotion();
    const closeRef = useRef(null);
    const titleId = useId();
    const item = items[index];
    useEffect(() => {
        const previous = document.activeElement;
        closeRef.current?.focus();
        const onKeyDown = (event) => {
            if (event.key === "Escape")
                onClose();
            if (event.key === "ArrowRight")
                onIndex((index + 1) % items.length);
            if (event.key === "ArrowLeft")
                onIndex((index - 1 + items.length) % items.length);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            if (previous instanceof HTMLElement)
                previous.focus();
        };
    }, [index, items.length, onClose, onIndex]);
    if (!item)
        return null;
    return (_jsx(AnimatePresence, { children: _jsx(motion.div, { className: "fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-8", role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, initial: { opacity: reduce ? 1 : 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: reduce ? 0 : 0.25 }, onClick: onClose, children: _jsxs("div", { className: "relative w-full max-w-5xl", onClick: (event) => event.stopPropagation(), children: [_jsx("p", { id: titleId, className: "pr-16 text-[13px] font-medium text-white/75", children: item.product }), _jsx("p", { className: "pr-16 text-[12px] text-white/55", children: item.title }), _jsx(Photo, { id: item.image, alt: item.alt, className: "mt-4 max-h-[72svh] w-full rounded-sm object-contain", sizes: "(min-width: 1024px) 80vw, 100vw", width: 1600, height: 1066 }), _jsxs("p", { className: "mt-3 text-sm text-white/70", children: [index + 1, " of ", items.length] }), _jsxs("button", { ref: closeRef, type: "button", className: "absolute top-0 right-0 flex h-11 w-11 items-center justify-center text-white", onClick: onClose, children: [_jsx("span", { className: "sr-only", children: "Close image" }), _jsx("span", { "aria-hidden": "true", className: "text-2xl leading-none", children: "\u00D7" })] }), items.length > 1 ? (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", className: "absolute top-1/2 left-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white", onClick: () => onIndex((index - 1 + items.length) % items.length), children: [_jsx("span", { className: "sr-only", children: "Previous image" }), _jsx("span", { "aria-hidden": "true", children: "\u2190" })] }), _jsxs("button", { type: "button", className: "absolute top-1/2 right-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white", onClick: () => onIndex((index + 1) % items.length), children: [_jsx("span", { className: "sr-only", children: "Next image" }), _jsx("span", { "aria-hidden": "true", children: "\u2192" })] })] })) : null] }) }) }));
}
