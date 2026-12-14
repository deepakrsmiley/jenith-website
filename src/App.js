import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { Layout } from "@/components/layout/Layout";
import HollinmerePage from "@/pages/HollinmerePage";
import { AboutPage } from "@/pages/AboutPage";
import { ApplicationsPage } from "@/pages/ApplicationsPage";
import { ContactPage } from "@/pages/ContactPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { QuotePage } from "@/pages/QuotePage";
import { TechnicalPage } from "@/pages/TechnicalPage";
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
export default function App() {
    return (_jsx(BrowserRouter, { basename: basename, children: _jsx(ErrorBoundary, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "hollinmere", element: _jsx(Suspense, { fallback: _jsx("div", { className: "grid min-h-svh place-items-center bg-[#f3efe8] text-[#22161a]", children: "Loading Hollinmere Estate." }), children: _jsx(HollinmerePage, {}) }) }), _jsxs(Route, { element: _jsx(Layout, {}), children: [_jsx(Route, { index: true, element: _jsx(HomePage, {}) }), _jsx(Route, { path: "about", element: _jsx(AboutPage, {}) }), _jsx(Route, { path: "products", element: _jsx(ProductsPage, {}) }), _jsx(Route, { path: "products/:slug", element: _jsx(ProductDetailPage, {}) }), _jsx(Route, { path: "technical", element: _jsx(TechnicalPage, {}) }), _jsx(Route, { path: "applications", element: _jsx(ApplicationsPage, {}) }), _jsx(Route, { path: "gallery", element: _jsx(GalleryPage, {}) }), _jsx(Route, { path: "contact", element: _jsx(ContactPage, {}) }), _jsx(Route, { path: "quote", element: _jsx(QuotePage, {}) }), _jsx(Route, { path: "privacy", element: _jsx(PrivacyPage, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFoundPage, {}) })] })] }) }) }));
}
