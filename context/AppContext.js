"use client";
/**
 * AppContext
 * Global state: language, cart, referral, products (with admin CRUD)
 */
import { createContext, useContext, useReducer, useState, useEffect, useCallback } from "react";
import { DEFAULT_PRODUCTS } from "../data/products";
import { DELIVERY_RULES, PACKAGING } from "../lib/google-forms";

const AppContext = createContext(null);

// ── Cart reducer ──────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const key = `${action.item.productId}-${action.item.varietyId}`;
      const exists = state.find((i) => i.key === key);
      if (exists) return state.map((i) => i.key === key ? { ...i, qty: i.qty + 1 } : i);
      return [...state, { ...action.item, key, qty: 1 }];
    }
    case "SET_QTY": {
      if (action.qty <= 0) return state.filter((i) => i.key !== action.key);
      return state.map((i) => i.key === action.key ? { ...i, qty: action.qty } : i);
    }
    case "REMOVE":
      return state.filter((i) => i.key !== action.key);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  // Language
  const [lang, setLang] = useState("en");

  // Referral
  const [ref, setRef]         = useState("");
  const [refLabel, setRefLabel] = useState("");

  // Cart
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [packaging, setPackaging] = useState("general"); // "general" | "premium"

  // Products (admin can edit)
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);

  // Admin
  const [adminAuthed, setAdminAuthed] = useState(false);

  // Read lang + ref from URL/storage on mount
  useEffect(() => {
    // Language from localStorage
    const savedLang = localStorage.getItem("hfm_lang");
    if (savedLang) setLang(savedLang);

    // Referral from URL
    const params = new URLSearchParams(window.location.search);
    const rawRef = params.get("ref") || "";
    if (rawRef) {
      setRef(rawRef);
      const label = rawRef.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
      setRefLabel(label);
      sessionStorage.setItem("hfm_ref", rawRef);
      sessionStorage.setItem("hfm_refLabel", label);
    } else {
      const sr = sessionStorage.getItem("hfm_ref");
      const sl = sessionStorage.getItem("hfm_refLabel");
      if (sr) { setRef(sr); setRefLabel(sl || sr); }
    }

    // Load admin-edited products from localStorage
    const saved = localStorage.getItem("hfm_products");
    if (saved) {
      try { setProducts(JSON.parse(saved)); } catch (_) {}
    }
  }, []);

  const changeLang = (code) => {
    setLang(code);
    localStorage.setItem("hfm_lang", code);
  };

  // Cart helpers
  const addToCart   = useCallback((item) => dispatch({ type: "ADD", item }), []);
  const setQty      = useCallback((key, qty) => dispatch({ type: "SET_QTY", key, qty }), []);
  const removeItem  = useCallback((key) => dispatch({ type: "REMOVE", key }), []);
  const clearCart   = useCallback(() => dispatch({ type: "CLEAR" }), []);

  // Totals
  const premiumExtra = packaging === "premium" ? PACKAGING.premium.extraPerItem : 0;
  const subtotal = cart.reduce((s, i) => s + (i.price + premiumExtra) * i.qty, 0);
  const packagingCost = cart.reduce((s, i) => s + premiumExtra * i.qty, 0);
  const deliveryCharge = subtotal > DELIVERY_RULES.freeDeliveryThreshold ? 0 : DELIVERY_RULES.deliveryCharge;
  const grandTotal = subtotal + deliveryCharge;
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  // Admin product CRUD
  const saveProducts = (updated) => {
    setProducts(updated);
    localStorage.setItem("hfm_products", JSON.stringify(updated));
  };

  const addProduct   = (p)    => saveProducts([...products, p]);
  const updateProduct = (p)   => saveProducts(products.map((x) => x.id === p.id ? p : x));
  const deleteProduct = (id)  => saveProducts(products.filter((x) => x.id !== id));

  // Admin review CRUD (admin approves reviews)
  const approveReview = (productId, reviewId) => {
    saveProducts(products.map((p) =>
      p.id === productId
        ? { ...p, reviews: p.reviews.map((r) => r.id === reviewId ? { ...r, approved: true } : r) }
        : p
    ));
  };
  const deleteReview = (productId, reviewId) => {
    saveProducts(products.map((p) =>
      p.id === productId
        ? { ...p, reviews: p.reviews.filter((r) => r.id !== reviewId) }
        : p
    ));
  };
  const addReview = (productId, review) => {
    saveProducts(products.map((p) =>
      p.id === productId
        ? { ...p, reviews: [...p.reviews, { ...review, id: Date.now().toString(), approved: false }] }
        : p
    ));
  };

  return (
    <AppContext.Provider value={{
      lang, changeLang,
      ref, refLabel,
      cart, addToCart, setQty, removeItem, clearCart,
      packaging, setPackaging,
      subtotal, packagingCost, deliveryCharge, grandTotal, totalItems, premiumExtra,
      products, addProduct, updateProduct, deleteProduct,
      approveReview, deleteReview, addReview,
      adminAuthed, setAdminAuthed,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
