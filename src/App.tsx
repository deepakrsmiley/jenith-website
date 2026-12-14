import { Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ErrorBoundary } from "@/components/layout/ErrorBoundary"
import { Layout } from "@/components/layout/Layout"
import HollinmerePage from "@/pages/HollinmerePage"
import { AboutPage } from "@/pages/AboutPage"
import { ApplicationsPage } from "@/pages/ApplicationsPage"
import { ContactPage } from "@/pages/ContactPage"
import { GalleryPage } from "@/pages/GalleryPage"
import { HomePage } from "@/pages/HomePage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { PrivacyPage } from "@/pages/PrivacyPage"
import { ProductDetailPage } from "@/pages/ProductDetailPage"
import { ProductsPage } from "@/pages/ProductsPage"
import { QuotePage } from "@/pages/QuotePage"
import { TechnicalPage } from "@/pages/TechnicalPage"

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ErrorBoundary>
        <Routes>
          <Route
            path="hollinmere"
            element={
              <Suspense fallback={<div className="grid min-h-svh place-items-center bg-[#f3efe8] text-[#22161a]">Loading Hollinmere Estate.</div>}>
                <HollinmerePage />
              </Suspense>
            }
          />
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/:slug" element={<ProductDetailPage />} />
            <Route path="technical" element={<TechnicalPage />} />
            <Route path="applications" element={<ApplicationsPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="quote" element={<QuotePage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
