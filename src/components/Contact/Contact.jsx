import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './contact.css'
import { useLang } from '../../context/LangContext'

export default function Contact() {
  const { t } = useLang()
  const formRef = useRef(null)
  const [status, setStatus] = useState({ type: '', key: '' })
  const [sending, setSending] = useState(false)

  const info = [
    { title: t('info_address'), text: '2357 Gordon Street, CA' },
    { title: t('info_phone'), text: '+(123) - 456 - 7890' },
    { title: t('info_email'), text: 'Pawzys@example.com' },
    { title: t('info_hours'), text: t('hours_text') },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus({ type: '', key: '' })

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      )
      setStatus({ type: 'success', key: 'contact_success' })
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus({ type: 'error', key: 'contact_error' })
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="contact">
      <div className="contact-head">
        <span>{t('contact_sub')}</span>
        <h2>{t('contact_title')}</h2>
        <p>{t('contact_text')}</p>
      </div>

      <div className="contact-info">
        {info.map((i, index) => (
          <div key={index} className="info-card">
            <h4>{i.title}</h4>
            <p>{i.text}</p>
          </div>
        ))}
      </div>

      <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
        <div className="row">
          <input type="text" name="from_name" placeholder={t('form_name')} required />
          <input type="email" name="from_email" placeholder={t('form_email')} required />
        </div>
        <div className="row">
          <input type="tel" name="phone" placeholder={t('form_phone')} />
          <input type="text" name="subject" placeholder={t('form_subject')} required />
        </div>
        <textarea name="message" rows="7" placeholder={t('form_message')} required />

        <button type="submit" disabled={sending}>
          {sending ? t('sending') : t('send_message')}
        </button>

        {status.key && (
          <p className={`status ${status.type}`}>{t(status.key)}</p>
        )}
      </form>
    </div>
  )
}