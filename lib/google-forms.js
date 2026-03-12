/**
 * google-forms.js
 * Central config for ALL Google Form endpoints and field entry IDs.
 *
 * SETUP INSTRUCTIONS:
 * 1. Create two Google Forms (Order Form + Delivery Query Form)
 * 2. Find entry IDs: Open form preview → Right-click field → Inspect
 *    Look for name="entry.XXXXXXXXXX" on each <input>
 * 3. Replace all placeholder values below with your real IDs
 */

// ─── ORDER FORM ──────────────────────────────────────────────────────────────
export const ORDER_FORM_URL =
  "https://docs.google.com/forms/d/e/YOUR_ORDER_FORM_ID/formResponse";

export const ORDER_FIELDS = {
  customerName:  "entry.1000000001", // Customer full name
  phone:         "entry.1000000002", // Mobile number
  addressLine:   "entry.1000000003", // House no, street, area
  city:          "entry.1000000004", // City / Town
  state:         "entry.1000000005", // State
  pincode:       "entry.1000000006", // 6-digit pincode
  products:      "entry.1000000007", // Product list string (auto-built)
  packaging:     "entry.1000000008", // "General" or "Premium"
  subtotal:      "entry.1000000009", // Products subtotal
  packagingCost: "entry.1000000010", // Premium packaging extra cost
  deliveryCharge:"entry.1000000011", // ₹40 or FREE
  orderTotal:    "entry.1000000012", // Grand total
  referralShop:  "entry.1000000013", // Shopkeeper referral ID from URL
  language:      "entry.1000000014", // Language used by customer
  timestamp:     "entry.1000000015", // Auto-generated order time
};

// ─── DELIVERY QUERY / COMPLAINT FORM ─────────────────────────────────────────
export const QUERY_FORM_URL =
  "https://docs.google.com/forms/d/e/YOUR_QUERY_FORM_ID/formResponse";

export const QUERY_FIELDS = {
  customerName:  "entry.2000000001", // Customer name
  phone:         "entry.2000000002", // Mobile number
  orderId:       "entry.2000000003", // Order reference / phone used for order
  queryType:     "entry.2000000004", // Type: Delay / Wrong Item / Damaged / Payment / Other
  description:   "entry.2000000005", // Detailed description of issue
  referralShop:  "entry.2000000006", // Shopkeeper ref if applicable
  timestamp:     "entry.2000000007", // Auto-generated time
};

// ─── BUSINESS RULES ───────────────────────────────────────────────────────────
export const DELIVERY_RULES = {
  freeDeliveryThreshold: 299, // Orders above this → free delivery
  deliveryCharge: 40,          // Charge for orders ≤ ₹299
};

export const PACKAGING = {
  general: { label: "General", extraPerItem: 0 },
  premium: { label: "Premium", extraPerItem: 30 },
};

export const ADMIN_PASSWORD = "admin2024"; // ← Change before launch!
