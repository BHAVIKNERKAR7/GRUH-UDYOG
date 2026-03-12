"use client";
import { useApp } from "../../context/AppContext";
import { t } from "../../lib/translations";
import { DELIVERY_RULES, PACKAGING } from "../../lib/google-forms";
import { useRouter } from "next/navigation";

export default function CartDrawer({ isOpen, onClose }) {
  const {
    lang, cart, setQty, removeItem,
    packaging, setPackaging,
    subtotal, packagingCost, deliveryCharge, grandTotal, totalItems,
    premiumExtra,
  } = useApp();
  const router = useRouter();

  const goCheckout = () => { onClose(); router.push("/order"); };

  return (
    <>
      <div className={`cart-overlay${isOpen ? " open" : ""}`} onClick={onClose} />
      <aside className={`cart-drawer${isOpen ? " open" : ""}`} role="dialog" aria-label="Cart">

        <div className="cart-hdr">
          <h2>🛒 {t("yourCart", lang)} ({totalItems})</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div style={{ fontSize: "3rem", marginBottom: 10 }}>🛍️</div>
              <p>{t("emptyCart", lang)}</p>
              <p style={{ fontSize: ".8rem", marginTop: 5, color: "var(--muted)" }}>{t("addProducts", lang)}</p>
            </div>
          ) : (
            <>
              {/* Packaging selector */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: ".82rem", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".5px", color: "var(--muted)" }}>
                  {t("packagingTitle", lang)}
                </div>
                <div className="packaging-row">
                  {["general", "premium"].map((type) => (
                    <div
                      key={type}
                      className={`pkg-option${packaging === type ? " selected" : ""}`}
                      onClick={() => setPackaging(type)}
                    >
                      <div className="pkg-name">{type === "general" ? "📦 " + t("general", lang) : "🎁 " + t("premium", lang)}</div>
                      <div style={{ fontSize: ".72rem", color: "var(--muted)", marginTop: 2 }}>
                        {type === "general" ? t("generalDesc", lang) : t("premiumDesc", lang)}
                      </div>
                      {type === "premium" && (
                        <div className="pkg-extra">{t("premiumExtra", lang)}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart items */}
              {cart.map((item) => {
                const unitPrice = item.price + premiumExtra;
                return (
                  <div className="cart-item" key={item.key}>
                    <div className="ci-emoji">{item.emoji}</div>
                    <div className="ci-info">
                      <div className="ci-name">{item.productName?.[lang] || item.productName?.en || item.name}</div>
                      <div className="ci-variety">{item.varietyName?.[lang] || item.varietyName?.en || ""}</div>
                      <div className="ci-price">₹{unitPrice} × {item.qty} = ₹{unitPrice * item.qty}</div>
                    </div>
                    <div className="qty-row">
                      <button className="qty-btn" onClick={() => item.qty === 1 ? removeItem(item.key) : setQty(item.key, item.qty - 1)}>−</button>
                      <span className="qty-num">{item.qty}</span>
                      <button className="qty-btn" onClick={() => setQty(item.key, item.qty + 1)}>+</button>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        <div className="cart-ftr">
          <div className="cart-row"><span>{t("subtotal", lang)}</span><span className="amt">₹{subtotal}</span></div>
          {packagingCost > 0 && (
            <div className="cart-row"><span>📦 Packaging extra</span><span className="amt">₹{packagingCost}</span></div>
          )}
          <div className="cart-row">
            <span>{t("deliveryCharge", lang)}</span>
            {deliveryCharge === 0
              ? <span className="free">{t("freeDelivery", lang)}</span>
              : <span className="amt">₹{deliveryCharge}</span>
            }
          </div>
          {deliveryCharge > 0 && (
            <div style={{ fontSize: ".75rem", color: "var(--muted)", marginBottom: 4 }}>
              {t("deliveryNote", lang)}
            </div>
          )}
          <div className="cart-row total">
            <span>{t("total", lang)}</span>
            <span style={{ fontSize: "1.3rem", fontFamily: "'Playfair Display',serif", color: "var(--orange)" }}>₹{grandTotal}</span>
          </div>
          <button className="btn-checkout" onClick={goCheckout} disabled={cart.length === 0}>
            {t("checkout", lang)} →
          </button>
        </div>
      </aside>
    </>
  );
}
