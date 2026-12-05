import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '../supabase/supabaseClient'

const LangContext = createContext()

export function LangProvider({ children }) {
    const [lang, setLangState] = useState(localStorage.getItem('lang') || 'en')
    const [dict, setDict] = useState({ en: {}, az: {} })

    // translations cədvəlini bir dəfə yüklə
    useEffect(() => {
        const loadTranslations = async () => {
            const { data, error } = await supabase
                .from('translations')
                .select('key, en, az')

            if (error) {
                console.log(error)
                return
            }

            const en = {}
            const az = {}
            data.forEach((row) => {
                en[row.key] = row.en
                az[row.key] = row.az
            })
            setDict({ en, az })
        }
        loadTranslations()
    }, [])

    useEffect(() => {
        document.documentElement.lang = lang
    }, [lang])

    const setLang = (newLang) => {
        if (newLang !== 'en' && newLang !== 'az') return
        setLangState(newLang)
        localStorage.setItem('lang', newLang)
    }

    // sabit mətn: t('shop_now')
    const t = useCallback(
        (key) => dict[lang]?.[key] || dict.en?.[key] || key,
        [dict, lang]
    )

    // bazadan gələn obyekt: pick(item, 'title') -> title_az (az olduqda)
    const pick = useCallback(
        (item, field) => {
            if (!item) return ''
            if (lang === 'az' && item[`${field}_az`]) return item[`${field}_az`]
            return item[field] ?? ''
        },
        [lang]
    )

    return (
        <LangContext.Provider value={{ lang, setLang, t, pick }}>
            {children}
        </LangContext.Provider>
    )
}

export const useLang = () => useContext(LangContext)