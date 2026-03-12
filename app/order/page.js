"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../../context/AppContext";
import { t } from "../../lib/translations";
import { ORDER_FORM_URL, ORDER_FIELDS } from "../../lib/google-forms";
import Navbar from "../../components/layout/Navbar";
import CartDrawer from "../../components/cart/CartDrawer";

export default function OrderPage() {
  const router = useRouter();
  const [cartOpen, setCartOpen] = useState(false);
  const {
    lang, cart, packaging, ref, refLabel,
    subtotal, packagingCost, deliveryCharge, grandTotal,
    premiumExtra, clearCart,
  } = useApp();

  const [form, setForm] = useState({
    name: "", phone: "", addressLine: "",
    city: "", state: "", pincode: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // ── Validation ──
  function validate() {
    const e = {};
    if (!form.name.trim())        e.name = t("nameRequired", lang);
    if (!form.phone.trim())       e.phone = t("phoneRequired", lang);
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = t("phoneInvalid", lang);
    if (!form.addressLine.trim()) e.addressLine = t("addressRequired", lang);
    if (!form.pincode.trim())     e.pincode = t("pincodeRequired", lang);
    else if (!/^\d{6}$/.test(form.pincode.trim())) e.pincode = t("pincodeInvalid", lang);
    if (cart.length === 0)        e.cart = t("cartEmpty", lang);
    return e;
  }

  // ── Build products string ──
  function buildProductsSummary() {
    return cart
      .map((i) => {
        const pName = i.productName?.[lang] || i.productName?.en || "";
        const vName = i.varietyName?.[lang] || i.varietyName?.en || "";
        return `${pName} (${vName}) x${i.qty} @Rs.${i.price + premiumExtra} = Rs.${(i.price + premiumExtra) * i.qty}`;
      })
      .join(" | ");
  }

  // ── Submit ──
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setErrors({}); setSubmitting(true); setSubmitError("");

    try {
      const body = new URLSearchParams();
      body.append(ORDER_FIELDS.customerName,   form.name.trim());
      body.append(ORDER_FIELDS.phone,          form.phone.trim());
      body.append(ORDER_FIELDS.addressLine,    form.addressLine.trim());
      body.append(ORDER_FIELDS.city,           form.city.trim());
      body.append(ORDER_FIELDS.state,          form.state.trim());
      body.append(ORDER_FIELDS.pincode,        form.pincode.trim());
      body.append(ORDER_FIELDS.products,       buildProductsSummary());
      body.append(ORDER_FIELDS.packaging,      packaging === "premium" ? "Premium (+Rs.30/item)" : "General");
      body.append(ORDER_FIELDS.subtotal,       `Rs.${subtotal}`);
      body.append(ORDER_FIELDS.packagingCost,  `Rs.${packagingCost}`);
      body.append(ORDER_FIELDS.deliveryCharge, deliveryCharge === 0 ? "FREE" : `Rs.${deliveryCharge}`);
      body.append(ORDER_FIELDS.orderTotal,     `Rs.${grandTotal}`);
      body.append(ORDER_FIELDS.referralShop,   ref || "direct");
      body.append(ORDER_FIELDS.language,       lang);
      body.append(ORDER_FIELDS.timestamp,      new Date().toLocaleString("en-IN"));

      // no-cors required for Google Forms cross-origin POST
      await fetch(ORDER_FORM_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      clearCart();
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // ── Success ──
  if (submitted) {
    return (
      <>
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <div className="success-page">
          <div className="success-icon">🎉</div>
          <h1>{t("orderPlaced", lang)}</h1>
          <p>{t("orderThank", lang)}</p>
          <p>{t("orderContact", lang)} <strong>{form.phone}</strong></p>
          {refLabel && <div className="lime-badge">🤝 {t("referredBy", lang)}: <strong>{refLabel}</strong></div>}
          <button className="btn-primary" onClick={() => router.push("/")}>{t("backHome", lang)}</button>
        </div>
        <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </>
    );
  }

  // ── Empty cart ──
  if (cart.length === 0) {
    return (
      <>
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
          <div style={{ fontSize: "3rem", marginBottom: 14 }}>🛒</div>
          <h2 style={{ marginBottom: 12 }}>{t("emptyCart", lang)}</h2>
          <button className="btn-primary" onClick={() => router.push("/")}>{t("backHome", lang)}</button>
        </div>
        <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </>
    );
  }

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <div className="order-page">
        <button className="btn-back" onClick={() => router.push("/")}>← {t("backHome", lang)}</button>
        <h1>{t("checkoutTitle", lang)}</h1>
        <p className="sub">{t("checkoutSub", lang)}</p>

        {/* Order summary */}
        <div className="order-summary">
          <div style={{ fontWeight: 700, marginBottom: 12, fontSize: ".82rem", textTransform: "uppercase", letterSpacing: ".6px", color: "var(--muted)" }}>
            Order Summary
          </div>
          {cart.map((item) => (
            <div className="os-row" key={item.key}>
              <span>{item.emoji} {item.productName?.[lang] || item.productName?.en} — {item.varietyName?.[lang] || item.varietyName?.en} ×{item.qty}</span>
              <span>₹{(item.price + premiumExtra) * item.qty}</span>
            </div>
          ))}
          {packagingCost > 0 && (
            <div className="os-row"><span>📦 Premium packaging</span><span>₹{packagingCost}</span></div>
          )}
          <div className="os-row">
            <span>{t("deliveryCharge", lang)}</span>
            <span style={{ color: deliveryCharge === 0 ? "#2e7d32" : "var(--orange)", fontWeight: 700 }}>
              {deliveryCharge === 0 ? t("freeDelivery", lang) : `₹${deliveryCharge}`}
            </span>
          </div>
          <div className="os-total">
            <strong>{t("total", lang)}</strong>
            <span className="amt">₹{grandTotal}</span>
          </div>
        </div>

        {/* Referral info */}
        {refLabel && (
          <div className="ref-info">
            🤝 {t("referralMsg", lang)}: <strong>{refLabel}</strong>
            <span style={{ fontSize: ".75rem", color: "var(--muted)", marginLeft: 6 }}>(auto-recorded)</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Name + Phone */}
          <div className="form-row">
            <div className="form-group">
              <label>{t("fullName", lang)} <span className="req">*</span></label>
              <input type="text" placeholder="e.g. Priya Sharma"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
              {errors.name && <p className="err">⚠ {errors.name}</p>}
            </div>
            <div className="form-group">
              <label>{t("phone", lang)} <span className="req">*</span></label>
              <input type="tel" placeholder={t("phonePlaceholder", lang)}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                autoComplete="tel" />
              {errors.phone && <p className="err">⚠ {errors.phone}</p>}
            </div>
          </div>

          {/* Address */}
          <div className="form-group">
            <label>{t("address", lang)} <span className="req">*</span></label>
            <textarea placeholder={t("addressPlaceholder", lang)}
              value={form.addressLine} onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
              autoComplete="street-address" />
            {errors.addressLine && <p className="err">⚠ {errors.addressLine}</p>}
          </div>

          {/* City + State + Pincode */}
          <div className="form-row" style={{ gridTemplateColumns: "1fr 1fr 120px" }}>
            <div className="form-group">
              <label>{t("city", lang)}</label>
              <input type="text" placeholder="Mumbai" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className="form-group">
              <label>{t("state", lang)}</label>
              <input type="text" placeholder="Maharashtra" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </div>
            <div className="form-group">
              <label>{t("pincode", lang)} <span className="req">*</span></label>
              <input type="text" placeholder={t("pincodePlaceholder", lang)}
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} />
              {errors.pincode && <p className="err">⚠ {errors.pincode}</p>}
            </div>
          </div>

          {errors.cart && <p className="err" style={{ marginBottom: 12 }}>⚠ {errors.cart}</p>}
          {submitError && <div className="alert-err">⚠ {submitError}</div>}

          <button type="submit" className="btn-submit" disabled={submitting}>
            {submitting ? t("ordering", lang) : `${t("placeOrder", lang)} ₹${grandTotal} 🎉`}
          </button>
        </form>
      </div>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
