"use client";
import { useApp } from "../../context/AppContext";
import { t, LANGUAGES } from "../../lib/translations";
import { useRouter } from "next/navigation";

export default function Navbar({ onCartOpen }) {
  const { lang, changeLang, totalItems, grandTotal } = useApp();
  const router = useRouter();

  return (
    <nav className="navbar">
      <button className="navbar-brand" onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer" }}>
        {t("brand", lang).split(" ").slice(0, 1)}{" "}
        <span>{t("brand", lang).split(" ").slice(1).join(" ")}</span>
      </button>

      <div className="navbar-right">
        {/* Language selector */}
        <select
          className="lang-select"
          value={lang}
          onChange={(e) => changeLang(e.target.value)}
          aria-label="Select language"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.flag} {l.label}
            </option>
          ))}
        </select>

        {/* Cart button */}
        <button className="cart-btn" onClick={onCartOpen}>
          <span>🛒</span>
          {totalItems > 0 && (
            <>
              <span className="cart-count">{totalItems}</span>
              <span>₹{grandTotal}</span>
            </>
          )}
          {totalItems === 0 && <span>{t("cart", lang)}</span>}
        </button>
      </div>
    </nav>
  );
}
