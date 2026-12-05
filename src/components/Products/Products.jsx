import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "../../supabase/supabaseClient";
import { addToWishlist, removeFromWishlist } from "../../redux/wishlistSlice";
import { addToCart } from "../../redux/cartSlice";
import Swal from "sweetalert2";
import { Container, Spinner } from "react-bootstrap";
import { FaRegEye, FaRegStar, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./products.css";
import { getDiscountedPrice, hasProductDiscount } from "../../utils/discount";
import { useLang } from "../../context/LangContext";

const Products = () => {
  const { t, pick, lang } = useLang();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id");
      if (error) console.log(error);
      else setProducts(data);
      setLoading(false);
    };
    getProducts();
  }, []);

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "100px",
        }}
      >
        <Spinner animation="border" variant="warning" />
      </div>
    );

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.product_id === productId);
  };

  const handleToggleWishlist = async (product) => {
    const finalPrice = getDiscountedPrice(product);
    if (isInWishlist(product.id)) {
      const { error } = await supabase
        .from("wishlist")
        .delete()
        .eq("product_id", product.id);
      if (error) console.log(error);
      else dispatch(removeFromWishlist(product.id));
    } else {
      const { data, error } = await supabase
        .from("wishlist")
        .insert([
          {
            product_id: product.id,
            title: product.name,
            price: finalPrice,
            image: product.image,
          },
        ])
        .select()
        .single();
      if (error) console.log(error);
      else dispatch(addToWishlist(data));
    }
  };

  const handleAddToCart = async (product) => {
    const finalPrice = getDiscountedPrice(product);
    const discountedProduct = {
      ...product,
      price: finalPrice,
    };
    dispatch(addToCart(discountedProduct));

    const { error } = await supabase.from("cart").insert([
      {
        product_id: product.id,
        product_name: product.name,
        product_image: product.image,
        price: finalPrice,
        quantity: 1,
      },
    ]);
    if (error) console.log(error);
    Swal.fire({
      position: "center",
      icon: "success",
      title: t("cart_added"),
      showConfirmButton: false,
      timer: 1500,
    });
  };

  // filtr üçün dəyər ingiliscə qalır, yalnız göstərilən yazı tərcümə olunur
  const categories = [
    "all",
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];

  const categoryLabel = (cat) => {
    if (cat === "all") return t("all_categories");
    const product = products.find((p) => p.category === cat);
    return product ? pick(product, "category") : cat;
  };

  const searchValue = search.toLowerCase();
  let filteredProducts = products.filter((p) => {
    const matchSearch =
      (p.name || "").toLowerCase().includes(searchValue) ||
      (p.name_az || "").toLowerCase().includes(searchValue);
    const matchCategory = category === "all" || p.category === category;
    return matchCategory && matchSearch;
  });

  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => getDiscountedPrice(a) - getDiscountedPrice(b)
    );
  } else if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => getDiscountedPrice(b) - getDiscountedPrice(a)
    );
  } else if (sort === "az") {
    filteredProducts = [...filteredProducts].sort((a, b) =>
      pick(a, "name").localeCompare(pick(b, "name"), lang)
    );
  }

  return (
    <Container className="products-page">
      <div className="products-head">
        <p>{t("shop_sub")}</p>
        <h1>{t("all_products")}</h1>
      </div>

      <div className="filter-bar">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder={t("search_products")}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option value={cat} key={cat}>
              {categoryLabel(cat)}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">{t("sort_default")}</option>
          <option value="low">{t("sort_low")}</option>
          <option value="high">{t("sort_high")}</option>
          <option value="az">{t("sort_az")}</option>
        </select>
      </div>

      <div className="cards">
        {filteredProducts.length === 0 ? (
          <p className="no-result">{t("no_products")}</p>
        ) : (
          filteredProducts.map((product) => {
            const finalPrice = getDiscountedPrice(product);
            const hasDiscount = hasProductDiscount(product);
            const name = pick(product, "name");
            return (
              <div className="kard" key={product.id}>
                <div className="product-img">
                  {hasDiscount && (
                    <span className="discount-badge">-{product.discount}%</span>
                  )}

                  <Link to={`/product/${product.id}`}>
                    <img className="img2" src={product.image} alt={name} />
                    <img className="img1" src={product.image_hover} alt={name} />
                  </Link>
                </div>
                <button
                  className="addcart"
                  onClick={() => handleAddToCart(product)}
                >
                  {t("add_to_cart")}
                </button>
                <div data-aos="fade-left" className="icons">
                  <FaRegEye className="icon" data-aos="fade-left" />
                  <span onClick={() => handleToggleWishlist(product)}>
                    {isInWishlist(product.id) ? (
                      <FaStar
                        data-aos="fade-left"
                        className="icon"
                        style={{ color: "red" }}
                      />
                    ) : (
                      <FaRegStar data-aos="fade-left" className="icon" />
                    )}
                  </span>
                </div>
                <div className="product-details">
                  <h3>{name}</h3>
                  <div className="rating">★★★★★</div>
                  {hasDiscount ? (
                    <p className="price">
                      <del>${Number(product.price).toFixed(2)}</del>{" "}
                      <strong>${finalPrice.toFixed(2)}</strong>
                    </p>
                  ) : (
                    <p className="price">${finalPrice.toFixed(2)}</p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </Container>
  );
};

export default Products;