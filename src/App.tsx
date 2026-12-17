import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import ProductPage from './pages/ProductPage'
import ComparePage from './pages/ComparePage'
import GuidePage from './pages/GuidePage'
import GuideDetailPage from './pages/GuideDetailPage'
import SearchPage from './pages/SearchPage'
import AboutPage from './pages/AboutPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import ContactPage from './pages/ContactPage'
import DisclosurePage from './pages/DisclosurePage'
import NotFoundPage from './pages/NotFoundPage'
import { CompareProvider } from './hooks/useCompare'

export default function App() {
  return (
    <BrowserRouter>
      <CompareProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="category/:slug" element={<CategoryPage />} />
          <Route path="product/:slug" element={<ProductPage />} />
          <Route path="compare" element={<ComparePage />} />
          <Route path="guide" element={<GuidePage />} />
          <Route path="guide/:slug" element={<GuideDetailPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="disclosure" element={<DisclosurePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </CompareProvider>
    </BrowserRouter>
  )
}
