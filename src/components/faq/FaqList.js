import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { faqs } from "@/data/content";
export function FaqList() {
    const [openId, setOpenId] = useState(faqs[0].id);
    const baseId = useId();
    return (_jsx("div", { className: "border-t border-line", children: faqs.map((item) => {
            const open = openId === item.id;
            const panelId = `${baseId}-${item.id}`;
            const buttonId = `${panelId}-button`;
            return (_jsxs("div", { className: "border-b border-line", children: [_jsx("h3", { children: _jsxs("button", { id: buttonId, type: "button", className: "flex w-full items-center justify-between gap-6 py-5 text-left text-lg text-ink", "aria-expanded": open, "aria-controls": panelId, onClick: () => setOpenId(open ? null : item.id), children: [_jsx("span", { children: item.question }), _jsx("span", { className: "text-teal", "aria-hidden": "true", children: open ? "–" : "+" })] }) }), _jsx("div", { id: panelId, role: "region", "aria-labelledby": buttonId, className: "accordion-panel", "data-open": open, "aria-hidden": open ? undefined : true, inert: open ? undefined : true, children: _jsx("div", { children: _jsx("p", { className: "max-w-3xl pb-5 text-muted", children: item.answer }) }) })] }, item.id));
        }) }));
}
