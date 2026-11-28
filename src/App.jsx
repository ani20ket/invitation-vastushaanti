import React, { useEffect, useState } from 'react'
import { T } from './data.js'
import Akshata, { shower } from './components/Akshata.jsx'
import { toggleMusic, preloadMusic } from './components/music.js'
import {
  Antarpaat, Hero, Countdown, Events, Family, Mandali, Saptapadi, Venue, Footer, PaithaniBorder,
} from './components/Sections.jsx'

export default function App() {
  // ?lang=en / ?lang=mr in the link wins, then the guest's earlier choice, then Marathi
  const urlLang = new URLSearchParams(location.search).get('lang')
  const savedLang = (() => { try { return localStorage.getItem('shubh-vivah-lang') } catch { return null } })()
  const [lang, setLangState] = useState(() => (urlLang === 'en' || urlLang === 'mr' ? urlLang : savedLang || 'mr'))
  const [chosen, setChosen] = useState(!!(urlLang || savedLang))
  const setLang = (l) => { setLangState(l); setChosen(true) }
  // browsers whose languages don't include Marathi/Hindi get a "Read in English" offer on the opening screen
  const readsDevanagari = (navigator.languages || [navigator.language || '']).some((l) => /^(mr|hi)\b/i.test(l))
  const offerEnglish = !chosen && !readsDevanagari && lang === 'mr'
  const [opened, setOpened] = useState(false)
  const [music, setMusic] = useState(false)
  const [hint, setHint] = useState(false)
  const t = T[lang]

  useEffect(() => { preloadMusic() }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    if (chosen) try { localStorage.setItem('shubh-vivah-lang', lang) } catch {}
  }, [lang, chosen])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    if (opened) {
      setHint(true)
      const id = setTimeout(() => setHint(false), 4500)
      return () => clearTimeout(id)
    }
  }, [opened])

  const playMusic = () => setMusic(toggleMusic())

  return (
    <div className={`app lang-${lang}`}>
      <Akshata />
      {!opened && (
        <Antarpaat
          t={t}
          onOpen={{ music: () => !music && playMusic(), done: () => setOpened(true) }}
          onEnglish={offerEnglish ? () => setLang('en') : null}
        />
      )}

      <main aria-hidden={!opened}>
        <Hero t={t} />
        <PaithaniBorder />
        <Countdown t={t} lang={lang} />
        <Events t={t} lang={lang} />
        <Family t={t} lang={lang} />
        <Mandali t={t} lang={lang} />
        <Saptapadi t={t} lang={lang} />
        <Venue t={t} lang={lang} />
        <Footer t={t} />
      </main>

      <nav className={`controls ${opened ? '' : 'intro'}`} aria-label="controls">
        <button className="ctl" onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')} title="Language">
          {t.lang}
        </button>
        <button className={`ctl ${music ? 'on' : ''}`} onClick={playMusic} title={t.music} aria-pressed={music}>
          {music ? <span className="eq"><i /><i /><i /></span> : '♪'}
        </button>
        <button className="ctl" onClick={() => document.getElementById('venue')?.scrollIntoView({ behavior: 'smooth' })} title={t.locate}>
          📍
        </button>
        <button className="ctl akshata-btn" onClick={() => shower(null, null, 160)} title="Akshata">
          🌼
        </button>
      </nav>

      <div className={`toast ${hint ? 'show' : ''}`}>{t.tapHint}</div>
    </div>
  )
}
