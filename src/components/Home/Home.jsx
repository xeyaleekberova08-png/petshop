import React, { useEffect, useState } from 'react'
import { Accordion, Container } from 'react-bootstrap'
import { FaRegEye, FaRegStar, FaStar } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../../redux/cartSlice'
import { supabase } from '../../supabase/supabaseClient'
import Swal from 'sweetalert2'
import { addToWishlist, removeFromWishlist } from '../../redux/wishlistSlice'
import { getDiscountedPrice, hasProductDiscount } from '../../utils/discount'
import { useLang } from '../../context/LangContext'
import Testimonials from '../Testimonials/Testimonials'

const heroImages = [
    'https://nov-pawzy.myshopify.com/cdn/shop/files/s-2-3.jpg?v=1758682478&width=3840',
    'https://nov-pawzy.myshopify.com/cdn/shop/files/s-2-2.jpg?v=1758682478',
    'https://nov-pawzy.myshopify.com/cdn/shop/files/s-2-1.jpg?v=1758682478',
]

const Home = () => {
    const { t, pick } = useLang()

    const [products, setProducts] = useState([])
    const [petCare, setPetCare] = useState([])
    const wishlistItems = useSelector((state) => state.wishlist.items)
    const [packages, setPackages] = useState([])
    const [services, setServices] = useState([])

    useEffect(() => {
        const getServices = async () => {
            const { data, error } = await supabase
                .from('our_services')
                .select('*')
                .order('id')
            if (error) console.log(error)
            else setServices(data)
        }
        getServices()
    }, [])

    const leftServices = services.filter((item) => item.side === 'left')
    const rightServices = services.filter((item) => item.side === 'right')

    useEffect(() => {
        const getPackages = async () => {
            const { data, error } = await supabase
                .from('service_packages')
                .select('*')
                .order('id')
            if (error) console.log(error)
            else setPackages(data)
        }
        getPackages()
    }, [])

    useEffect(() => {
        const getProducts = async () => {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('id')
            if (error) console.log(error)
            else setProducts(data)
        }
        getProducts()
    }, [])

    useEffect(() => {
        const getPetCare = async () => {
            const { data, error } = await supabase
                .from('pet_care')
                .select('*')
                .order('id')
            if (error) console.log(error)
            else setPetCare(data)
        }
        getPetCare()
    }, [])

    const dispatch = useDispatch()

    const isInWishlist = (productId) => {
        return wishlistItems.some(item => item.product_id === productId)
    }

    const handleToggleWishlist = async (product) => {
        const finalPrice = getDiscountedPrice(product)
        if (isInWishlist(product.id)) {
            const { error } = await supabase
                .from('wishlist')
                .delete()
                .eq('product_id', product.id)
            if (error) console.log(error)
            else dispatch(removeFromWishlist(product.id))
        } else {
            const { data, error } = await supabase
                .from('wishlist')
                .insert([{
                    product_id: product.id,
                    title: product.name,
                    price: finalPrice,
                    image: product.image
                }])
                .select()
                .single()
            if (error) console.log(error)
            else dispatch(addToWishlist(data))
        }
    }

    const handleAddToCart = async (product) => {
        const finalPrice = getDiscountedPrice(product)
        const discountedProduct = {
            ...product,
            price: finalPrice
        }
        dispatch(addToCart(discountedProduct))

        const { error } = await supabase
            .from('cart')
            .insert([{
                product_id: product.id,
                product_name: product.name,
                product_image: product.image,
                price: finalPrice,
                quantity: 1
            }])
        if (error) console.log(error)
        Swal.fire({
            position: 'center',
            icon: 'success',
            title: t('cart_added'),
            showConfirmButton: false,
            timer: 1500
        })
    }

    const renderProduct = (product) => {
        const finalPrice = getDiscountedPrice(product)
        const hasDiscount = hasProductDiscount(product)
        const name = pick(product, 'name')

        return (
            <div className="kard" key={product.id}>
                <div className="product-img">
                    {hasDiscount && (
                        <span className="discount-badge">-{product.discount}%</span>
                    )}
                    <Link to={`/product/${product.id}`}>
                        <img className='img2' src={product.image} alt={name} />
                        <img className='img1' src={product.image_hover} alt={name} />
                    </Link>
                </div>
                <button className='addcart' onClick={() => handleAddToCart(product)}>
                    {t('add_to_cart')}
                </button>
                <div data-aos="fade-left" className="icons">
                    <FaRegEye className='icon' data-aos="fade-left" />
                    <span onClick={() => handleToggleWishlist(product)}>
                        {isInWishlist(product.id)
                            ? <FaStar data-aos="fade-left" className='icon' style={{ color: 'red' }} />
                            : <FaRegStar data-aos="fade-left" className='icon' />}
                    </span>
                </div>
                <div className="product-details">
                    <h3>{name}</h3>
                    <div className="rating">★★★★★</div>
                    {hasDiscount ? (
                        <p className="price">
                            <del>${Number(product.price).toFixed(2)}</del>{' '}
                            <strong>${finalPrice.toFixed(2)}</strong>
                        </p>
                    ) : (
                        <p className="price">${finalPrice.toFixed(2)}</p>
                    )}
                </div>
            </div>
        )
    }

    return (
        <div>
            <div id="carouselExample"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="5000">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div className="carousel-inner">
                    {heroImages.map((src, i) => (
                        <div className={`carousel-item${i === 0 ? ' active' : ''}`} key={src}>
                            <img src={src} className="d-block w-100" alt="" />
                            <div data-aos="fade-up-right" className="hero-caption">
                                <p data-aos="fade-down-right" className="hero-subtitle">{t('hero_sub')}</p>
                                <h1 data-aos="fade-down-right" className="hero-title">{t('hero_title')}</h1>
                                <p data-aos="fade-down-right" className="hero-desc">{t('hero_text')}</p>
                                <Link className='shop' data-aos="fade-down-right">{t('shop_now')}</Link>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="pet-picks" data-aos="zoom-in-right">
                <p>{t('pet_picks_sub')}</p>
                <h1>{t('pet_picks_title')}</h1>
                <div className="images">
                    <img data-aos="fade-right" width={100} src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-1.png?v=1758686620&width=380" alt="" />
                    <img data-aos="fade-right" width={100} src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-2.png?v=1758686620&width=380" alt="" />
                    <img data-aos="fade-right" width={100} src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-3.png?v=1758686619&width=380" alt="" />
                    <img data-aos="fade-right" width={100} src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-5.png?v=1758686620&width=380" alt="" />
                    <img data-aos="fade-right" width={100} src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-4.png?v=1758686742&width=380" alt="" />
                    <img data-aos="fade-right" width={100} src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-6.png?v=1758686620&width=380" alt="" />
                </div>
            </div>

            <div className="happypets">
                <img style={{borderRadius:'25px'}} className='main-img' src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-7.jpg?v=1758687229&width=900" alt="" />
                <div className="right-pet">
                    <p>{t('care_sub')}</p>
                    <h1 style={{ fontWeight: '800' }}>{t('care_title_1')} <br />
                        <span style={{ color: '#ffcb0fd5' }}>{t('care_title_2')}</span></h1>
                    <Accordion defaultActiveKey="0" flush className='accord'>
                        {petCare.map((item, index) => (
                            <Accordion.Item className='accor-item' eventKey={String(index)} key={item.id}>
                                <Accordion.Header className='header'>
                                    <img src={item.icon} alt={pick(item, 'title')} />
                                    {pick(item, 'title')}
                                </Accordion.Header>
                                <Accordion.Body>
                                    {pick(item, 'description')}
                                </Accordion.Body>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </div>
            </div>

            <div className="ourProduct" data-aos="zoom-in-right">
                <p>{t('products_sub')}</p>
                <h1>{t('products_title')}</h1>
                <div className="cards">
                    {products.slice(0, 4).map(renderProduct)}
                </div>
            </div>

            <Container className="services">
                <p>{t('services_sub')}</p>
                <h1>{t('services_title')}</h1>

                <div className="servic-lays">
                    <div className="left">
                        {leftServices.map((service) => (
                            <div data-aos="fade-left" className="left-lays" key={service.id}>
                                <img className='small-image' src={service.icon} alt={pick(service, 'title')} />
                                <div className="texts">
                                    <h4>{pick(service, 'title')}</h4>
                                    <p>{pick(service, 'description')}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <img style={{borderRadius:'25px'}} data-aos="fade-up" id='big-image' src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-1-2.jpg?v=1758188040&width=580" alt="" />

                    <div className="right">
                        {rightServices.map((service) => (
                            <div data-aos="fade-left" className="right-lays" key={service.id}>
                                <div className="texts">
                                    <h4>{pick(service, 'title')}</h4>
                                    <p>{pick(service, 'description')}</p>
                                </div>
                                <img className='small-image' src={service.icon} alt={pick(service, 'title')} />
                            </div>
                        ))}
                    </div>
                </div>
            </Container>

              <div className="ourProduct" data-aos="zoom-in-right">
                <p>{t('products_sub')}</p>
                <h1>{t('products_title')}</h1>
                <div className="cards">
                    {products.slice(5, 9).map(renderProduct)}
                </div>
            </div>

            

           

            <div className="middle">
                <img id='left-img' src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-2-9.png?v=1758788116&width=650" alt="" />
                <div className="right">
                    <img width={67} src="https://nov-pawzy.myshopify.com/cdn/shop/files/icon-2-11.png?v=1758788225&width=380" alt="" />
                    <h2>{t('offer_title_1')} <br /> {t('offer_title_2')}</h2>
                    <p>{t('offer_text')}</p>
                    <button>{t('shop_now')}</button>
                </div>
            </div>

            <Container className="service-packages">
                <p>{t('packages_sub')}</p>
                <h1>{t('packages_title')}</h1>

                <div className="packages">
                    {packages.map((pkg) => (
                        <div className="package" key={pkg.id}>
                            <img src={pkg.image} alt={pick(pkg, 'title')} />
                            <h3>{pick(pkg, 'title')}</h3>
                            <h2>${Number(pkg.price)}/<span>{pick(pkg, 'duration')}</span></h2>
                            <p>{pick(pkg, 'description')}</p>
                            <button>{t('choose_package')}</button>
                        </div>
                    ))}
                </div>
            </Container>

             <Testimonials />

            
        </div>
    )
}

export default Home