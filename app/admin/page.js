"use client";
import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { t } from "../../lib/translations";
import { ADMIN_PASSWORD } from "../../lib/google-forms";
import Navbar from "../../components/layout/Navbar";

const EMPTY_PRODUCT = {
  id: "", name: { en: "", hi: "", mr: "", bn: "" },
  desc: { en: "", hi: "", mr: "", bn: "" },
  emoji: "🍱", basePrice: 100,
  tag: { en: "", hi: "", mr: "", bn: "" },
  carousel: [{ type: "emoji", content: "🍱", caption: { en: "", hi: "", mr: "", bn: "" } }],
  varieties: [{ id: "", name: { en: "", hi: "", mr: "", bn: "" }, desc: { en: "", hi: "", mr: "", bn: "" }, price: 100, emoji: "🍱" }],
  reviews: [],
};

export default function AdminPage() {
  const { lang, products, addProduct, updateProduct, deleteProduct, approveReview, deleteReview, adminAuthed, setAdminAuthed } = useApp();

  const [password, setPassword] = useState("");
  const [pwError, setPwError] = useState(false);
  const [activeTab, setActiveTab] = useState("products");
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [published, setPublished] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // ── Login ──
  if (!adminAuthed) {
    return (
      <>
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <div style={{ maxWidth: 360, margin: "80px auto", padding: "0 20px", textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔐</div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", marginBottom: 20 }}>{t("adminLogin", lang)}</h1>
          <input
            type="password"
            placeholder={t("adminPassword", lang)}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && tryLogin()}
            style={{ width: "100%", border: "2px solid var(--grey-mid)", borderRadius: 10, padding: "12px 14px", fontSize: ".95rem", outline: "none", marginBottom: 10 }}
          />
          {pwError && <p style={{ color: "#d32f2f", fontSize: ".82rem", marginBottom: 8 }}>⚠ {t("wrongPassword", lang)}</p>}
          <button
            style={{ width: "100%", background: "var(--orange)", color: "#fff", border: "none", borderRadius: 50, padding: 14, fontWeight: 700, cursor: "pointer", fontSize: ".95rem" }}
            onClick={tryLogin}
          >
            {t("adminLoginBtn", lang)}
          </button>
        </div>
      </>
    );

    function tryLogin() {
      if (password === ADMIN_PASSWORD) { setAdminAuthed(true); setPwError(false); }
      else setPwError(true);
    }
  }

  function tryLogin() {
    if (password === ADMIN_PASSWORD) { setAdminAuthed(true); setPwError(false); }
    else setPwError(true);
  }

  function handlePublish() {
    // Products already saved to localStorage in context. Show confirmation.
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  }

  function openEdit(p) { setEditingProduct(JSON.parse(JSON.stringify(p))); setIsNew(false); }
  function openNew()   { setEditingProduct(JSON.parse(JSON.stringify(EMPTY_PRODUCT))); setIsNew(true); }
  function closeModal(){ setEditingProduct(null); }

  function saveProduct() {
    if (!editingProduct.id.trim() || !editingProduct.name.en.trim()) return;
    if (isNew) addProduct(editingProduct);
    else       updateProduct(editingProduct);
    closeModal();
  }

  function updateField(path, value) {
    const keys = path.split(".");
    setEditingProduct((prev) => {
      const clone = JSON.parse(JSON.stringify(prev));
      let ref = clone;
      for (let i = 0; i < keys.length - 1; i++) ref = ref[keys[i]];
      ref[keys[keys.length - 1]] = value;
      return clone;
    });
  }

  function addVariety() {
    setEditingProduct((prev) => ({
      ...prev,
      varieties: [...prev.varieties, { id: `v${Date.now()}`, name: { en: "", hi: "", mr: "", bn: "" }, desc: { en: "", hi: "", mr: "", bn: "" }, price: 100, emoji: "🍱" }],
    }));
  }

  function removeVariety(idx) {
    setEditingProduct((prev) => ({ ...prev, varieties: prev.varieties.filter((_, i) => i !== idx) }));
  }

  function updateVariety(idx, field, langCode, value) {
    setEditingProduct((prev) => {
      const clone = JSON.parse(JSON.stringify(prev));
      if (langCode) clone.varieties[idx][field][langCode] = value;
      else clone.varieties[idx][field] = value;
      return clone;
    });
  }

  const LANG_CODES = ["en", "hi", "mr", "bn"];

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <div className="admin-page">
        <h1>{t("adminTitle", lang)}</h1>
        <p style={{ color: "var(--muted)", marginBottom: 24, fontSize: ".9rem" }}>
          Logged in as Admin · <button onClick={() => setAdminAuthed(false)} style={{ color: "var(--orange)", background: "none", border: "none", cursor: "pointer", fontWeight: 600, fontSize: ".88rem" }}>Logout</button>
        </p>

        {/* Tabs */}
        <div className="admin-tabs">
          {[
            { key: "products", label: t("manageProducts", lang) },
            { key: "reviews", label: t("manageReviews", lang) },
          ].map((tab) => (
            <button key={tab.key} className={`admin-tab${activeTab === tab.key ? " active" : ""}`} onClick={() => setActiveTab(tab.key)}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Products Tab ── */}
        {activeTab === "products" && (
          <>
            <button
              onClick={openNew}
              style={{ background: "var(--orange)", color: "#fff", border: "none", borderRadius: 50, padding: "10px 22px", fontWeight: 700, cursor: "pointer", marginBottom: 18, fontSize: ".88rem" }}
            >
              + {t("addProduct", lang)}
            </button>

            {products.map((p) => (
              <div className="admin-card" key={p.id}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: "2rem" }}>{p.emoji}</span>
                  <div>
                    <h3 style={{ margin: 0 }}>{p.name?.en} <span style={{ fontSize: ".8rem", color: "var(--muted)" }}>({p.id})</span></h3>
                    <div style={{ fontSize: ".78rem", color: "var(--muted)", marginTop: 2 }}>
                      {p.varieties?.length} varieties · ₹{p.varieties?.[0]?.price}+
                    </div>
                  </div>
                </div>
                <div className="admin-actions">
                  <button className="btn-sm btn-edit" onClick={() => openEdit(p)}>✏️ {t("editProduct", lang)}</button>
                  <button className="btn-sm btn-delete" onClick={() => { if (confirm(`Delete ${p.name?.en}?`)) deleteProduct(p.id); }}>🗑 {t("deleteProduct", lang)}</button>
                </div>
              </div>
            ))}

            <button className="btn-publish" onClick={handlePublish}>💾 {t("publishChanges", lang)}</button>
            {published && <div className="published-toast">✅ {t("published", lang)}</div>}
          </>
        )}

        {/* ── Reviews Tab ── */}
        {activeTab === "reviews" && (
          <>
            <p style={{ color: "var(--muted)", fontSize: ".88rem", marginBottom: 20 }}>
              Only approved reviews show on the storefront. All customer-submitted reviews need your approval.
            </p>
            {products.map((p) => (
              <div key={p.id}>
                <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: ".95rem", marginBottom: 10, color: "var(--muted)" }}>
                  {p.emoji} {p.name?.en}
                </h3>
                {(!p.reviews || p.reviews.length === 0) && (
                  <p style={{ fontSize: ".82rem", color: "var(--muted)", marginBottom: 12 }}>No reviews yet.</p>
                )}
                {(p.reviews || []).map((r) => (
                  <div className="admin-card" key={r.id} style={{ padding: "12px 16px" }}>
                    <div style={{ fontWeight: 700, fontSize: ".82rem", color: "var(--orange)" }}>— {r.author}</div>
                    <div style={{ fontSize: ".82rem", marginTop: 3 }}>{r.text}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <span style={{ fontSize: ".75rem", padding: "2px 8px", borderRadius: 50, background: r.approved ? "#e8f5e9" : "#fff9f0", color: r.approved ? "#2e7d32" : "#e65100", fontWeight: 700 }}>
                        {r.approved ? "✓ Approved" : "⏳ Pending"}
                      </span>
                      {!r.approved && (
                        <button className="btn-sm btn-approve" onClick={() => approveReview(p.id, r.id)}>✓ Approve</button>
                      )}
                      <button className="btn-sm btn-delete" onClick={() => { if (confirm("Delete this review?")) deleteReview(p.id, r.id); }}>🗑 Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <button className="btn-publish" onClick={handlePublish}>💾 {t("publishChanges", lang)}</button>
            {published && <div className="published-toast">✅ {t("published", lang)}</div>}
          </>
        )}
      </div>

      {/* ── Edit / Add Product Modal ── */}
      {editingProduct && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h2>{isNew ? `➕ ${t("addProduct", lang)}` : `✏️ ${t("editProduct", lang)}`}</h2>

            <div className="form-group">
              <label>Product ID (no spaces, e.g. "aachar")</label>
              <input value={editingProduct.id} onChange={(e) => updateField("id", e.target.value.toLowerCase().replace(/\s/g, "-"))} disabled={!isNew} />
            </div>
            <div className="form-group">
              <label>Emoji</label>
              <input value={editingProduct.emoji} onChange={(e) => updateField("emoji", e.target.value)} style={{ width: 80 }} />
            </div>

            <div style={{ fontWeight: 700, fontSize: ".82rem", margin: "14px 0 10px", textTransform: "uppercase", letterSpacing: ".5px", color: "var(--muted)" }}>
              Product Name (all languages)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {LANG_CODES.map((lc) => (
                <div className="form-group" key={lc} style={{ marginBottom: 10 }}>
                  <label style={{ fontSize: ".75rem" }}>{lc.toUpperCase()}</label>
                  <input value={editingProduct.name[lc]} onChange={(e) => updateField(`name.${lc}`, e.target.value)} />
                </div>
              ))}
            </div>

            <div style={{ fontWeight: 700, fontSize: ".82rem", margin: "8px 0 10px", textTransform: "uppercase", letterSpacing: ".5px", color: "var(--muted)" }}>
              Description (all languages)
            </div>
            {LANG_CODES.map((lc) => (
              <div className="form-group" key={lc}>
                <label style={{ fontSize: ".75rem" }}>{lc.toUpperCase()}</label>
                <textarea rows={2} value={editingProduct.desc[lc]} onChange={(e) => updateField(`desc.${lc}`, e.target.value)} />
              </div>
            ))}

            {/* Varieties */}
            <div style={{ fontWeight: 700, fontSize: ".82rem", margin: "14px 0 10px", textTransform: "uppercase", letterSpacing: ".5px", color: "var(--muted)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>Varieties</span>
              <button onClick={addVariety} style={{ background: "var(--lime)", border: "none", borderRadius: 50, padding: "4px 12px", fontWeight: 700, fontSize: ".78rem", cursor: "pointer" }}>+ Add</button>
            </div>
            {editingProduct.varieties.map((v, idx) => (
              <div key={idx} style={{ background: "var(--grey)", borderRadius: 10, padding: 12, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <input placeholder="ID" value={v.id} onChange={(e) => updateVariety(idx, "id", null, e.target.value)} style={{ flex: 1, border: "1.5px solid var(--grey-mid)", borderRadius: 8, padding: "7px 10px", fontSize: ".82rem" }} />
                  <input placeholder="Emoji" value={v.emoji} onChange={(e) => updateVariety(idx, "emoji", null, e.target.value)} style={{ width: 60, border: "1.5px solid var(--grey-mid)", borderRadius: 8, padding: "7px 10px", fontSize: ".82rem" }} />
                  <input type="number" placeholder="Price" value={v.price} onChange={(e) => updateVariety(idx, "price", null, Number(e.target.value))} style={{ width: 80, border: "1.5px solid var(--grey-mid)", borderRadius: 8, padding: "7px 10px", fontSize: ".82rem" }} />
                </div>
                {LANG_CODES.map((lc) => (
                  <input key={lc} placeholder={`Name (${lc})`} value={v.name[lc]} onChange={(e) => updateVariety(idx, "name", lc, e.target.value)}
                    style={{ width: "100%", border: "1.5px solid var(--grey-mid)", borderRadius: 8, padding: "6px 10px", fontSize: ".8rem", marginBottom: 5 }} />
                ))}
                <button onClick={() => removeVariety(idx)} style={{ background: "#fee", color: "#d32f2f", border: "none", borderRadius: 50, padding: "4px 12px", fontSize: ".78rem", fontWeight: 700, cursor: "pointer", marginTop: 4 }}>
                  Remove variety
                </button>
              </div>
            ))}

            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <button onClick={saveProduct} style={{ flex: 1, background: "var(--orange)", color: "#fff", border: "none", borderRadius: 50, padding: 13, fontWeight: 700, cursor: "pointer" }}>
                💾 Save
              </button>
              <button onClick={closeModal} style={{ flex: 1, background: "var(--grey)", color: "var(--dark)", border: "none", borderRadius: 50, padding: 13, fontWeight: 700, cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
