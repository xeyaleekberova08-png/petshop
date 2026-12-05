import { useEffect, useState } from "react";
import { supabase } from "../../supabase/supabaseClient";
import { Accordion, Spinner } from "react-bootstrap";
import { useLang } from "../../context/LangContext";
import './faqs.css'

const Faqs = () => {
    const { t, pick } = useLang();
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getFaqs = async () => {
            const { data, error } = await supabase
                .from("faqs")
                .select("*")
                .order("id", { ascending: true });

            if (error) console.log(error);
            else {
                setFaqs(data);
            }
            setLoading(false);
        };
        getFaqs();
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

    return (
        <section className="faqs-page">
            <div className="hero-banner">
                <img className='mainimg' src="https://nov-pawzy.myshopify.com/cdn/shop/files/breadcrumb-collection.jpg?v=1758009796&width=2560" alt="" />
                <div className="hero-overlay">
                    <h1>{t('faq_title')}</h1>
                    <p><span>{t('nav_home')}</span> • <span>{t('faq_title')}</span></p>
                </div>
            </div>

            <Accordion defaultActiveKey="0">
                {faqs.map((item) => (
                    <Accordion.Item key={item.id} eventKey={String(item.id)}>
                        <Accordion.Header>{pick(item, 'question')}</Accordion.Header>
                        <Accordion.Body>
                            {pick(item, 'answer')}
                        </Accordion.Body>
                    </Accordion.Item>
                ))}
            </Accordion>
        </section>
    );
};

export default Faqs;