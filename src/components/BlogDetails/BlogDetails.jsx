import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../supabase/supabaseClient";
import { Spinner } from "react-bootstrap";
import BlogSidebar from "../Blog/BlogSidebar";
import { useLang } from "../../context/LangContext";
import './blogdetails.css'

const BlogDetails = () => {
    const { t, pick } = useLang();
    const { slug } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPost = async () => {
            const { data, error } = await supabase
                .from("blog_posts")
                .select("*")
                .eq("slug", slug)
                .maybeSingle();

            if (error) console.log(error);
            setPost(data);
            setLoading(false);
        };
        loadPost();
    }, [slug]);

    if (loading)
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "140px",
                }}
            >
                <Spinner animation="border" variant="warning" />
            </div>
        );

    if (!post) return <p className="blog-details-msg">{t('post_not_found')}</p>;

    return (
        <div className="main blog-details-page">
            <BlogSidebar />
            <div className="right-sidebar">
                <div className="blog-details">
                    <button className="back" onClick={() => navigate("/blog")}>{t('back')}</button>
                    <img src={post.image_url} alt={pick(post, 'title')} />
                    <h1>{pick(post, 'title')}</h1>
                    <p>{pick(post, 'content')}</p>

                    <div className="gallery">
                        <img src={post.image_2} alt={pick(post, 'title')} />
                        <img src={post.image_3} alt={pick(post, 'title')} />
                    </div>
                    <p>{pick(post, 'content_2')}</p>
                </div>
            </div>
        </div>
    );
};

export default BlogDetails;