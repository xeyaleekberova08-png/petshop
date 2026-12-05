import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { useState } from "react"
import { supabase } from "../../supabase/supabaseClient"
import { useLang } from "../../context/LangContext"
import './account.css'
const Account = () => {
    const { t, lang } = useLang()
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [name, setName] = useState(user?.user_metadata?.full_name ?? '')
    const [message, setMessage] = useState('')
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSave = async (e) => {
        e.preventDefault();
        setMessage('')
        setError('')
        setLoading(true)

        const { error: updateError } = await supabase.auth.updateUser({
            data: { full_name: name }
        });
        setLoading(false)

        if (updateError) {
            setError(updateError.message)
        } else {
            setMessage('profile_updated')
        }
    };

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

       return (
        <div className="container account-page">
            <div className="card shadow-sm p-4">
                <h2 className="text-center mb-4">{t('account_title')}</h2>
                <form onSubmit={handleSave}>

                    <label className="form-label">{t('full_name')}</label>
                    <input
                        className="form-control mb-3"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        type="text"
                    />

                    <label className="form-label">{t('info_email')}</label>
                    <input
                        className="form-control mb-3"
                        value={user.email}
                        type="email"
                        disabled
                    />

                    <p className="text-muted small">
                        {t('member_since')}{' '}
                        {new Date(user.created_at).toLocaleDateString(lang === 'az' ? 'az-AZ' : 'en-US')}
                    </p>

                    {message && <div className="alert alert-success">{t(message)}</div>}
                    {error && <div className="alert alert-danger">{error}</div>}

                    <button type="submit" disabled={loading} className="btn btn-warning w-100 mb-2">
                        {loading ? t('saving') : t('save_changes')}
                    </button>
                </form>
                <button className="btn btn-outline-dark w-100" onClick={handleLogout}>
                    {t('logout')}
                </button>
            </div>
        </div>
    )
}

export default Account