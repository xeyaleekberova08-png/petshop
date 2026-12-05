import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";
import { supabase } from "../../supabase/supabaseClient";
import { useAuth } from "../../context/AuthContext";
import { useLang } from "../../context/LangContext";
import "./productreviews.css";

const Stars = ({ value, onSelect }) => (
  <div className="stars">
    {[1, 2, 3, 4, 5].map((n) => (
      <span
        key={n}
        onClick={() => onSelect && onSelect(n)}
        className={onSelect ? "clickable" : ""}
      >
        {n <= value ? <FaStar /> : <FaRegStar />}
      </span>
    ))}
  </div>
);

const ProductReviews = ({ productId }) => {
  const { t } = useLang();
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const getReviews = async () => {
    const { data, error } = await supabase
      .from("product_reviews")
      .select("*")
      .eq("product_id", productId)
      .order("created_at", { ascending: false });
    if (error) console.log(error);
    else setReviews(data);
  };

  useEffect(() => {
    getReviews();
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("product_reviews").insert([
      {
        product_id: productId,
        user_id: user.id,
        user_name: user.user_metadata?.full_name || user.email,
        rating,
        comment,
      },
    ]);
    setLoading(false);
    if (error) console.log(error);
    else {
      setComment("");
      setRating(5);
      getReviews();
    }
  };

  const average = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <section className="reviews" id="reviews">
      <div className="reviews-head">
        <h3>{t("review_title")}</h3>
        {average && (
          <div className="average">
            <Stars value={Math.round(average)} />
            <span>
              {average} ({reviews.length})
            </span>
          </div>
        )}
      </div>

      {user ? (
        <form className="review-form" onSubmit={handleSubmit}>
          <p>{t("review_your_rating")}</p>
          <Stars value={rating} onSelect={setRating} />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t("review_placeholder")}
            rows={3}
            required
          />
          <button type="submit" disabled={loading}>
            {t("review_submit")}
          </button>
        </form>
      ) : (
        <p className="review-login">
          <Link to="/login">{t("review_login")}</Link>
        </p>
      )}

      {reviews.length === 0 ? (
        <p className="no-review">{t("review_empty")}</p>
      ) : (
        <div className="review-list">
          {reviews.map((r) => (
            <div className="review-item" key={r.id}>
              <div className="review-top">
                <strong>{r.user_name}</strong>
                <small>{new Date(r.created_at).toLocaleDateString()}</small>
              </div>
              <Stars value={r.rating} />
              <p>{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductReviews;