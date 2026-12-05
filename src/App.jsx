import React, { useEffect } from "react";
import Header from "./layouts/Header/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home";
import Aos from "aos";
import "aos/dist/aos.css";
import Cart from "./components/Cart/Cart";
import { useDispatch } from "react-redux";
import { setCart } from "./redux/cartSlice";
import { setWishlist } from "./redux/wishlistSlice";
import { supabase } from "./supabase/supabaseClient";
import Wishlist from "./components/Wishlist/Wishlist";
import ProductDetails from "./components/Details/ProductDetails";
import Footer from "./layouts/Footer/Footer";
import Products from "./components/Products/Products";
import Faqs from "./components/FAQS/Faqs";
import Notfound from "./components/Notfound/Notfound";
import About from "./components/About/About";
import Blog from "./components/Blog/Blog";
import BlogDetails from "./components/BlogDetails/BlogDetails";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Account from "./components/Account/Account";
import Checkout from "./components/Checkout/Checkout";
import Dashboard from "./components/Dashboard/Dashboard";
import AddProduct from "./components/Dashboard/AddProduct";
import EditProduct from "./components/Dashboard/EditProduct";
import AdminRoute from "./components/AdminRoute/AdminRoute";
import Contact from "./components/Contact/Contact";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
    });
    loadCart();
    loadWishlist();
  }, []);

  const loadCart = async () => {
    const { data, error } = await supabase.from("cart").select();
    if (error) console.log(error);
    else dispatch(setCart(data));
  };

  const loadWishlist = async () => {
    const { data, error } = await supabase.from("wishlist").select();
    if (error) console.log(error);
    else dispatch(setWishlist(data));
  };

  return (
    <>
      <Header />
      <div className="page-wrapper">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/products" element={<Products />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route
          path="/dashboard/add"
          element={
            <AdminRoute>
              <AddProduct />
            </AdminRoute>
          }
        />
        <Route
          path="/dashboard/edit/:id"
          element={
            <AdminRoute>
              <EditProduct />
            </AdminRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          }
        />
        <Route path="*" element={<Notfound />} />
      </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;