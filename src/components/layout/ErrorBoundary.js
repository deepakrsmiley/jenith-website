import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component } from "react";
export class ErrorBoundary extends Component {
    state = { hasError: false };
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error, info) {
        console.error(error, info);
    }
    render() {
        if (this.state.hasError) {
            return (_jsxs("div", { className: "mx-auto max-w-xl px-5 py-24 text-center", children: [_jsx("h1", { className: "text-3xl text-ink", children: "This page could not be displayed." }), _jsx("p", { className: "mt-4 text-muted", children: "Reload the page. If it continues, the last change on this screen needs a correction." }), _jsx("button", { type: "button", className: "mt-6 inline-flex h-12 items-center bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#faf7f2]", onClick: () => window.location.reload(), children: "Reload" })] }));
        }
        return this.props.children;
    }
}
