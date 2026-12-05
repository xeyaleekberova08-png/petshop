import './blog.css'
import { supabase } from "../../supabase/supabaseClient.js";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import BlogSidebar from './BlogSidebar.jsx';
import { Spinner } from 'react-bootstrap';
import { useLang } from '../../context/LangContext';

const Blog = () => {
    const { t, pick } = useLang()
    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const loadData = async () => {
            const { data: allPosts } = await supabase
                .from("blog_posts")
                .select("*")
                .order("created_at", { ascending: false });
            setPosts(allPosts || [])
            setLoading(false)
        };
        loadData();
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

    const searchValue = search.toLowerCase()
    const filteredPosts = posts.filter((p) =>
        (p.title || '').toLowerCase().includes(searchValue) ||
        (p.title_az || '').toLowerCase().includes(searchValue)
    )

    return (
        <div>
            <div className="hero-banner">
                <img
                    className="mainimg"
                    src="https://nov-pawzy.myshopify.com/cdn/shop/files/breadcrumb-collection.jpg?v=1758009796&width=2560"
                    alt=""
                />
                <div className="hero-overlay">
                    <h1>{t('news')}</h1>
                    <p>
                        <span>{t('nav_home')}</span> • <span>{t('news')}</span>
                    </p>
                </div>
            </div>

            <div className="main">
                <BlogSidebar search={search} setSearch={setSearch} />

                <div className="right-sidebar">
                    <div className="bigCards">
                        {filteredPosts.map((p) => (
                            <div className="bigCard" key={p.id}>
                                <img src={p.image_url} alt={pick(p, 'title')} />
                                <h1>{pick(p, 'title')}</h1>
                                <p>{pick(p, 'content').slice(0, 200)}...</p>
                                <button className='readmore' onClick={() => navigate(`/blog/${p.slug}`)}>
                                    {t('read_more')}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Blog;