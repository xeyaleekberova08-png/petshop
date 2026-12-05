import { useEffect, useState } from 'react'
import './about.css'
import { supabase } from '../../supabase/supabaseClient'
import { useLang } from '../../context/LangContext'
import { Spinner } from 'react-bootstrap'

export default function About() {
  const { t, pick } = useLang()
  const [intro, setIntro] = useState(null)
  const [steps, setSteps] = useState([])
  const [sections, setSections] = useState([])
  const [team, setTeam] = useState([])
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadData() {
      const [introRes, stepsRes, sectionsRes, teamRes, storesRes] =
        await Promise.all([
          supabase.from('about_intro').select('*').limit(1).maybeSingle(),
          supabase.from('how_we_work').select('*').order('sort_order'),
          supabase.from('about_sections').select('*').order('sort_order'),
          supabase.from('team_members').select('*').order('sort_order'),
          supabase.from('stores').select('*').order('id'),
        ])

      const err =
        introRes.error ||
        stepsRes.error ||
        sectionsRes.error ||
        teamRes.error ||
        storesRes.error

      if (err) {
        setError(err.message)
      } else {
        setIntro(introRes.data)
        setSteps(stepsRes.data)
        setSections(sectionsRes.data)
        setTeam(teamRes.data)
        setStores(storesRes.data)
      }
      setLoading(false)
    }

    loadData()
  }, [])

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
  if (error) return <p>{t('error')}: {error}</p>

  return (
    <div className="about">
    
      {intro && (
        <section className="about-intro">
          <div className="intro-images">
            <img className="img-big" src={intro.image_left} alt="Pet lovers" />
            <img className="img-small" src={intro.image_right} alt="Woman with dog" />
          </div>
          <div className="intro-text">
            <p>{pick(intro, 'paragraph_1')}</p>
            <p>{pick(intro, 'paragraph_2')}</p>
            <p>{pick(intro, 'paragraph_3')}</p>
          </div>
        </section>
      )}

    
      <section className="how-we-work">
        <span>{t('about_how_sub')}</span>
        <h2>
          {t('about_how_title_1')} <br />
          {t('about_how_title_2')}
        </h2>
        <div className="steps-list">
          {steps.map((s) => (
            <div key={s.id} className="step-card">
              <img src={s.icon} alt={pick(s, 'title')} />
              <h4>{pick(s, 'title')}</h4>
              <p>{pick(s, 'description')}</p>
            </div>
          ))}
        </div>
      </section>

      {sections.map((s) => (
        <section
          key={s.id}
          className={`about-section ${s.image_position === 'left' ? 'reverse' : ''}`}
        >
          <div className="text">
            <h3>{pick(s, 'title')}</h3>
            <p>{pick(s, 'description')}</p>
          </div>
          <img src={s.image} alt={pick(s, 'title')} />
        </section>
      ))}

  
      <section className="team">
        <span>{t('team_sub')}</span>
        <h2>{t('team_title')}</h2>
        <div className="team-list">
          {team.map((m) => (
            <div key={m.id} className="team-card">
              <img src={m.image} alt={m.name} />
            </div>
          ))}
        </div>
      </section>

    
      <section className="stores">
        <span>{t('stores_sub')}</span>
        <h2>{t('stores_title')}</h2>
        <div className="store-list">
          {stores.map((st) => (
            <div key={st.id} className="store-card">
              <img src={st.image} alt={st.city} />
              <h4>{st.city}</h4>
              <p>{st.address}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}