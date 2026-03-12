"use client";
import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { t } from "../../lib/translations";

export default function ProductCard({ product }) {
  const { lang, cart, addToCart, setQty, removeItem, addReview } = useApp();
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [selectedVariety, setSelectedVariety] = useState(product.varieties[0]);
  const [showReviews, setShowReviews] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: "", text: "" });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Find this variety in cart
  const cartKey = `${product.id}-${selectedVariety.id}`;
  const cartItem = cart.find((i) => i.key === cartKey);
  const qty = cartItem?.qty ?? 0;

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      varietyId: selectedVariety.id,
      productName: product.name,
      varietyName: selectedVariety.name,
      name: `${product.name?.[lang] || product.name?.en} — ${selectedVariety.name?.[lang] || selectedVariety.name?.en}`,
      price: selectedVariety.price,
      emoji: selectedVariety.emoji || product.emoji,
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.text.trim()) return;
    addReview(product.id, {
      author: reviewForm.name.trim(),
      text: reviewForm.text.trim(),
      mediaType: null,
      mediaUrl: null,
    });
    setReviewForm({ name: "", text: "" });
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const approvedReviews = (product.reviews || []).filter((r) => r.approved);
  const totalSlides = product.carousel?.length || 0;

  const prevSlide = (e) => {
    e.stopPropagation();
    setCarouselIdx((i) => (i - 1 + totalSlides) % totalSlides);
  };
  const nextSlide = (e) => {
    e.stopPropagation();
    setCarouselIdx((i) => (i + 1) % totalSlides);
  };

  return (
    <div className="product-card">
      {/* ── Carousel ── */}
      {product.carousel && product.carousel.length > 0 && (
        <div className="carousel-wrap">
          <div className="carousel-track" style={{ transform: `translateX(-${carouselIdx * 100}%)` }}>
            {product.carousel.map((slide, idx) => (
              <div className="carousel-slide" key={idx}>
                <span>{slide.content}</span>
                <span className="carousel-caption">{slide.caption?.[lang] || slide.caption?.en}</span>
              </div>
            ))}
          </div>
          {totalSlides > 1 && (
            <>
              <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
              <button className="carousel-btn next" onClick={nextSlide}>›</button>
              <div className="carousel-dots">
                {product.carousel.map((_, i) => (
                  <span key={i} className={`dot${i === carouselIdx ? " active" : ""}`} />
                ))}
              </div>
            </>
          )}
          {/* Tag */}
          {product.tag && (
            <span className="pc-tag" style={{ position: "absolute", top: 8, right: 8 }}>
              {product.tag?.[lang] || product.tag?.en || product.tag}
            </span>
          )}
        </div>
      )}

      {/* ── Body ── */}
      <div className="pc-body">
        <div className="pc-name">{product.name?.[lang] || product.name?.en}</div>
        <div className="pc-desc">{product.desc?.[lang] || product.desc?.en}</div>

        {/* Variety selector */}
        <div className="varieties-wrap" style={{ padding: "10px 0 0" }}>
          <div className="variety-title">{t("varieties", lang)}</div>
          <div className="varieties-grid">
            {product.varieties.map((v) => (
              <button
                key={v.id}
                className={`variety-chip${selectedVariety.id === v.id ? " selected" : ""}`}
                onClick={() => setSelectedVariety(v)}
              >
                <span>{v.emoji}</span>
                <span>{v.name?.[lang] || v.name?.en}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Variety description */}
        <div style={{ fontSize: ".76rem", color: "var(--muted)", marginTop: 4, lineHeight: 1.4 }}>
          {selectedVariety.desc?.[lang] || selectedVariety.desc?.en}
        </div>

        <div className="pc-footer">
          <div>
            <span className="pc-price">₹{selectedVariety.price}</span>
            <span className="pc-unit"> / unit</span>
          </div>
          {qty === 0 ? (
            <button className="btn-add" onClick={handleAdd}>{t("addToCart", lang)}</button>
          ) : (
            <div className="qty-row">
              <button className="qty-btn" onClick={() => qty === 1 ? removeItem(cartKey) : setQty(cartKey, qty - 1)}>−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(cartKey, qty + 1)}>+</button>
            </div>
          )}
        </div>
      </div>

      {/* ── Reviews toggle ── */}
      <div className="reviews-section">
        <button
          className="reviews-title"
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, width: "100%", justifyContent: "space-between" }}
          onClick={() => setShowReviews((v) => !v)}
        >
          <span>⭐ {t("reviews", lang)} ({approvedReviews.length})</span>
          <span style={{ fontSize: "1rem" }}>{showReviews ? "▲" : "▼"}</span>
        </button>

        {showReviews && (
          <div style={{ marginTop: 10 }}>
            {approvedReviews.length === 0 && (
              <p style={{ color: "var(--muted)", fontSize: ".8rem" }}>{t("noReviews", lang)}</p>
            )}
            {approvedReviews.map((r) => (
              <div className="review-card" key={r.id}>
                <div className="review-author">— {r.author}</div>
                <div className="review-text">{r.text}</div>
                {r.mediaUrl && (
                  <div className="review-media">
                    {r.mediaType === "image"
                      ? <img src={r.mediaUrl} alt="review" />
                      : r.mediaType === "video"
                      ? <video src={r.mediaUrl} controls />
                      : null
                    }
                  </div>
                )}
              </div>
            ))}

            {/* Write review form */}
            <div style={{ marginTop: 12, padding: "12px", background: "var(--grey)", borderRadius: "var(--radius-sm)" }}>
              <div style={{ fontWeight: 700, fontSize: ".8rem", marginBottom: 8 }}>{t("writeReview", lang)}</div>
              {reviewSubmitted ? (
                <p style={{ fontSize: ".82rem", color: "#2e7d32", fontWeight: 600 }}>✓ Review submitted for approval!</p>
              ) : (
                <form onSubmit={handleReviewSubmit}>
                  <input
                    style={{ width: "100%", border: "1.5px solid var(--grey-mid)", borderRadius: 8, padding: "7px 10px", fontSize: ".82rem", marginBottom: 7, outline: "none" }}
                    placeholder={t("reviewName", lang)}
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  />
                  <textarea
                    style={{ width: "100%", border: "1.5px solid var(--grey-mid)", borderRadius: 8, padding: "7px 10px", fontSize: ".82rem", resize: "vertical", minHeight: 60, outline: "none" }}
                    placeholder={t("reviewText", lang)}
                    value={reviewForm.text}
                    onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                  />
                  <button
                    type="submit"
                    style={{ marginTop: 6, background: "var(--orange)", color: "#fff", border: "none", borderRadius: 50, padding: "6px 16px", fontSize: ".8rem", fontWeight: 700, cursor: "pointer" }}
                  >
                    {t("reviewSubmit", lang)}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
