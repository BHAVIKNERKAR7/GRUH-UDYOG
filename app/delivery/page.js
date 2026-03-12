"use client";
import { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { t } from "../../lib/translations";
import { QUERY_FORM_URL, QUERY_FIELDS } from "../../lib/google-forms";
import Navbar from "../../components/layout/Navbar";
import CartDrawer from "../../components/cart/CartDrawer";

// Bot conversation steps
const STEPS = ["welcome", "name", "phone", "orderId", "queryType", "description", "confirm", "done"];

export default function DeliveryPage() {
  const { lang, ref, refLabel } = useApp();
  const [cartOpen, setCartOpen] = useState(false);
  const [step, setStep] = useState("welcome");
  const [data, setData] = useState({ name: "", phone: "", orderId: "", queryType: "", description: "" });
  const [messages, setMessages] = useState([
    { from: "bot", text: getBotPrompt("welcome", lang, {}) },
  ]);
  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function getBotPrompt(step, lang, data) {
    const prompts = {
      en: {
        welcome: "👋 Hello! I'm here to help with your delivery issue. What's your name?",
        name: `Thanks ${data.name}! What's your 10-digit phone number?`,
        phone: "Got it. What's your order reference or the phone number you used to order?",
        orderId: "Got it! What type of issue are you facing?",
        queryType: "Please describe your issue in detail.",
        description: `Thank you ${data.name}. Your query:\n📋 Issue: ${data.queryType}\n📝 Details: ${data.description}\n\nShall I submit this?`,
        confirm: "",
        done: `✅ Query submitted! We'll reach you on ${data.phone} within 24 hours.`,
      },
      hi: {
        welcome: "👋 नमस्ते! मैं आपकी डिलीवरी समस्या में मदद करने के लिए यहाँ हूँ। आपका नाम क्या है?",
        name: `धन्यवाद ${data.name}! आपका 10 अंकों का फ़ोन नंबर क्या है?`,
        phone: "ठीक है। आपका ऑर्डर नंबर या जिस फ़ोन से ऑर्डर किया वो नंबर दें।",
        orderId: "ठीक है! आपको किस प्रकार की समस्या है?",
        queryType: "कृपया अपनी समस्या विस्तार से बताएं।",
        description: `धन्यवाद ${data.name}। आपकी शिकायत:\n📋 समस्या: ${data.queryType}\n📝 विवरण: ${data.description}\n\nक्या मैं यह दर्ज करूं?`,
        confirm: "",
        done: `✅ शिकायत दर्ज! हम ${data.phone} पर 24 घंटों में संपर्क करेंगे।`,
      },
      mr: {
        welcome: "👋 नमस्कार! तुमच्या डिलिव्हरी समस्येत मदत करण्यासाठी मी येथे आहे. तुमचे नाव काय आहे?",
        name: `धन्यवाद ${data.name}! तुमचा 10 अंकी फोन नंबर काय आहे?`,
        phone: "ठीक आहे. तुमचा ऑर्डर संदर्भ किंवा ऑर्डर करण्यासाठी वापरलेला फोन नंबर द्या.",
        orderId: "ठीक आहे! तुम्हाला कोणत्या प्रकारची समस्या आहे?",
        queryType: "कृपया तुमची समस्या तपशीलवार सांगा.",
        description: `धन्यवाद ${data.name}. तुमची तक्रार:\n📋 समस्या: ${data.queryType}\n📝 तपशील: ${data.description}\n\nमी हे सादर करू का?`,
        confirm: "",
        done: `✅ तक्रार नोंदवली! आम्ही ${data.phone} वर 24 तासांत संपर्क करू.`,
      },
      bn: {
        welcome: "👋 নমস্কার! আমি আপনার ডেলিভারি সমস্যায় সাহায্য করতে এখানে আছি। আপনার নাম কী?",
        name: `ধন্যবাদ ${data.name}! আপনার ১০ সংখ্যার ফোন নম্বর কী?`,
        phone: "বুঝলাম। আপনার অর্ডার রেফারেন্স বা অর্ডারের সময় ব্যবহৃত ফোন নম্বর দিন।",
        orderId: "বুঝলাম! আপনি কী ধরনের সমস্যার মুখোমুখি হচ্ছেন?",
        queryType: "অনুগ্রহ করে আপনার সমস্যা বিস্তারিত বর্ণনা করুন।",
        description: `ধন্যবাদ ${data.name}। আপনার অভিযোগ:\n📋 সমস্যা: ${data.queryType}\n📝 বিবরণ: ${data.description}\n\nআমি কি এটি জমা দেব?`,
        confirm: "",
        done: `✅ অভিযোগ জমা দেওয়া হয়েছে! আমরা ${data.phone} তে ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।`,
      },
    };
    return prompts[lang]?.[step] || prompts.en[step] || "";
  }

  const QUERY_TYPE_OPTIONS = t("queryTypes", lang);

  async function submitToGoogleForms() {
    setSubmitting(true);
    try {
      const body = new URLSearchParams();
      body.append(QUERY_FIELDS.customerName, data.name);
      body.append(QUERY_FIELDS.phone,        data.phone);
      body.append(QUERY_FIELDS.orderId,      data.orderId);
      body.append(QUERY_FIELDS.queryType,    data.queryType);
      body.append(QUERY_FIELDS.description,  data.description);
      body.append(QUERY_FIELDS.referralShop, ref || "direct");
      body.append(QUERY_FIELDS.timestamp,    new Date().toLocaleString("en-IN"));

      await fetch(QUERY_FORM_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
    } catch (_) {}
    setSubmitting(false);
  }

  function addMessage(from, text) {
    setMessages((m) => [...m, { from, text }]);
  }

  async function handleSend(value) {
    const text = (value ?? input).trim();
    if (!text) return;
    setInput("");
    addMessage("user", text);

    let nextStep = step;
    let newData = { ...data };

    if (step === "welcome") {
      newData.name = text;
      nextStep = "name";
    } else if (step === "name") {
      newData.phone = text;
      nextStep = "phone";
    } else if (step === "phone") {
      newData.orderId = text;
      nextStep = "orderId";
    } else if (step === "orderId") {
      newData.queryType = text;
      nextStep = "queryType";
    } else if (step === "queryType") {
      newData.description = text;
      nextStep = "description";
    } else if (step === "description") {
      // confirm
      if (text.toLowerCase().match(/^(yes|हाँ|हां|हो|हय|হ্যাঁ|হা|y)/i)) {
        await submitToGoogleForms();
        nextStep = "done";
      } else {
        addMessage("bot", "Query cancelled. Type anything to start over.");
        setStep("welcome");
        setData({ name: "", phone: "", orderId: "", queryType: "", description: "" });
        setMessages([{ from: "bot", text: getBotPrompt("welcome", lang, {}) }]);
        return;
      }
    }

    setData(newData);
    setStep(nextStep);
    setTimeout(() => {
      const botMsg = getBotPrompt(nextStep, lang, newData);
      if (botMsg) addMessage("bot", botMsg);
    }, 400);
  }

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <div className="chat-page">
        <button className="btn-back" onClick={() => window.history.back()}>←</button>
        <h1>{t("deliveryQueryTitle", lang)}</h1>
        <p className="sub">{t("deliveryQuerySub", lang)}</p>

        {/* Chat window */}
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.from === "bot" ? "bot" : "user-msg"}`}>
              {m.from === "bot" && <strong>🤖 Support</strong>}
              {m.text.split("\n").map((line, j) => (
                <span key={j}>{line}<br /></span>
              ))}
            </div>
          ))}
          {submitting && (
            <div className="chat-msg bot"><em>Submitting your query…</em></div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Query type quick-select buttons */}
        {step === "orderId" && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 12 }}>
            {QUERY_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt}
                style={{ background: "var(--lime)", color: "var(--dark)", border: "none", borderRadius: 50, padding: "6px 14px", fontSize: ".8rem", fontWeight: 600, cursor: "pointer" }}
                onClick={() => handleSend(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {/* Description step confirm buttons */}
        {step === "description" && (
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            <button
              style={{ background: "var(--orange)", color: "#fff", border: "none", borderRadius: 50, padding: "8px 20px", fontWeight: 700, cursor: "pointer" }}
              onClick={() => handleSend("yes")}
            >
              ✓ Yes, Submit
            </button>
            <button
              style={{ background: "var(--grey-mid)", color: "var(--dark)", border: "none", borderRadius: 50, padding: "8px 20px", fontWeight: 600, cursor: "pointer" }}
              onClick={() => handleSend("no")}
            >
              ✗ Cancel
            </button>
          </div>
        )}

        {/* Text input */}
        {step !== "done" && step !== "description" && (
          <div style={{ display: "flex", gap: 8 }}>
            <input
              style={{ flex: 1, border: "2px solid var(--grey-mid)", borderRadius: 50, padding: "10px 16px", fontSize: ".9rem", outline: "none" }}
              placeholder="Type your reply…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              style={{ background: "var(--orange)", color: "#fff", border: "none", borderRadius: 50, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}
              onClick={() => handleSend()}
            >
              Send
            </button>
          </div>
        )}

        {step === "done" && (
          <button className="btn-primary" onClick={() => window.location.href = "/"}>
            {t("backHome", lang)}
          </button>
        )}
      </div>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
