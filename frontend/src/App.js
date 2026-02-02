import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";
import CompareDrawer from "@/components/product/CompareDrawer";

// Pages
import HomePage from "@/pages/HomePage";
import CollectionPage from "@/pages/CollectionPage";
import ProductPage from "@/pages/ProductPage";
import SearchPage from "@/pages/SearchPage";
import CartPage from "@/pages/CartPage";
import WishlistPage from "@/pages/WishlistPage";
import ComparePage from "@/pages/ComparePage";
import ContactPage from "@/pages/ContactPage";
import AboutPage from "@/pages/AboutPage";

// Placeholder pages
const PlaceholderPage = ({ title }) => (
  <div className="container-wide py-16 text-center">
    <h1 className="text-2xl font-bold mb-4">{title}</h1>
    <p className="text-muted-foreground">Coming soon...</p>
  </div>
);

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <BrowserRouter>
        <Header />
        <main className="flex-1">
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />
            
            {/* Collections */}
            <Route path="/collecties" element={<CollectionPage />} />
            <Route path="/collecties/:handle" element={<CollectionPage />} />
            <Route path="/collecties/:handle/:subHandle" element={<CollectionPage />} />
            
            {/* Products */}
            <Route path="/producten/:handle" element={<ProductPage />} />
            
            {/* Search */}
            <Route path="/zoeken" element={<SearchPage />} />
            
            {/* Cart */}
            <Route path="/winkelwagen" element={<CartPage />} />
            
            {/* Wishlist */}
            <Route path="/verlanglijst" element={<WishlistPage />} />
            
            {/* Compare */}
            <Route path="/vergelijken" element={<ComparePage />} />
            
            {/* Content Pages */}
            <Route path="/over-ons" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/levering" element={<PlaceholderPage title="Levering & Verzending" />} />
            <Route path="/retour" element={<PlaceholderPage title="Retour & Ruilen" />} />
            <Route path="/privacy" element={<PlaceholderPage title="Privacybeleid" />} />
            <Route path="/algemene-voorwaarden" element={<PlaceholderPage title="Algemene Voorwaarden" />} />
            <Route path="/cookies" element={<PlaceholderPage title="Cookie-instellingen" />} />
            <Route path="/faq" element={<PlaceholderPage title="FAQ" />} />
            
            {/* Applications */}
            <Route path="/toepassingen/:handle" element={<CollectionPage />} />
            
            {/* Blog */}
            <Route path="/blog" element={<PlaceholderPage title="Blog" />} />
            <Route path="/blog/:handle" element={<PlaceholderPage title="Blog Post" />} />
            
            {/* Account */}
            <Route path="/account" element={<PlaceholderPage title="Account" />} />
            
            {/* 404 */}
            <Route path="*" element={
              <div className="container-wide py-16 text-center">
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="text-muted-foreground mb-6">Pagina niet gevonden</p>
                <a href="/" className="text-accent hover:underline">Terug naar home</a>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        
        {/* Overlays */}
        <CompareDrawer />
        <CookieBanner />
        <Toaster position="bottom-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
