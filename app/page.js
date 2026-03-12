"use client";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { t } from "../lib/translations";
import Navbar from "../components/layout/Navbar";
import CartDrawer from "../components/cart/CartDrawer";
import ProductCard from "../components/product/ProductCard";

export default function HomePage() {
  const { lang, products, ref, refLabel } = useApp();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      {refLabel && (
        <div className="ref-banner">
          <span>🤝</span>
          <span>{t("referredBy", lang)}: <strong>{refLabel}</strong></span>
        </div>
      )}

      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* Hero */}
      <header className="hero">
        <div className="hero-badge">{t("heroTag", lang)}</div>
        <h1><em>{t("heroTitle", lang).split(",")[0]}</em>{t("heroTitle", lang).includes(",") ? "," + t("heroTitle", lang).split(",").slice(1).join(",") : ""}</h1>
        <p>{t("heroDesc", lang)}</p>
        <div className="hero-note">
          <span>{t("heroBadge", lang)}</span>
        </div>
      </header>

      {/* Products */}
      <main className="section">
        <h2 className="section-title">{t("chooseProducts", lang)}</h2>
        <p className="section-sub">Handcrafted with love — traditional recipes, zero preservatives.</p>
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>

      {/* Delivery query link */}
      <div style={{ textAlign: "center", paddingBottom: 32 }}>
        <a href="/delivery" style={{ color: "var(--orange)", fontWeight: 600, fontSize: ".9rem" }}>
          📦 {t("deliveryQuery", lang)} →
        </a>
      </div>

      <footer className="footer">
        Made with ❤️ by <strong>Homemade Food Market</strong> · Supporting local women entrepreneurs
      </footer>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
