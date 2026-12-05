import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabase/supabaseClient";
import { FaEye, FaRegEyeSlash } from "react-icons/fa";
import { useLang } from "../../context/LangContext";
import './login.css'

const Login = () => {
    const { t } = useLang();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const { error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        setLoading(false);

        if (signInError) {
            setError(signInError.message);
        } else {
            navigate("/");
        }
    };

    const errorText =
        error === "Invalid login credentials" ? t("login_invalid") : error;

    return (
        <div className="login-page">
            <div className="login-card">
                <h2 className="login-title">{t("login_title")}</h2>
                <p className="login-subtitle">{t("login_sub")}</p>

                <form onSubmit={handleSubmit}>
                    <input
                        value={email}
                        placeholder={t("login_email")}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        type="email"
                        className="form-control mb-3"
                        required
                    />
                    <div className="login-password-wrapper mb-3">
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type={showPassword ? "text" : "password"}
                            className="form-control"
                            autoComplete="current-password"
                            placeholder={t("login_password")}
                            required
                        />
                        <button
                            className="login-toggle-btn"
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {!showPassword ? <FaEye /> : <FaRegEyeSlash />}
                        </button>
                    </div>
                    {error && <div className="alert alert-danger">{errorText}</div>}

                    <button
                        className="btn login-btn w-100"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? t("please_wait") : t("sign_in")}
                    </button>
                </form>

                <p className="login-switch">
                    {t("login_no_account")} <Link to="/register">{t("register_link")}</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;