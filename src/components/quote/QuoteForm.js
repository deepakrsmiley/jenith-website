import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { products } from "@/data/products";
import { enquiryEndpoint, submitEnquiry, validateEnquiry, } from "@/lib/enquiry";
const emptyFields = {
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    productCategory: "",
    quantity: "",
    deliveryLocation: "",
    expectedDate: "",
    specifications: "",
    consent: false,
};
const steps = [
    {
        title: "How should we reply?",
        text: "Your name, and a phone number or email we can use.",
        keys: ["fullName", "phone", "email"],
    },
    {
        title: "What should we quote?",
        text: "Choose a product and say where it needs to go.",
        keys: ["productCategory", "deliveryLocation", "expectedDate"],
    },
    {
        title: "Anything else?",
        text: "Notes and a drawing are optional. Then send the request.",
        keys: ["consent", "file"],
    },
];
const categories = [
    ...products.map((product) => ({ value: product.slug, label: product.name })),
    { value: "to-be-discussed", label: "Not sure yet" },
];
function todayIso() {
    const now = new Date();
    const month = `${now.getMonth() + 1}`.padStart(2, "0");
    const day = `${now.getDate()}`.padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}
function fieldClass(invalid) {
    return `mt-2 w-full rounded-sm border bg-[#f3efe8] px-4 py-3.5 text-[16px] text-ink outline-none transition-colors ${invalid ? "border-[#9b2c2c] bg-white" : "border-transparent focus:border-ink focus:bg-white"}`;
}
function pickStepErrors(all, step) {
    const next = {};
    for (const key of steps[step].keys) {
        if (all[key])
            next[key] = all[key];
    }
    return next;
}
export function QuoteForm() {
    const [searchParams] = useSearchParams();
    const requested = searchParams.get("product") ?? "";
    const initialCategory = products.some((product) => product.slug === requested) ? requested : "";
    const [fields, setFields] = useState({ ...emptyFields, productCategory: initialCategory });
    const [file, setFile] = useState(null);
    const [errors, setErrors] = useState({});
    const [step, setStep] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState(null);
    const [honeypot, setHoneypot] = useState("");
    const startedAt = useRef(Date.now());
    const fileRef = useRef(null);
    const headingRef = useRef(null);
    const formId = useId();
    const live = Boolean(enquiryEndpoint());
    const current = steps[step];
    useEffect(() => {
        if (initialCategory) {
            setFields((value) => ({ ...value, productCategory: initialCategory }));
        }
    }, [initialCategory]);
    useEffect(() => {
        headingRef.current?.focus();
    }, [step, result]);
    const update = (key, value) => {
        setFields((currentFields) => ({ ...currentFields, [key]: value }));
        setErrors((currentErrors) => ({ ...currentErrors, [key]: undefined }));
    };
    const goNext = () => {
        const nextErrors = pickStepErrors(validateEnquiry(fields, file), step);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length === 0)
            setStep((value) => Math.min(value + 1, steps.length - 1));
    };
    const onSubmit = async (event) => {
        event.preventDefault();
        if (step < steps.length - 1) {
            goNext();
            return;
        }
        const nextErrors = validateEnquiry(fields, file);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            const firstInvalid = steps.findIndex((item) => item.keys.some((key) => nextErrors[key]));
            if (firstInvalid >= 0)
                setStep(firstInvalid);
            return;
        }
        setSubmitting(true);
        const response = await submitEnquiry(fields, file, { honeypot, startedAt: startedAt.current });
        setSubmitting(false);
        setResult(response);
        if (response.status === "demo" || response.status === "sent") {
            setFields({ ...emptyFields, productCategory: initialCategory });
            setFile(null);
            if (fileRef.current)
                fileRef.current.value = "";
            startedAt.current = Date.now();
            setStep(0);
        }
    };
    if (result?.status === "demo" || result?.status === "sent") {
        return (_jsxs("div", { className: "rounded-sm bg-white px-7 py-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.08)] sm:px-12", children: [_jsx("p", { className: "text-[12px] font-medium text-teal", children: "Request noted" }), _jsx("h2", { ref: headingRef, tabIndex: -1, className: "mt-3 text-[36px] leading-[1.05] font-semibold tracking-[-0.04em] text-ink outline-none", children: "Thank you. We have your details." }), _jsxs("p", { className: "mx-auto mt-4 max-w-md text-[17px] leading-relaxed text-muted", children: ["Reference ", result.reference, ".", " ", result.status === "demo"
                            ? "This preview saved the request in this browser only. It has not been sent."
                            : "The enquiry service accepted the request."] }), _jsx("button", { type: "button", className: "mt-8 inline-flex h-12 items-center bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#faf7f2]", onClick: () => setResult(null), children: "Send another request" })] }));
    }
    return (_jsxs("form", { onSubmit: onSubmit, noValidate: true, className: "rounded-sm bg-white px-6 py-7 shadow-[0_30px_80px_rgba(0,0,0,0.08)] sm:px-8 sm:py-9", children: [_jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("p", { className: "text-[13px] font-medium text-muted", children: ["Step ", step + 1, " of ", steps.length] }), _jsx("p", { className: "text-[13px] text-muted", children: current.title })] }), _jsx("div", { className: "mt-3 h-1 overflow-hidden rounded-full bg-[#ebe4da]", "aria-hidden": "true", children: _jsx("div", { className: "h-full rounded-full bg-ink transition-[width] duration-300", style: { width: `${((step + 1) / steps.length) * 100}%` } }) }), _jsx("h2", { ref: headingRef, tabIndex: -1, className: "mt-8 text-[28px] leading-tight font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[32px]", children: current.title }), _jsx("p", { className: "mt-2 text-[15px] leading-relaxed text-muted", children: current.text }), step === 0 && !live ? (_jsx("p", { className: "mt-3 text-[13px] leading-relaxed text-muted", children: "Preview only. The request stays in this browser until a delivery service is connected." })) : null, _jsxs("div", { className: "sr-only", "aria-hidden": "true", children: [_jsx("label", { htmlFor: `${formId}-website`, children: "Website" }), _jsx("input", { id: `${formId}-website`, name: "company_website", tabIndex: -1, autoComplete: "off", value: honeypot, onChange: (event) => setHoneypot(event.target.value) })] }), step === 0 ? (_jsxs("div", { className: "mt-8 grid gap-5", children: [_jsx(Field, { label: "Full name", error: errors.fullName, children: _jsx("input", { className: fieldClass(Boolean(errors.fullName)), name: "fullName", autoComplete: "name", value: fields.fullName, "aria-invalid": Boolean(errors.fullName), onChange: (event) => update("fullName", event.target.value) }) }), _jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [_jsx(Field, { label: "Phone", error: errors.phone, children: _jsx("input", { className: fieldClass(Boolean(errors.phone)), name: "phone", type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "Your mobile number", value: fields.phone, "aria-invalid": Boolean(errors.phone), onChange: (event) => update("phone", event.target.value) }) }), _jsx(Field, { label: "Email", error: errors.email, children: _jsx("input", { className: fieldClass(Boolean(errors.email)), name: "email", type: "email", autoComplete: "email", placeholder: "name@company.com", value: fields.email, "aria-invalid": Boolean(errors.email), onChange: (event) => update("email", event.target.value) }) })] }), _jsx(Field, { label: "Company", hint: "Optional", children: _jsx("input", { className: fieldClass(false), name: "organization", autoComplete: "organization", value: fields.companyName, onChange: (event) => update("companyName", event.target.value) }) })] })) : null, step === 1 ? (_jsxs("div", { className: "mt-8 grid gap-6", children: [_jsxs("fieldset", { children: [_jsx("legend", { className: "text-[13px] font-medium text-ink", children: "Product" }), _jsx("div", { className: "mt-3 grid gap-2 sm:grid-cols-2", children: categories.map((category) => {
                                    const selected = fields.productCategory === category.value;
                                    return (_jsx("button", { type: "button", "aria-pressed": selected, className: `rounded-sm px-4 py-3 text-left text-[15px] leading-snug transition-colors ${selected ? "bg-ink text-white" : "bg-[#f3efe8] text-ink hover:bg-[#ebe4da]"}`, onClick: () => update("productCategory", category.value), children: category.label }, category.value));
                                }) }), errors.productCategory ? _jsx("p", { className: "mt-2 text-[13px] text-[#9b2c2c]", children: errors.productCategory }) : null] }), _jsx(Field, { label: "Delivery location", error: errors.deliveryLocation, children: _jsx("input", { className: fieldClass(Boolean(errors.deliveryLocation)), name: "deliveryLocation", autoComplete: "address-level2", placeholder: "City or site area", value: fields.deliveryLocation, "aria-invalid": Boolean(errors.deliveryLocation), onChange: (event) => update("deliveryLocation", event.target.value) }) }), _jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [_jsx(Field, { label: "Quantity", hint: "Optional", children: _jsx("input", { className: fieldClass(false), name: "quantity", placeholder: "For example, 200", value: fields.quantity, onChange: (event) => update("quantity", event.target.value) }) }), _jsx(Field, { label: "Needed by", hint: "Optional", error: errors.expectedDate, children: _jsx("input", { className: fieldClass(Boolean(errors.expectedDate)), name: "expectedDate", type: "date", min: todayIso(), value: fields.expectedDate, "aria-invalid": Boolean(errors.expectedDate), onChange: (event) => update("expectedDate", event.target.value) }) })] })] })) : null, step === 2 ? (_jsxs("div", { className: "mt-8 grid gap-5", children: [_jsx(Field, { label: "Notes", hint: "Optional. Sizes, drawings, or how the product will be used.", children: _jsx("textarea", { className: `${fieldClass(false)} min-h-28 resize-y`, name: "specifications", value: fields.specifications, onChange: (event) => update("specifications", event.target.value) }) }), _jsxs("div", { children: [_jsx("p", { className: "text-[13px] font-medium text-ink", children: "Drawing" }), _jsx("p", { className: "mt-0.5 text-[12px] text-muted", children: "Optional. PDF, image, DWG, or DXF up to 10 MB." }), _jsx("button", { type: "button", className: "mt-2 flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#f3efe8] px-4 text-[15px] text-ink", onClick: () => fileRef.current?.click(), children: file ? file.name : "Add a file" }), _jsx("input", { ref: fileRef, id: `${formId}-drawing`, className: "sr-only", type: "file", accept: ".pdf,.png,.jpg,.jpeg,.webp,.dwg,.dxf", "aria-invalid": Boolean(errors.file), onChange: (event) => {
                                    setFile(event.target.files?.[0] ?? null);
                                    setErrors((currentErrors) => ({ ...currentErrors, file: undefined }));
                                } }), file ? (_jsx("button", { type: "button", className: "mt-2 text-[13px] text-muted underline", onClick: () => {
                                    setFile(null);
                                    if (fileRef.current)
                                        fileRef.current.value = "";
                                }, children: "Remove file" })) : null, errors.file ? _jsx("p", { className: "mt-2 text-[13px] text-[#9b2c2c]", children: errors.file }) : null, !live ? _jsx("p", { className: "mt-2 text-[12px] text-muted", children: "In this preview the file stays on your device." }) : null] }), _jsxs("label", { className: "flex items-start gap-3 rounded-2xl bg-[#f3efe8] px-4 py-4 text-[14px] leading-relaxed text-ink", children: [_jsx("input", { type: "checkbox", className: "mt-0.5 h-5 w-5 accent-ink", checked: fields.consent, "aria-invalid": Boolean(errors.consent), onChange: (event) => update("consent", event.target.checked) }), _jsxs("span", { children: ["I agree these details may be used to reply to this request.", " ", _jsx(Link, { to: "/privacy", className: "underline underline-offset-4", children: "Privacy Policy" })] })] }), errors.consent ? _jsx("p", { className: "-mt-2 text-[13px] text-[#9b2c2c]", children: errors.consent }) : null] })) : null, result?.status === "error" ? _jsx("p", { className: "mt-5 text-[14px] text-[#9b2c2c]", children: result.message }) : null, result?.status === "spam" ? (_jsx("p", { className: "mt-5 text-[14px] text-[#9b2c2c]", children: "Please wait a few seconds, then try again." })) : null, _jsxs("div", { className: "mt-8 flex items-center justify-between gap-4", children: [step > 0 ? (_jsx("button", { type: "button", className: "text-[14px] text-muted hover:text-ink", onClick: () => setStep((value) => value - 1), children: "Back" })) : (_jsx("span", {})), step < steps.length - 1 ? (_jsx("button", { type: "submit", className: "inline-flex h-12 items-center bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#faf7f2] hover:bg-teal hover:text-ink", children: "Continue" })) : (_jsx("button", { type: "submit", className: "inline-flex h-12 items-center bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#faf7f2] hover:bg-teal hover:text-ink disabled:opacity-70", disabled: submitting, children: submitting ? "Sending" : "Send request" }))] })] }));
}
function Field({ label, hint, error, children, }) {
    return (_jsxs("label", { className: "block", children: [_jsx("span", { className: "text-[13px] font-medium text-ink", children: label }), hint ? _jsx("span", { className: "mt-0.5 block text-[12px] text-muted", children: hint }) : null, children, error ? _jsx("span", { className: "mt-1.5 block text-[13px] text-[#9b2c2c]", children: error }) : null] }));
}
