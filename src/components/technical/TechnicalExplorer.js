import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { comparisonColumns, comparisonRows, technicalDocuments, technicalGroups, } from "@/data/content";
import { Button } from "@/components/ui/Button";
export function TechnicalExplorer() {
    const [activeId, setActiveId] = useState(technicalGroups[0].id);
    const activeIndex = Math.max(0, technicalGroups.findIndex((group) => group.id === activeId));
    const active = technicalGroups[activeIndex];
    const move = (direction) => {
        const next = (activeIndex + direction + technicalGroups.length) % technicalGroups.length;
        setActiveId(technicalGroups[next].id);
    };
    return (_jsxs("div", { id: "specifications", children: [_jsx("div", { className: "flex gap-2 overflow-x-auto pb-2", role: "tablist", "aria-label": "Enquiry parameters by product", onKeyDown: (event) => {
                    if (event.key === "ArrowRight") {
                        event.preventDefault();
                        move(1);
                    }
                    if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        move(-1);
                    }
                }, children: technicalGroups.map((group) => {
                    const selected = group.id === active.id;
                    return (_jsx("button", { type: "button", role: "tab", id: `tab-${group.id}`, "aria-selected": selected, "aria-controls": `panel-${group.id}`, tabIndex: selected ? 0 : -1, className: `h-9 shrink-0 px-4 text-[11px] font-medium uppercase tracking-[0.16em] ${selected ? "bg-ink text-[#faf7f2]" : "bg-[#ebe4da] text-muted"}`, onClick: () => setActiveId(group.id), children: group.title }, group.id));
                }) }), _jsxs("div", { role: "tabpanel", id: `panel-${active.id}`, "aria-labelledby": `tab-${active.id}`, className: "grid gap-10 py-8 lg:grid-cols-[0.8fr_1.2fr]", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-2xl text-ink", children: active.title }), _jsx("p", { className: "mt-3 text-muted", children: active.summary }), _jsx("p", { className: "mt-4 text-sm leading-relaxed text-muted", children: "These fields describe what to send. They are not published dimensions, grades, or certifications." }), _jsx("div", { className: "mt-6", children: _jsx(Button, { to: `/quote?product=${active.productSlug}`, arrow: true, children: "Enquire about this category" }) })] }), _jsx("dl", { children: active.parameters.map((parameter) => (_jsxs("div", { className: "border-t border-line py-4", children: [_jsx("dt", { className: "font-medium text-ink", children: parameter.name }), _jsx("dd", { className: "mt-1 text-muted", children: parameter.note })] }, parameter.name))) })] }), _jsxs("div", { className: "mt-4", children: [_jsx("h3", { className: "text-2xl text-ink", children: "Comparison of enquiry parameters" }), _jsx("p", { className: "mt-3 max-w-3xl text-muted", children: "The table lists the information each product group needs. It does not state tested values or compliance with a standard." }), _jsx("div", { className: "mt-6 overflow-x-auto rounded-sm bg-white", children: _jsxs("table", { className: "w-full min-w-[760px] border-collapse text-left text-sm", children: [_jsx("caption", { className: "sr-only", children: "Enquiry parameters compared across product groups" }), _jsx("thead", { className: "bg-mist text-navy", children: _jsxs("tr", { children: [_jsx("th", { scope: "col", className: "px-4 py-3 font-medium", children: "Parameter" }), comparisonColumns.map((column) => (_jsx("th", { scope: "col", className: "px-4 py-3 font-medium", children: column.label }, column.key)))] }) }), _jsx("tbody", { children: comparisonRows.map((row) => (_jsxs("tr", { className: "border-t border-line align-top", children: [_jsx("th", { scope: "row", className: "px-4 py-4 font-medium text-ink", children: row.parameter }), comparisonColumns.map((column) => (_jsx("td", { className: "px-4 py-4 text-muted", children: row.values[column.key] }, column.key)))] }, row.parameter))) })] }) })] }), _jsxs("div", { id: "documents", className: "mt-12 rounded-sm bg-[#f3efe8] p-6 sm:p-8", children: [_jsx("h3", { className: "text-2xl text-ink", children: "Technical documents" }), technicalDocuments.length === 0 ? (_jsx("p", { className: "mt-3 max-w-3xl text-muted", children: "No technical documents are available for download. Data sheets, drawings, and test records are added here only when the file exists, and are otherwise shared against a specific enquiry." })) : (_jsx("ul", { className: "mt-4 divide-y divide-line border-y border-line", children: technicalDocuments.map((document) => (_jsxs("li", { className: "flex items-center justify-between gap-4 py-3", children: [_jsxs("span", { children: [document.title, _jsx("span", { className: "ml-2 text-sm text-muted", children: document.format })] }), _jsx("a", { href: document.href, download: true, className: "text-sm font-medium text-corp", children: "Download" })] }, document.href))) })), _jsx(Link, { to: "/quote", className: "mt-5 inline-flex text-sm font-medium text-navy underline decoration-teal underline-offset-4", children: "Request documents with your quotation" })] })] }));
}
