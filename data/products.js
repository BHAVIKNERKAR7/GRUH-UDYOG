/**
 * products.js
 * Static product catalog with varieties, carousel images, and initial reviews.
 * Admin can CRUD this via the dashboard (localStorage-persisted for demo).
 *
 * Structure:
 *   Product → Varieties[] → { name, price, image, desc }
 *   Product → Reviews[]   → { id, author, text, mediaType, mediaUrl, approved }
 */

export const DEFAULT_PRODUCTS = [
  {
    id: "aachar",
    name: { en: "Aachar (Pickle)", hi: "अचार", mr: "लोणचे", bn: "আচার" },
    desc: {
      en: "Tangy homemade pickles prepared with traditional spices, pure mustard oil and sun-dried vegetables.",
      hi: "पारंपरिक मसालों, शुद्ध सरसों के तेल और धूप में सुखाई सब्ज़ियों से बना घरेलू अचार।",
      mr: "पारंपरिक मसाले, शुद्ध मोहरीचे तेल आणि उन्हात वाळवलेल्या भाज्यांपासून बनवलेले घरगुती लोणचे.",
      bn: "ঐতিহ্যবাহী মশলা, খাঁটি সরিষার তেল ও রোদে শুকানো সবজি দিয়ে তৈরি ঘরে তৈরি আচার।",
    },
    emoji: "🫙",
    basePrice: 120,
    tag: { en: "Bestseller", hi: "बेस्टसेलर", mr: "बेस्टसेलर", bn: "বেস্টসেলার" },
    carousel: [
      { type: "emoji", content: "🫙", caption: { en: "Fresh Pickle", hi: "ताज़ा अचार", mr: "ताजे लोणचे", bn: "তাজা আচার" } },
      { type: "emoji", content: "🌶️", caption: { en: "Mixed Spices", hi: "मिश्रित मसाले", mr: "मिश्रित मसाले", bn: "মিশ্র মশলা" } },
      { type: "emoji", content: "🥭", caption: { en: "Raw Mango Base", hi: "कच्चे आम का बेस", mr: "कच्च्या आंब्याचा बेस", bn: "কাঁচা আমের বেস" } },
    ],
    varieties: [
      {
        id: "aachar-mango",
        name: { en: "Raw Mango", hi: "कच्चा आम", mr: "कच्चा आंबा", bn: "কাঁচা আম" },
        desc: { en: "Classic tangy mango pickle", hi: "क्लासिक खट्टा आम का अचार", mr: "क्लासिक आंबट आंब्याचे लोणचे", bn: "ক্লাসিক টক আমের আচার" },
        price: 120,
        emoji: "🥭",
      },
      {
        id: "aachar-mixed",
        name: { en: "Mixed Vegetable", hi: "मिश्रित सब्ज़ी", mr: "मिश्र भाजी", bn: "মিক্সড সবজি" },
        desc: { en: "Seven vegetables pickled together", hi: "सात सब्ज़ियों का अचार", mr: "सात भाज्यांचे लोणचे", bn: "সাত সবজির আচার" },
        price: 130,
        emoji: "🥕",
      },
      {
        id: "aachar-garlic",
        name: { en: "Garlic", hi: "लहसुन", mr: "लसूण", bn: "রসুন" },
        desc: { en: "Bold garlic pickle in mustard oil", hi: "सरसों तेल में लहसुन का अचार", mr: "मोहरी तेलात लसणाचे लोणचे", bn: "সরিষার তেলে রসুনের আচার" },
        price: 140,
        emoji: "🧄",
      },
    ],
    reviews: [],
  },
  {
    id: "papad",
    name: { en: "Papad", hi: "पापड़", mr: "पापड", bn: "পাপড়" },
    desc: {
      en: "Crispy sun-dried papads made from urad dal. Light, thin and perfect with every meal.",
      hi: "उड़द दाल से बने करारे, धूप में सुखाए पापड़। हर भोजन के साथ परफेक्ट।",
      mr: "उडीद डाळीपासून बनवलेले कुरकुरीत, उन्हात वाळवलेले पापड. प्रत्येक जेवणासाठी परफेक्ट.",
      bn: "উড়দ ডাল থেকে তৈরি মুচমুচে, রোদে শুকানো পাপড়। প্রতিটি খাবারের সাথে মানানসই।",
    },
    emoji: "🥞",
    basePrice: 120,
    tag: { en: "Traditional", hi: "पारंपरिक", mr: "पारंपारिक", bn: "ঐতিহ্যবাহী" },
    carousel: [
      { type: "emoji", content: "🥞", caption: { en: "Stacked Papads", hi: "पापड़", mr: "पापड", bn: "পাপড়" } },
      { type: "emoji", content: "☀️", caption: { en: "Sun-dried", hi: "धूप में सुखाया", mr: "उन्हात वाळवलेले", bn: "রোদে শুকানো" } },
    ],
    varieties: [
      {
        id: "papad-plain",
        name: { en: "Plain", hi: "सादा", mr: "साधा", bn: "সাদা" },
        desc: { en: "Classic urad dal papad", hi: "क्लासिक उड़द दाल पापड़", mr: "क्लासिक उडीद डाळ पापड", bn: "ক্লাসিক উড়দ ডাল পাপড়" },
        price: 120,
        emoji: "🥞",
      },
      {
        id: "papad-masala",
        name: { en: "Masala", hi: "मसाला", mr: "मसाला", bn: "মশলা" },
        desc: { en: "Spiced papad with jeera & black pepper", hi: "जीरा और काली मिर्च वाला मसाला पापड़", mr: "जिरे आणि काळी मिरीसह मसाला पापड", bn: "জিরা ও কালো মরিচ দিয়ে মশলা পাপড়" },
        price: 130,
        emoji: "🌶️",
      },
    ],
    reviews: [],
  },
  {
    id: "laddu",
    name: { en: "Laddu", hi: "लड्डू", mr: "लाडू", bn: "লাড্ডু" },
    desc: {
      en: "Soft, melt-in-mouth besan laddus made with pure ghee and premium dry fruits.",
      hi: "शुद्ध घी और प्रीमियम मेवों से बने मुँह में पिघलने वाले बेसन के लड्डू।",
      mr: "शुद्ध तुपात आणि उत्कृष्ट सुक्या मेव्यासह बनवलेले मऊ, तोंडात विरघळणारे बेसन लाडू.",
      bn: "খাঁটি ঘি ও প্রিমিয়াম ড্রাই ফ্রুটস দিয়ে তৈরি নরম, মুখে গলে যাওয়া বেসনের লাড্ডু।",
    },
    emoji: "🟡",
    basePrice: 180,
    tag: { en: "Sweet", hi: "मीठा", mr: "गोड", bn: "মিষ্টি" },
    carousel: [
      { type: "emoji", content: "🟡", caption: { en: "Besan Laddu", hi: "बेसन लड्डू", mr: "बेसन लाडू", bn: "বেসন লাড্ডু" } },
      { type: "emoji", content: "🥜", caption: { en: "Dry Fruits", hi: "मेवे", mr: "सुका मेवा", bn: "ড্রাই ফ্রুটস" } },
      { type: "emoji", content: "✨", caption: { en: "Pure Ghee", hi: "शुद्ध घी", mr: "शुद्ध तूप", bn: "খাঁটি ঘি" } },
    ],
    varieties: [
      {
        id: "laddu-besan",
        name: { en: "Besan (Gram Flour)", hi: "बेसन", mr: "बेसन", bn: "বেসন" },
        desc: { en: "12 pieces, classic besan laddu", hi: "12 पीस, क्लासिक बेसन लड्डू", mr: "12 पीस, क्लासिक बेसन लाडू", bn: "12 পিস, ক্লাসিক বেসন লাড্ডু" },
        price: 180,
        emoji: "🟡",
      },
      {
        id: "laddu-motichur",
        name: { en: "Motichur", hi: "मोतीचूर", mr: "मोतीचूर", bn: "মোতিচুর" },
        desc: { en: "Fine-grained golden motichur laddus", hi: "बारीक दाने वाले सुनहरे मोतीचूर लड्डू", mr: "बारीक दाणेदार सोनेरी मोतीचूर लाडू", bn: "সূক্ষ্ম দানার সোনালি মোতিচুর লাড্ডু" },
        price: 200,
        emoji: "🌟",
      },
      {
        id: "laddu-coconut",
        name: { en: "Coconut", hi: "नारियल", mr: "खोबरे", bn: "নারকেল" },
        desc: { en: "Fresh coconut and jaggery laddus", hi: "ताज़े नारियल और गुड़ के लड्डू", mr: "ताज्या खोबऱ्याचे आणि गुळाचे लाडू", bn: "তাজা নারকেল ও গুড়ের লাড্ডু" },
        price: 160,
        emoji: "🥥",
      },
    ],
    reviews: [],
  },
  {
    id: "namkeen",
    name: { en: "Namkeen", hi: "नमकीन", mr: "नमकीन", bn: "নমকিন" },
    desc: {
      en: "Crispy savory namkeen with a perfect blend of spices. Great for evening snacking.",
      hi: "मसालों के सही मिश्रण के साथ कुरकुरा नमकीन। शाम की चाय के साथ परफेक्ट।",
      mr: "मसाल्यांच्या योग्य मिश्रणासह कुरकुरीत नमकीन. संध्याकाळच्या चहासाठी परफेक्ट.",
      bn: "মশলার নিখুঁত মিশ্রণে মুচমুচে নমকিন। বিকালের চায়ের সাথে একদম মানানসই।",
    },
    emoji: "🍿",
    basePrice: 100,
    tag: { en: "Snack", hi: "स्नैक", mr: "स्नॅक", bn: "স্ন্যাক" },
    carousel: [
      { type: "emoji", content: "🍿", caption: { en: "Crispy Namkeen", hi: "कुरकुरा नमकीन", mr: "कुरकुरीत नमकीन", bn: "মুচমুচে নমকিন" } },
      { type: "emoji", content: "🫘", caption: { en: "Dal & Nuts", hi: "दाल और मेवे", mr: "डाळ आणि मेवे", bn: "ডাল ও বাদাম" } },
    ],
    varieties: [
      {
        id: "namkeen-mixture",
        name: { en: "Mixture (250g)", hi: "मिक्सचर (250ग्रा)", mr: "मिक्सचर (250ग्रॅम)", bn: "মিক্সচার (250গ্রা)" },
        desc: { en: "Classic Bombay mixture", hi: "क्लासिक बॉम्बे मिक्सचर", mr: "क्लासिक मुंबई मिक्सचर", bn: "ক্লাসিক বম্বে মিক্সচার" },
        price: 100,
        emoji: "🍿",
      },
      {
        id: "namkeen-sev",
        name: { en: "Sev (250g)", hi: "सेव (250ग्रा)", mr: "शेव (250ग्रॅम)", bn: "সেভ (250গ্রা)" },
        desc: { en: "Fine gram flour sev, lightly spiced", hi: "हल्के मसालेदार बारीक बेसन सेव", mr: "हलके मसालेदार बारीक बेसन शेव", bn: "হালকা মশলাযুক্ত সরু বেসনের সেভ" },
        price: 90,
        emoji: "🌾",
      },
    ],
    reviews: [],
  },
  {
    id: "chiwda",
    name: { en: "Chiwda", hi: "चिवड़ा", mr: "चिवडा", bn: "চিওড়া" },
    desc: {
      en: "Light and crunchy poha chiwda with peanuts, curry leaves and mild seasoning.",
      hi: "मूंगफली, करी पत्ते और हल्के मसालों के साथ हल्का कुरकुरा पोहा चिवड़ा।",
      mr: "शेंगदाणे, कढीपत्ता आणि हलक्या मसाल्यांसह हलका कुरकुरीत पोहा चिवडा.",
      bn: "চিনাবাদাম, কারি পাতা ও হালকা মশলা দিয়ে তৈরি হালকা মুচমুচে পোহার চিওড়া।",
    },
    emoji: "🌾",
    basePrice: 95,
    tag: { en: "Snack", hi: "स्नैक", mr: "स्नॅक", bn: "স্ন্যাক" },
    carousel: [
      { type: "emoji", content: "🌾", caption: { en: "Poha Chiwda", hi: "पोहा चिवड़ा", mr: "पोहे चिवडा", bn: "পোহার চিওড়া" } },
      { type: "emoji", content: "🥜", caption: { en: "With Peanuts", hi: "मूंगफली के साथ", mr: "शेंगदाण्यांसह", bn: "চিনাবাদাম সহ" } },
    ],
    varieties: [
      {
        id: "chiwda-plain",
        name: { en: "Plain (250g)", hi: "सादा (250ग्रा)", mr: "साधा (250ग्रॅम)", bn: "সাদা (250গ্রা)" },
        desc: { en: "Mild seasoned poha chiwda", hi: "हल्के मसाले वाला पोहा चिवड़ा", mr: "हलक्या मसाल्याचा पोहे चिवडा", bn: "হালকা মশলার পোহার চিওড়া" },
        price: 95,
        emoji: "🌾",
      },
      {
        id: "chiwda-spicy",
        name: { en: "Spicy (250g)", hi: "तीखा (250ग्रा)", mr: "तिखट (250ग्रॅम)", bn: "ঝাল (250গ্রা)" },
        desc: { en: "Extra spicy for heat lovers", hi: "तीखेपन के शौकीनों के लिए", mr: "तिखटपणाच्या प्रेमींसाठी", bn: "ঝালপ্রেমীদের জন্য" },
        price: 95,
        emoji: "🌶️",
      },
    ],
    reviews: [],
  },
];
