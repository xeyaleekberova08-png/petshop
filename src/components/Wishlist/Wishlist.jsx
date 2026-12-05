import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "../../supabase/supabaseClient";
import { removeFromWishlist, setWishlist } from "../../redux/wishlistSlice";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa";
import "./wishlist.css";
import { Link } from "react-router-dom";
import { addToCart } from "../../redux/cartSlice";
import { useLang } from "../../context/LangContext";

const Wishlist = () => {
  const { t, pick } = useLang();
  const items = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();
  const [productsMap, setProductsMap] = useState({});

  useEffect(() => {
    getWishlist();
    getProducts();
  }, []);

  const getWishlist = async () => {
    const { data, error } = await supabase.from("wishlist").select();
    if (error) console.log(error);
    else dispatch(setWishlist(data));
  };

  const getProducts = async () => {
    const { data, error } = await supabase.from("products").select("*");
    if (error) {
      console.log(error);
      return;
    }
    const map = {};
    data.forEach((p) => {
      map[p.id] = p;
    });
    setProductsMap(map);
  };

  const getName = (item) =>
    productsMap[item.product_id]
      ? pick(productsMap[item.product_id], "name")
      : item.title;

  const handleRemove = async (productId) => {
    Swal.fire({
      title: t("confirm_title"),
      text: t("confirm_text"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: t("confirm_yes"),
      cancelButtonText: t("cancel"),
    }).then(async (result) => {
      if (result.isConfirmed) {
        const { error } = await supabase
          .from("wishlist")
          .delete()
          .eq("product_id", productId);
        if (error) console.log(error);
        else dispatch(removeFromWishlist(productId));
        Swal.fire({
          title: t("deleted_title"),
          text: t("deleted_text"),
          icon: "success",
        });
      }
    });
  };

  const handleAddToCart = async (item) => {
    const { data: existing, error: checkError } = await supabase
      .from("cart")
      .select("*")
      .eq("product_id", item.product_id)
      .limit(1);

    if (checkError) {
      console.log(checkError);
      return;
    }
    if (existing.length > 0) {
      Swal.fire({
        position: "center",
        icon: "info",
        title: t("already_in_cart"),
        showConfirmButton: false,
        timer: 1500,
      });
      return;
    }
    const product = {
      id: item.product_id,
      name: item.title,
      image: item.image,
      price: item.price,
    };
    dispatch(addToCart(product));
    const { error } = await supabase.from("cart").insert([
      {
        product_id: product.id,
        product_name: product.name,
        product_image: product.image,
        price: product.price,
        quantity: 1,
      },
    ]);
    if (error) console.log(error);
    else {
      Swal.fire({
        position: "center",
        icon: "success",
        title: t("cart_added"),
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <div className="cart-page">
      <div className="hero-banner">
        <img
          className="mainimg"
          src="https://nov-pawzy.myshopify.com/cdn/shop/files/breadcrumb-collection.jpg?v=1758009796&width=2560"
          alt=""
        />
        <div className="hero-overlay">
          <h1>{t("wl_banner")}</h1>
          <p>
            <span>{t("nav_home")}</span> • <span>{t("wl_title")}</span>
          </p>
        </div>
      </div>
      <div className="cart-container">
        <div className="cart-header">
          <div>
            <h1>{t("wl_title")}</h1>
            <p>{t("wl_sub")}</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <h2>{t("wl_empty")}</h2>
            <p>{t("wl_empty_text")}</p>
          </div>
        ) : (
          <div className="cart-products">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.product_id)}
                >
                  <FaTrash />
                </button>

                <img src={item.image} alt={getName(item)} />
                <div className="text">
                  <p>{getName(item)}</p>
                  <p>${item.price}</p>
                </div>

                <Link className="view" to={`/product/${item.product_id}`}>
                  {t("quick_view")}
                </Link>
                <button className="view" onClick={() => handleAddToCart(item)}>
                  {t("add_to_cart")}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;