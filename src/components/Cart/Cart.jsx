import React, { useEffect, useState } from 'react'
import { supabase } from '../../supabase/supabaseClient';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, removeFromCart, setCart, updateQuantity } from '../../redux/cartSlice';
import { FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';

const Cart = () => {
    const { t, pick } = useLang()
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch();
    const [productsMap, setProductsMap] = useState({})

    useEffect(() => {
        getCart()
        getProducts()
    }, [])

    const getCart = async () => {
        const { data, error } = await supabase.from('cart').select()
        if (error) {
            console.log(error);
        } else { dispatch(setCart(data)) }
    }

    // məhsul adının tərcüməsi üçün (name_az)
    const getProducts = async () => {
        const { data, error } = await supabase.from('products').select('*')
        if (error) {
            console.log(error)
            return
        }
        const map = {}
        data.forEach((p) => { map[p.id] = p })
        setProductsMap(map)
    }

    const getName = (item) =>
        productsMap[item.product_id]
            ? pick(productsMap[item.product_id], 'name')
            : item.product_name

    const confirmOptions = () => ({
        title: t('confirm_title'),
        text: t('confirm_text'),
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: t('confirm_yes'),
        cancelButtonText: t('cancel'),
    })

    const handleRemove = async (id) => {
        Swal.fire(confirmOptions()).then(async (result) => {
            if (result.isConfirmed) {
                const { error } = await supabase.from('cart').delete().eq('id', id)
                if (error) console.log(error)
                else dispatch(removeFromCart(id))

                Swal.fire({
                    title: t('deleted_title'),
                    text: t('deleted_text'),
                    icon: 'success'
                })
            }
        })
    }

    const handleClearCart = async () => {
        Swal.fire(confirmOptions()).then(async (result) => {
            if (result.isConfirmed) {
                const ids = items.map(item => item.id)
                const { error } = await supabase.from('cart').delete().in('id', ids)
                if (error) { console.log(error) }
                dispatch(clearCart())

                Swal.fire({
                    title: t('deleted_title'),
                    text: t('cart_cleared_text'),
                    icon: 'success'
                })
            }
        })
    }

    const handleQuantityChange = async (id, newQuantity) => {
        if (newQuantity < 1) return

        const { error } = await supabase
            .from('cart')
            .update({ quantity: newQuantity })
            .eq('id', id)

        if (error) console.log(error)
        else dispatch(updateQuantity({ id, quantity: newQuantity }))
    }

    const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0)

    return (
        <div className="cart-page">
            <div className="hero-banner">
                <img className='mainimg' src="https://nov-pawzy.myshopify.com/cdn/shop/files/breadcrumb-collection.jpg?v=1758009796&width=2560" alt="" />
                <div className="hero-overlay">
                    <h1>{t('cart_banner')}</h1>
                    <p><span>{t('nav_home')}</span> • <span>{t('cart_title')}</span></p>
                </div>
            </div>
            <div className="cart-container">

                <div className="cart-header">
                    <div>
                        <h1>{t('cart_title')}</h1>
                        <p>{t('cart_sub')}</p>
                    </div>
                    {items.length > 0 && (
                        <button className='clear-cart' onClick={handleClearCart}>{t('clear_cart')}</button>
                    )}
                </div>

                {items.length === 0 ? (
                    <div className="empty-cart">
                        <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-svg-download-png-1800917.png" alt="" />
                        <h2>{t('cart_empty')}</h2>
                        <p>{t('cart_empty_text')}</p>
                        <button>{t('continue_shopping')} →</button>
                    </div>
                ) : (
                    <div className="cart-content">

                        <div className="cart-products">
                            <div className="cart-table-header">
                                <span>{t('th_product')}</span>
                                <span>{t('th_price')}</span>
                                <span>{t('th_quantity')}</span>
                                <span>{t('total')}</span>
                                <span></span>
                            </div>

                            {items.map((item) => (
                                <div className="cart-item" key={item.id}>
                                    <div className="product-info">
                                        <img src={item.product_image} alt={getName(item)} />
                                        <h3>{getName(item)}</h3>
                                    </div>
                                    <div className="product-price">
                                        ${item.price}
                                    </div>

                                    <div className="counterBtns">
                                        <button className='countBtns' onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button className='countBtns' onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <div className="product-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    <button className='remove-btn' onClick={() => handleRemove(item.id)}> <FaTrash /></button>
                                </div>
                            ))}
                            <div className="continue-shopping">← {t('continue_shopping')}</div>
                        </div>

                        <div className="order-summary">
                            <h2>{t('order_summary')}</h2>
                            <div className="summary-row">
                                <span>{t('subtotal')} ({items.length})</span>
                                <span>${cartTotal}</span>
                            </div>
                            <div className="summary-row">
                                <span>{t('shipping')}</span>
                                <span>{t('free')}</span>
                            </div>

                            <div className="summary-total">
                                <span>{t('total')}</span>
                                <span>${cartTotal}</span>
                            </div>

                            <Link to='/checkout' className="checkout-btn">{t('checkout')} →</Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Cart