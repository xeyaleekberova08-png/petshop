import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaStar, FaPaw } from "react-icons/fa";
import { supabase } from "../../supabase/supabaseClient";
import { useLang } from "../../context/LangContext";
import "swiper/css";
import "./testimonials.css";

const Testimonials = () => {
    const { t } = useLang();
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReviews = async () => {
            const { data, error } = await supabase
                .from("testimonials")
                .select("*")
                .order("sort_order", { ascending: true });

            if (!error && data) setReviews(data);
            setLoading(false);
        };

        fetchReviews();
    }, []);

    if (loading || reviews.length === 0) return null;

    return (
        <section className="testimonials">
            <Swiper
                modules={[Autoplay]}
                loop={reviews.length >= 4}
                centeredSlides
                spaceBetween={36}
                slidesPerView={1.15}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                breakpoints={{
                    768: { slidesPerView: 1.3 },
                    1200: { slidesPerView: 1.6 },
                }}
            >
                {reviews.map((r) => (
                    <SwiperSlide key={r.id}>
                        <div className="review-card">
                            <img src={r.image_url} alt={r.name} className="review-img" />

                            <div className="review-body">
                                <div className="review-stars">
                                    {[...Array(r.rating)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>
                                <p className="review-text">{t(r.text_key)}</p>
                                <p className="review-author">
                                    {r.name} - <span>{t(r.place_key)}</span>
                                </p>
                            </div>

                            <FaPaw className="review-paw" />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default Testimonials;