import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { announcement, company, navItems } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
function isActive(to, pathname) {
    if (to === "/")
        return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
}
export function Header({ onHeight }) {
    const location = useLocation();
    const shellRef = useRef(null);
    const panelRef = useRef(null);
    const menuButtonRef = useRef(null);
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const isHome = location.pathname === "/";
    const solid = !isHome || scrolled || open;
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => {
        const element = shellRef.current;
        if (!element)
            return;
        const publish = () => onHeight(element.offsetHeight);
        publish();
        const observer = new ResizeObserver(publish);
        observer.observe(element);
        return () => observer.disconnect();
    }, [onHeight]);
    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);
    useEffect(() => {
        if (!open)
            return;
        const panel = panelRef.current;
        const focusable = panel?.querySelectorAll("a, button");
        focusable?.[0]?.focus();
        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                setOpen(false);
                menuButtonRef.current?.focus();
                return;
            }
            if (event.key !== "Tab" || !focusable || focusable.length === 0)
                return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            }
            else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);
    const linkClass = (to) => {
        const active = isActive(to, location.pathname);
        return `relative py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${active ? "text-teal" : solid ? "text-ink/60 hover:text-ink" : "text-white/70 hover:text-white"}`;
    };
    return (_jsxs("div", { ref: shellRef, className: `fixed inset-x-0 top-0 z-50 ${solid ? "border-b border-line bg-[#faf7f2]/88 backdrop-blur-2xl" : ""}`, children: [_jsx("div", { className: `overflow-hidden px-5 py-2.5 text-center text-[10px] font-medium tracking-[0.16em] whitespace-nowrap text-ellipsis uppercase sm:tracking-[0.28em] ${solid ? "text-muted" : "bg-black/45 text-white/75 backdrop-blur-md"}`, children: announcement }), _jsx("header", { className: "transition-colors duration-300", children: _jsxs("div", { className: "mx-auto flex h-12 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8", children: [_jsx(Link, { to: "/", className: "shrink-0 rounded-sm", "aria-label": `${company.name} home`, children: _jsx(Logo, { tone: solid ? "dark" : "light" }) }), _jsx("nav", { className: "hidden items-center gap-5 xl:flex", "aria-label": "Primary", children: navItems.map((item) => (_jsx(Link, { to: item.to, className: linkClass(item.to), "aria-current": isActive(item.to, location.pathname) ? "page" : undefined, children: item.label }, item.to))) }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Link, { to: "/quote", className: `hidden h-10 items-center px-5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 sm:inline-flex ${solid ? "bg-ink text-[#faf7f2] hover:bg-teal hover:text-ink" : "bg-transparent text-white ring-1 ring-inset ring-white/50 hover:bg-[#faf7f2] hover:text-ink"}`, children: "Request a Quote" }), _jsxs("button", { ref: menuButtonRef, type: "button", className: `inline-flex h-11 w-11 items-center justify-center xl:hidden ${solid ? "text-navy" : "text-white"}`, "aria-expanded": open, "aria-controls": panelId, onClick: () => setOpen((value) => !value), children: [_jsx("span", { className: "sr-only", children: open ? "Close menu" : "Open menu" }), _jsxs("span", { className: "relative block h-3.5 w-5", "aria-hidden": "true", children: [_jsx("span", { className: `absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}` }), _jsx("span", { className: `absolute top-1.5 left-0 h-px w-5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}` }), _jsx("span", { className: `absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}` })] })] })] })] }) }), open ? (_jsx("div", { ref: panelRef, id: panelId, className: "menu-panel max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-line bg-[#faf7f2]/96 backdrop-blur-2xl xl:hidden", children: _jsxs("nav", { className: "mx-auto flex w-full max-w-[1240px] flex-col px-5 py-4 sm:px-8", "aria-label": "Mobile", children: [navItems.map((item) => (_jsx(Link, { to: item.to, className: "border-b border-line py-4 font-display text-[32px] font-medium text-ink", "aria-current": isActive(item.to, location.pathname) ? "page" : undefined, children: item.label }, item.to))), _jsx(Link, { to: "/quote", className: "mt-6 inline-flex h-12 items-center justify-center bg-ink px-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#faf7f2]", children: "Request a Quote" })] }) })) : null] }));
}
