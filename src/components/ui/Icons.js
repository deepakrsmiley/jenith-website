import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function LineIcon({ name }) {
    const common = {
        viewBox: "0 0 32 32",
        className: "h-7 w-7",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.25,
        "aria-hidden": true,
    };
    if (name === "quality") {
        return (_jsxs("svg", { ...common, children: [_jsx("rect", { x: "6", y: "6", width: "20", height: "20" }), _jsx("path", { d: "M11 16.5l3.2 3.2L21.5 12" })] }));
    }
    if (name === "engineering") {
        return (_jsxs("svg", { ...common, children: [_jsx("circle", { cx: "16", cy: "16", r: "4" }), _jsx("path", { d: "M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8" })] }));
    }
    if (name === "project") {
        return (_jsxs("svg", { ...common, children: [_jsx("rect", { x: "5", y: "8", width: "14", height: "18" }), _jsx("rect", { x: "13", y: "4", width: "14", height: "18" })] }));
    }
    return (_jsxs("svg", { ...common, children: [_jsx("path", { d: "M6 8h20v12H11l-5 4V8z" }), _jsx("path", { d: "M11 13h10M11 17h6" })] }));
}
