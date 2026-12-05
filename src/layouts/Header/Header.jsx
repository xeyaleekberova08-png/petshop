import React, { useEffect, useRef, useState } from "react";
import { CiSearch, CiStar } from "react-icons/ci";
import { IoBagHandleOutline, IoPersonOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { supabase } from "../../supabase/supabaseClient";
import { useAuth } from "../../context/AuthContext";
import { IoIosLogOut } from "react-icons/io";
import { FaMoon, FaSun } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { useTheme } from "../../context/ThemeContext";
import { useLang } from "../../context/LangContext";

const countBadgeStyle = {
  position: "absolute",
  top: "-5px",
  right: "-5px",
  backgroundColor: "#ffc800",
  color: "#000",
  fontSize: "12px",
  fontWeight: "bold",
  borderRadius: "50%",
  width: "20px",
  height: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const Header = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t, pick, lang, setLang } = useLang();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const getProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id");
      if (error) console.log(error);
      else setProducts(data);
    };
    getProducts();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchSubmitted = (e) => {
    e.preventDefault();
  };
  const searchValue = query.trim().toLowerCase();

  const results = searchValue
    ? products.filter(
        (p) =>
          (p.name || "").toLowerCase().includes(searchValue) ||
          (p.name_az || "").toLowerCase().includes(searchValue)
      )
    : [];

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <header className="p-3 text-bg">
      <div className="container" style={{ maxWidth: "1700px" }}>
        <div
          className="d-flex align-items-center justify-content-between w-100"
          style={{ gap: "20px" }}
        >
          <ul className="nav" style={{ flexWrap: "nowrap", flexShrink: 0 }}>
            <li>
              <Link to="/" className="nav-link text-warning">
                {t("nav_home")}
              </Link>
            </li>
            <li>
              <Link to="/products" className="nav-link text-dark">
                {t("nav_products")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="nav-link text-dark">
                {t("nav_about")}
              </Link>
            </li>
            <li>
              <Link to="/blog" className="nav-link text-dark">
                {t("nav_blog")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="nav-link text-dark">
                {t("nav_contact")}
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="nav-link text-dark">
                {t("nav_faq")}
              </Link>
            </li>
          </ul>

          <Link to="/" className="text-decoration-none" style={{ flexShrink: 0 }}>
            <img
              src="https://nov-pawzy.myshopify.com/cdn/shop/files/logo_-_black.png?v=1758164475&width=320"
              alt="Pawzy"
              className="logo"
            />
          </Link>

          <div
            className="d-flex align-items-center header-right"
            style={{ gap: "16px", flexShrink: 0 }}
          >
            <div style={{ position: "relative", flexShrink: 0 }}>
              <form onSubmit={searchSubmitted} className="search-box">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  className="form-control search-input"
                  placeholder={t("search_placeholder")}
                />
                <CiSearch id="search" size={35} />
              </form>
              {searchValue && (
                <ul
                  className="list-group"
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    width: "100%",
                    zIndex: 2000,
                    maxHeight: "300px",
                    overflowY: "auto",
                  }}
                >
                  {results.length === 0 ? (
                    <li className="list-group-item">{t("no_products")}</li>
                  ) : (
                    results.map((result) => (
                      <Link
                        className="list-group-item list-group-item-action"
                        key={result.id}
                        to={`/product/${result.id}`}
                        onClick={() => setQuery("")}
                      >
                        {pick(result, "name")}
                      </Link>
                    ))
                  )}
                </ul>
              )}
            </div>

            {!user ? (
              <Link to="/login" style={{ flexShrink: 0 }}>
                <IoPersonOutline className="right-icons" size={40} />
              </Link>
            ) : (
              <div
                className="account-dropdown"
                ref={dropdownRef}
                style={{ position: "relative", flexShrink: 0 }}
              >
                <button
                  type="button"
                  className="account-trigger"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Account menu"
                >
                  <IoPersonOutline className="right-icons" size={40} />
                </button>

                {menuOpen && (
                  <div className="account-menu">
                    <div className="account-menu-header">
                      {user.user_metadata?.full_name || user.email}
                    </div>

                    <Link
                      to="/account"
                      className="account-menu-item"
                      onClick={() => setMenuOpen(false)}
                    >
                      {/* <IoPersonOutline /> */}
                      <span>Account</span>
                      {/* <span>{t("nav_account") || "Account"}</span> */}
                    </Link>

                    {user?.email === import.meta.env.VITE_ADMIN_EMAIL && (
                      <Link
                        to="/dashboard"
                        className="account-menu-item"
                        onClick={() => setMenuOpen(false)}
                      >
                        {/* <MdDashboard /> */}
                        <span>{t("dashboard")}</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      className="account-menu-item logout-item"
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                      }}
                    >
                      {/* <IoIosLogOut /> */}
                      <span>{t("logout")}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              className="header-theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{ flexShrink: 0 }}
            >
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </button>

            <button
              className="header-theme-btn"
              onClick={() => setLang(lang === "en" ? "az" : "en")}
              aria-label="Change language"
              style={{ fontWeight: "bold", fontSize: "14px", flexShrink: 0 }}
            >
              {lang === "en" ? "AZ" : "EN"}
            </button>

            <Link to="/wishlist" style={{ flexShrink: 0 }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <CiStar className="right-icons" size={40} />
                {wishlistItems.length > 0 && (
                  <span style={countBadgeStyle} className="items-count">
                    {wishlistItems.length}
                  </span>
                )}
              </div>
            </Link>

            <Link to="/cart" style={{ flexShrink: 0 }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <IoBagHandleOutline className="right-icons" size={40} />
                {cartItems.length > 0 && (
                  <span style={countBadgeStyle} className="items-count">
                    {cartItems.length}
                  </span>
                )}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;