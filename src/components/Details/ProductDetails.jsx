// import { useEffect, useState } from "react";
// import { useDispatch } from "react-redux"
// import { Link, useParams } from "react-router-dom";
// import { supabase } from "../../supabase/supabaseClient";
// import { addToCart, updateQuantity } from "../../redux/cartSlice";
// import { Container, Spinner } from "react-bootstrap";
// import './ProductDetails.css'
// import Swal from "sweetalert2";
// import { IoMdShare } from "react-icons/io";
// import { CiCircleQuestion, CiDeliveryTruck } from "react-icons/ci";
// import { MdMessage } from "react-icons/md";
// import { BsBoxSeam } from "react-icons/bs";
// import { getDiscountedPrice, hasProductDiscount } from "../../utils/discount";
// import { useLang } from "../../context/LangContext";

// const ProductDetails = () => {
//   const { t, pick } = useLang()
//   const dispatch = useDispatch();
//   const [product, setProduct] = useState(null)
//   const { id } = useParams()
//   const [mainImage, setMainImage] = useState('')
//   const [quantity, setQuantity] = useState(1)
//   const [cartItem, setCartItem] = useState(null)

//   useEffect(() => {
//     const getProduct = async () => {
//       const { data, error } = await supabase
//         .from('products')
//         .select('*')
//         .eq('id', id)
//         .single()

//       if (error) console.log(error)
//       else {
//         setProduct(data)
//         setMainImage(data.image)
//       }
//     }

//     const getCartItem = async () => {
//       const { data, error } = await supabase
//         .from('cart')
//         .select('*')
//         .eq('product_id', id)
//         .limit(1)
//       if (error) console.log(error)
//       else if (data.length > 0) {
//         setCartItem(data[0])
//         setQuantity(data[0].quantity)
//       }
//       else {
//         setCartItem(null)
//         setQuantity(1)
//       }
//     }

//     getProduct()
//     getCartItem()
//   }, [id])

//   const handleAddToCart = async () => {
//     if (cartItem) {
//       Swal.fire({
//         position: 'center',
//         icon: 'success',
//         title: t('cart_added'),
//         showConfirmButton: false,
//         timer: 1500
//       })
//       return
//     }
//     const finalPrice = getDiscountedPrice(product)
//     const discountedProduct = {
//       ...product,
//       price: finalPrice,
//     }
//     dispatch(addToCart(discountedProduct))

//     const { error } = await supabase
//       .from('cart')
//       .insert([{
//         product_id: product.id,
//         product_name: product.name,
//         product_image: product.image,
//         price: finalPrice,
//         quantity: quantity
//       }])

//     if (error) console.log(error)
//   }

//   const handleQuantityChange = async (newQuantity) => {
//     if (newQuantity < 1) return
//     if (!cartItem) {
//       setQuantity(newQuantity)
//       return
//     }
//     const { error } = await supabase
//       .from('cart')
//       .update({ quantity: newQuantity })
//       .eq('id', cartItem.id)

//     if (error) console.log(error)
//     else {
//       dispatch(updateQuantity({ id: cartItem.id, quantity: newQuantity }))
//       setQuantity(newQuantity)
//       setCartItem({ ...cartItem, quantity: newQuantity })
//     }
//   }

//   if (!product) return (
//     <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
//       <Spinner animation="border" variant="warning" />
//     </div>
//   )

//   const allImages = [...new Set([product.image, product.image_hover, ...(product.images || [])])]
//   const finalPrice = getDiscountedPrice(product)
//   const hasDiscount = hasProductDiscount(product)
//   const name = pick(product, 'name')

//   return (
//     <div>
//       <Container className="details">

//         <div className="details-left">
//           <img className="main-image" src={mainImage} alt={name} />
//           <div className="thumbs">
//             {allImages.map((img, index) => (
//               <img className={img === mainImage ? 'thumb active' : 'thumb'}
//                 key={index} src={img} alt="" onClick={() => setMainImage(img)}
//               />
//             ))}
//           </div>
//         </div>

//         <div className="details-right">
//           <h4>{name}</h4>
//           <Link className="view1">{t('pd_reviews')}</Link>
//           {hasDiscount ? (
//             <h4>
//               <del>${Number(product.price).toFixed(2)}</del>{' '}
//               <strong>${finalPrice.toFixed(2)}</strong>
//             </h4>
//           ) : (
//             <h4>${finalPrice.toFixed(2)}</h4>
//           )}
//           <p style={{ fontSize: '13px' }}>{t('pd_intro')}</p>
//           <div className="four">
//             <p>{pick(product, 'description')}</p>
//             <p>{t('pd_available')} {t('pd_in_stock')}</p>
//             <p>{t('pd_tags')} {t('pd_tags_value')}</p>
//             <p>{t('pd_sku')} a-123</p>
//             <p>{t('pd_category')} {pick(product, 'category')}</p>
//           </div>
//           <div className="counter-cart">
//             <div className="counterBtns">
//               <button className="countBtns" onClick={() => handleQuantityChange(quantity - 1)}>-</button>
//               <span>{quantity}</span>
//               <button className="countBtns" onClick={() => handleQuantityChange(quantity + 1)}>+</button>
//             </div>

//             <button className="addtobag" onClick={handleAddToCart}>{t('pd_add_bag')}</button>
//           </div>

//           <button className="addtobag">{t('pd_buy_now')}</button>

//           <div className="icons">
//             <div className="icon">
//               <IoMdShare /><p>{t('pd_share')}</p>
//             </div>
//             <div className="icon">
//               <CiCircleQuestion /><p> {t('pd_ask')}</p>
//             </div>
//             <div className="icon">
//               <MdMessage />
//               <p> {t('nav_faq')}</p>
//             </div>
//           </div>

//           <div className="benefits">
//             <p>{t('pd_benefits')}</p>
//             <img src="https://nov-pawzy.myshopify.com/cdn/shop/files/policy-detailpage.jpg?v=1758009843&width=700" alt="" />
//           </div>
//           <div className="orders">
//             <div className="order">
//               <BsBoxSeam />
//               <p>{t('pd_ship')}</p>
//             </div>
//             <div className="order">
//               <CiDeliveryTruck />
//               <p>{t('pd_free_ship')}</p>
//             </div>
//           </div>

//         </div>
//       </Container>
//     </div>
//   )
// }

// export default ProductDetails












import { useEffect, useState } from "react";
import { useDispatch } from "react-redux"
import { useParams } from "react-router-dom";
import { supabase } from "../../supabase/supabaseClient";
import { addToCart, updateQuantity } from "../../redux/cartSlice";
import { Container, Spinner } from "react-bootstrap";
import './ProductDetails.css'
import Swal from "sweetalert2";
import { IoMdShare } from "react-icons/io";
import { CiCircleQuestion, CiDeliveryTruck } from "react-icons/ci";
import { MdMessage } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { getDiscountedPrice, hasProductDiscount } from "../../utils/discount";
import { useLang } from "../../context/LangContext";
import ProductReviews from "../ProductReviews/ProductReviews";


const ProductDetails = () => {
  const { t, pick } = useLang()
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null)
  const { id } = useParams()
  const [mainImage, setMainImage] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [cartItem, setCartItem] = useState(null)

  useEffect(() => {
    const getProduct = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (error) console.log(error)
      else {
        setProduct(data)
        setMainImage(data.image)
      }
    }

    const getCartItem = async () => {
      const { data, error } = await supabase
        .from('cart')
        .select('*')
        .eq('product_id', id)
        .limit(1)
      if (error) console.log(error)
      else if (data.length > 0) {
        setCartItem(data[0])
        setQuantity(data[0].quantity)
      }
      else {
        setCartItem(null)
        setQuantity(1)
      }
    }

    getProduct()
    getCartItem()
  }, [id])

  const handleAddToCart = async () => {
    if (cartItem) {
      Swal.fire({
        position: 'center',
        icon: 'success',
        title: t('cart_added'),
        showConfirmButton: false,
        timer: 1500
      })
      return
    }
    const finalPrice = getDiscountedPrice(product)
    const discountedProduct = {
      ...product,
      price: finalPrice,
    }
    dispatch(addToCart(discountedProduct))

    const { error } = await supabase
      .from('cart')
      .insert([{
        product_id: product.id,
        product_name: product.name,
        product_image: product.image,
        price: finalPrice,
        quantity: quantity
      }])

    if (error) console.log(error)
  }

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return
    if (!cartItem) {
      setQuantity(newQuantity)
      return
    }
    const { error } = await supabase
      .from('cart')
      .update({ quantity: newQuantity })
      .eq('id', cartItem.id)

    if (error) console.log(error)
    else {
      dispatch(updateQuantity({ id: cartItem.id, quantity: newQuantity }))
      setQuantity(newQuantity)
      setCartItem({ ...cartItem, quantity: newQuantity })
    }
  }

  if (!product) return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <Spinner animation="border" variant="warning" />
    </div>
  )

  const allImages = [...new Set([product.image, product.image_hover, ...(product.images || [])])]
  const finalPrice = getDiscountedPrice(product)
  const hasDiscount = hasProductDiscount(product)
  const name = pick(product, 'name')

  return (
    <div>
      <Container className="details">

        <div className="details-left">
          <div className="main-img-box">
            {hasDiscount && (
              <span className="discount-badge">-{product.discount}%</span>
            )}
            <img className="main-image" src={mainImage} alt={name} />
          </div>
          <div className="thumbs">
            {allImages.map((img, index) => (
              <img className={img === mainImage ? 'thumb active' : 'thumb'}
                key={index} src={img} alt="" onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        <div className="details-right">
          <h4>{name}</h4>
          <a href="#reviews" className="view1">{t('pd_reviews')}</a>
          {hasDiscount ? (
            <h4>
              <del>${Number(product.price).toFixed(2)}</del>{' '}
              <strong>${finalPrice.toFixed(2)}</strong>
            </h4>
          ) : (
            <h4>${finalPrice.toFixed(2)}</h4>
          )}
          <p style={{ fontSize: '13px' }}>{t('pd_intro')}</p>
          <div className="four">
            <p>{pick(product, 'description')}</p>
            <p>{t('pd_available')} {t('pd_in_stock')}</p>
            <p>{t('pd_tags')} {t('pd_tags_value')}</p>
            <p>{t('pd_sku')} a-123</p>
            <p>{t('pd_category')} {pick(product, 'category')}</p>
          </div>
          <div className="counter-cart">
            <div className="counterBtns">
              <button className="countBtns" onClick={() => handleQuantityChange(quantity - 1)}>-</button>
              <span>{quantity}</span>
              <button className="countBtns" onClick={() => handleQuantityChange(quantity + 1)}>+</button>
            </div>

            <button className="addtobag" onClick={handleAddToCart}>{t('pd_add_bag')}</button>
          </div>

          <button className="addtobag buynow">{t('pd_buy_now')}</button>

          <div className="icons">
            <div className="icon">
              <IoMdShare /><p>{t('pd_share')}</p>
            </div>
            <div className="icon">
              <CiCircleQuestion /><p> {t('pd_ask')}</p>
            </div>
            <div className="icon">
              <MdMessage />
              <p> {t('nav_faq')}</p>
            </div>
          </div>

          <div className="benefits">
            <p>{t('pd_benefits')}</p>
            <img src="https://nov-pawzy.myshopify.com/cdn/shop/files/policy-detailpage.jpg?v=1758009843&width=700" alt="" />
          </div>
          <div className="orders">
            <div className="order">
              <BsBoxSeam />
              <p>{t('pd_ship')}</p>
            </div>
            <div className="order">
              <CiDeliveryTruck />
              <p>{t('pd_free_ship')}</p>
            </div>
          </div>

        </div>
      </Container>

      <ProductReviews productId={product.id} />
    </div>
  )
}

export default ProductDetails