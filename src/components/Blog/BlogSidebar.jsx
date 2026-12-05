import React, { useEffect, useState } from 'react'
import { CiSearch } from 'react-icons/ci';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabase/supabaseClient';
import { Spinner } from 'react-bootstrap';
import { useLang } from '../../context/LangContext';

const BlogSidebar = ({ search: searchProp, setSearch: setSearchProp }) => {
    const { t, pick } = useLang()
    const [recent, setRecent] = useState([]);
    const [categories, setCategories] = useState([]);
    const [localSearch, setLocalSearch] = useState("");
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)

    const search = searchProp !== undefined ? searchProp : localSearch
    const setSearch = setSearchProp || setLocalSearch

    useEffect(() => {
        const loadData = async () => {
            const { data: cats } = await supabase
                .from("blog_categories")
                .select("*")
                .order("id");

            const { data: rec } = await supabase
                .from("blog_posts")
                .select("id,slug,title,title_az,image_url")
                .order("created_at", { ascending: false })
                .limit(3);

            setCategories(cats || []);
            setRecent(rec || []);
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

    return (
        <div className="left-sidebar">

            <div className="categories">
                <h1>{t('categories')}</h1>
                <ul>
                    {categories.map((c) => (
                        <li key={c.id}>{pick(c, 'name')}</li>
                    ))}
                </ul>
            </div>

            <div className="search">
                <div style={{ position: 'relative' }}>
                    <form className='search-box' onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="search"
                            className="form-control search-input"
                            placeholder={t('search_placeholder')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <CiSearch id="search" size={35} />
                    </form>
                </div>
            </div>

            <div className="recent-post">
                <h1>{t('recent_post')}</h1>
                <div className="cards">
                    {recent.map((p) => (
                        <div className="cardd" key={p.id}>
                            <img src={p.image_url} alt={pick(p, 'title')} />
                            <div className="text">
                                <h5 onClick={() => navigate(`/blog/${p.slug}`)}>{pick(p, 'title')}</h5>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default BlogSidebar