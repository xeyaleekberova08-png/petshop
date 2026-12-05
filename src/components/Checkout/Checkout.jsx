import { useEffect, useState } from "react";
import Cards from "react-credit-cards-2";
import "react-credit-cards-2/dist/es/styles-compiled.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../../redux/cartSlice";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../supabase/supabaseClient";
import { useLang } from "../../context/LangContext";
import "./Checkout.css";

const Checkout = () => {
  const { t, pick } = useLang();
  const { user } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.items ?? []);
  const [products, setProducts] = useState([]);
  const [authWarning, setAuthWarning] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);
  const [state, setState] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
    focus: "",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase.from("products").select("*");
      if (!error && data) {
        setProducts(data);
      }
    };
    fetchProducts();
  }, []);

  const recommendedProducts = products.slice(0, 4);

  const getName = (item) => {
    const base = products.find((p) => p.id === (item.product_id ?? item.id));
    if (base) return pick(base, "name");
    return item.product_name || item.name || item.title || "";
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = Number(item.price || 0);
    const qty = Number(item.quantity ?? item.qty ?? 1);
    return sum + price * qty;
  }, 0);

  const handleInputChange = (evt) => {
    const { name, value } = evt.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputFocus = (evt) => {
    setState((prev) => ({ ...prev, focus: evt.target.name }));
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setAuthWarning(true);
      return;
    }
    setAuthWarning(false);

    const summary = {
      orderId: Date.now(),
      cardLast4: state.number.slice(-4),
      cardholder: state.name,
      total: totalPrice,
    };

    const ids = cartItems.map((item) => item.id);
    if (ids.length > 0) {
      const { error } = await supabase.from("cart").delete().in("id", ids);
      if (error) console.log(error);
    }

    dispatch(clearCart());
    setOrderSummary(summary);
    setIsPaid(true);
  };

  if (isPaid && orderSummary) {
    return (
      <section className="checkout-page">
        <div className="checkout-success-box">
          <div className="checkout-success-banner">
            <h4>{t("pay_success")}</h4>
            <p className="mb-0">
              {t("order_number")} <strong>{orderSummary.orderId}</strong>
            </p>
          </div>

          <p>
            <strong>{t("cardholder_label")}</strong> {orderSummary.cardholder}
          </p>
          <p>
            <strong>{t("card_label")}</strong> •••• •••• •••• {orderSummary.cardLast4}
          </p>
          <p>
            <strong>{t("total")}:</strong> ${orderSummary.total.toFixed(2)}
          </p>

          <div className="checkout-actions">
            <Link to="/products" className="checkout-btn-primary">
              {t("continue_shopping")}
            </Link>
            <Link to="/" className="checkout-btn-secondary">
              {t("nav_home")}
            </Link>
          </div>
        </div>

        {recommendedProducts.length > 0 && (
          <div className="checkout-recommended">
            <h3>{t("recommended")}</h3>
            <div className="checkout-rec-grid">
              {recommendedProducts.map((product) => (
                <div key={product.id} className="checkout-rec-card">
                  <div>
                    <img
                      src={product.image}
                      alt={pick(product, "name")}
                      className="checkout-rec-img"
                    />
                    <h4>{pick(product, "name")}</h4>
                  </div>
                  <div>
                    <p className="checkout-rec-price">${Number(product.price).toFixed(2)}</p>
                    <Link to={`/product/${product.id}`} className="checkout-rec-btn">
                      {t("view")}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h2 className="checkout-title text-center">{t("checkout")}</h2>

      {authWarning && (
        <div className="checkout-warning">
          <span>{t("signin_warning")}</span>
          <button
            type="button"
            className="checkout-warning-btn"
            onClick={() => navigate("/login")}
          >
            {t("go_signin")}
          </button>
        </div>
      )}

      <div className="checkout-layout">
        <div className="checkout-card">
          <h3>{t("card_details")}</h3>
          <div className="checkout-card-preview">
            <Cards
              number={state.number}
              expiry={state.expiry}
              cvc={state.cvc}
              name={state.name}
              focused={state.focus}
              locale={{ valid: t("card_valid") }}
              placeholders={{ name: t("card_name_placeholder") }}
            />
          </div>

          <form onSubmit={handleCheckoutSubmit} className="checkout-form">
            <input
              type="tel"
              name="number"
              maxLength={16}
              placeholder={t("card_number")}
              value={state.number}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              required
            />

            <input
              name="name"
              placeholder={t("card_holder_name")}
              value={state.name}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              required
            />

            <div className="checkout-row">
              <input
                name="expiry"
                placeholder={t("card_expiry")}
                value={state.expiry}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                maxLength={5}
                required
              />

              <input
                name="cvc"
                placeholder="CVC"
                value={state.cvc}
                maxLength={3}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                required
              />
            </div>

            <button
              disabled={cartItems.length === 0}
              type="submit"
              className="checkout-submit-btn"
            >
              {t("pay")} ${totalPrice.toFixed(2)}
            </button>
          </form>
        </div>

        <div className="checkout-card">
          <h3>
            {t("order_summary")} ({cartItems.length})
          </h3>

          {cartItems.length === 0 ? (
            <p className="mb-0">{t("cart_empty")}</p>
          ) : (
            <>
              <ul className="checkout-list">
                {cartItems.map((item) => (
                  <li key={item.id} className="checkout-list-item">
                    <span>
                      {getName(item)} × {item.quantity}
                    </span>
                    <strong>${(Number(item.price) * Number(item.quantity)).toFixed(2)}</strong>
                  </li>
                ))}
              </ul>
              <div className="checkout-total">
                <span>{t("total")}:</span>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Checkout;