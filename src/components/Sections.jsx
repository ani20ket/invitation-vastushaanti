import React, { useEffect, useState } from 'react'
import { WEDDING, EVENTS, LOCATIONS, FAMILY, ROLES, SAPTAPADI, toMarathiDigits } from '../data.js'
import { Toran, Mandala, Swastik, Kalash, Diya, Footprint, PaithaniBorder, EventIcon, LotusTitle, BellSvg } from './Ornaments.jsx'
import { shower } from './Akshata.jsx'
import { ringBell } from './music.js'
import useReveal from '../hooks/useReveal.js'
import ganesh from '../assets/ganesh.webp'

/* ───────────── Antarpaat: the cloth held between bride & groom ───────────── */
export function Antarpaat({ t, onOpen, onEnglish }) {
  const [stage, setStage] = useState(-1) // -1 idle, 0..2 mangalashtak lines, 3 dropping
  const start = () => {
    if (stage !== -1) return
    onOpen.music?.()
    setStage(0)
  }
  useEffect(() => {
    if (stage < 0 || stage > 3) return
    const id = setTimeout(() => {
      if (stage === 2) {
        shower(innerWidth / 2, innerHeight * 0.45, 140)
        setTimeout(() => shower(null, null, 120), 250)
      }
      if (stage === 3) onOpen.done()
      setStage(stage + 1)
    }, stage === 3 ? 1300 : 1500)
    return () => clearTimeout(id)
  }, [stage])

  return (
    <div className={`antarpaat-wrap ${stage >= 3 ? 'drop' : ''}`} onClick={start} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && start()} aria-label={t.antarpaatHint}>
      <div className="antarpaat-stage">
        <div className="antarpaat-names">
          <span>{t.groom}</span>
          <span className="amp">❦</span>
          <span>{t.bride}</span>
        </div>
        <div className="antarpaat-cloth">
          <div className="cloth-border" />
          <div className="cloth-inner">
            <Swastik size={100} color="#b3122e" />
            <p className="cloth-title">{t.shubhVivah}</p>
            <div className="mangalashtak">
              {t.mangalashtak.map((line, i) => (
                <p key={i} className={stage >= i ? 'on' : ''}>{line}</p>
              ))}
            </div>
          </div>
          <div className="cloth-fringe" />
          <div className="hand left" />
          <div className="hand right" />
        </div>
        {stage === -1 && <p className="antarpaat-hint">{t.antarpaatHint}</p>}
        {stage === -1 && onEnglish && (
          <button
            className="lang-offer"
            onClick={(e) => { e.stopPropagation(); onEnglish() }}
            onKeyDown={(e) => e.stopPropagation()}
            lang="en"
          >
            Read in English →
          </button>
        )}
      </div>
    </div>
  )
}

/* ───────────── Temple bells ───────────── */
const BELLS = [
  { side: 'l', x: 2, len: 150, size: 64, pitch: 1.0 },
  { side: 'l', x: 9, len: 70, size: 56, pitch: 1.19 },
  { side: 'l', x: 17, len: 20, size: 50, pitch: 1.33 },
  { side: 'r', x: 17, len: 20, size: 50, pitch: 1.5 },
  { side: 'r', x: 9, len: 70, size: 56, pitch: 1.12 },
  { side: 'r', x: 2, len: 150, size: 64, pitch: 0.89 },
]
function Bell({ b, i }) {
  const [n, setN] = useState(0)
  const ring = (e) => {
    e.stopPropagation()
    ringBell(b.pitch)
    setN((v) => v + 1)
    const r = e.currentTarget.getBoundingClientRect()
    shower(r.left + r.width / 2, r.bottom, 10)
  }
  return (
    <button
      className={`bell bell-${b.side} ${b.x === 17 ? 'bell-inner' : ''}`}
      style={{ [b.side === 'l' ? 'left' : 'right']: `${b.x}%`, '--len': `${b.len}px`, '--size': `${b.size}px`, '--d': `${i * 0.4}s` }}
      onClick={ring}
      aria-label="Ring bell"
    >
      <span key={n} className={`bell-swing ${n ? 'ringing' : ''}`}>
        <span className="bell-chain" />
        <BellSvg />
      </span>
    </button>
  )
}

/* ───────────── Hero / main invitation ───────────── */
export function Hero({ t }) {
  const ref = useReveal()
  return (
    <header className="hero" ref={ref}>
      <Toran />
      <div className="bells">
        {BELLS.map((b, i) => <Bell key={i} b={b} i={i} />)}
      </div>
      <Mandala className="hero-mandala" />
      <div className="hero-content">
        <div className="ganesh-frame" data-reveal>
          <img src={ganesh} alt="श्री गणेश" width="124" height="173" />
        </div>
        <p className="ganesh" data-reveal>{t.ganesh}</p>
        <p className="kuldevata" data-reveal>{t.kuldevata}</p>

        <div className="couple" data-reveal>
          <div className="person">
            <LotusTitle as="p" className="role-label">{t.var}</LotusTitle>
            <span className="title">{t.groomTitle}</span>
            <h1 className="name">{t.groom}</h1>
            <div className="parents">{t.groomLines.map((l) => <p key={l}>{l}</p>)}</div>
          </div>
          <div className="weds"><span className="line" /><span className="heart">❦</span><span className="line" /></div>
          <div className="person">
            <LotusTitle as="p" className="role-label">{t.vadhu}</LotusTitle>
            <span className="title">{t.brideTitle}</span>
            <h1 className="name">{t.bride}</h1>
            <div className="parents">{t.brideLines.map((l) => <p key={l}>{l}</p>)}</div>
          </div>
        </div>

        <p className="yancha" data-reveal>{t.yancha}</p>
        <h2 className="vivah-word" data-reveal>{t.vivah}</h2>
        <p className="tithi" data-reveal>{t.tithi}</p>

        <div className="date-plaque" data-reveal>
          <p className="date">{t.dateLine}</p>
          <p className="muhurta">{t.muhurtaLine}</p>
        </div>
        <p className="scroll-cue" aria-hidden="true">⌄</p>
      </div>
    </header>
  )
}

/* ───────────── Countdown with diyas ───────────── */
function useCountdown(target) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    done: diff === 0,
    parts: [86400000, 3600000, 60000, 1000].map((ms, i, arr) =>
      Math.floor((i === 0 ? diff : diff % arr[i - 1]) / ms)
    ),
  }
}

function downloadIcs(t, lang) {
  const start = new Date(WEDDING.muhurta)
  const end = new Date(start.getTime() + 3 * 3600000)
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const esc = (s) => s.replace(/,/g, '\\,').replace(/;/g, '\\;')
  const v = LOCATIONS.venue
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//shubh-vivah//EN', 'BEGIN:VEVENT',
    `UID:${fmt(start)}-aniket-meetali@shubh-vivah`, `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(`${t.vivah} — ${t.groom} & ${t.bride}`)}`,
    `LOCATION:${esc(`${v[lang].name}, ${v[lang].addr}`)}`,
    `URL:${v.map}`,
    `DESCRIPTION:${esc(t.muhurtaLine)}\\n${v.map}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  a.download = 'aniket-meetali-shubhvivah.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export function Countdown({ t, lang }) {
  const ref = useReveal()
  const { done, parts } = useCountdown(WEDDING.muhurta)
  const num = (n) => {
    const s = String(n).padStart(2, '0')
    return lang === 'mr' ? toMarathiDigits(s) : s
  }
  return (
    <section className="section countdown" ref={ref}>
      <h2 className="section-title" data-reveal>{t.countdownTitle}</h2>
      {done ? (
        <p className="married">{t.married}</p>
      ) : (
        <div className="cd-grid" data-reveal>
          {parts.map((v, i) => (
            <div className="cd-cell" key={i}>
              <Diya />
              <span className="cd-num" key={v}>{num(v)}</span>
              <span className="cd-unit">{t.units[i]}</span>
            </div>
          ))}
        </div>
      )}
      <button className="btn ghost" onClick={() => downloadIcs(t, lang)} data-reveal>📅 {t.addCal}</button>
    </section>
  )
}

/* ───────────── Events: flip cards with map redirect ───────────── */
export function Events({ t, lang }) {
  const ref = useReveal()
  const [flipped, setFlipped] = useState({})
  const flip = (id, el) => {
    setFlipped((f) => ({ ...f, [id]: !f[id] }))
    const r = el.getBoundingClientRect()
    shower(r.left + r.width / 2, r.top + 20, 18)
  }
  return (
    <section className="section events" ref={ref}>
      <h2 className="section-title" data-reveal>{t.eventsTitle}</h2>
      <p className="section-sub" data-reveal>{t.eventsSub}</p>
      <div className="event-grid">
        {EVENTS.map((ev, i) => {
          const d = ev[lang]
          const loc = LOCATIONS[ev.loc]
          const isF = !!flipped[ev.id]
          return (
            <div key={ev.id} className="event-wrap" style={{ '--i': i }} data-reveal>
              <div
                className={`event-card ${isF ? 'flipped' : ''}`}
                style={{ '--c': ev.color }}
                role="button"
                tabIndex={0}
                aria-pressed={isF}
                onClick={(e) => flip(ev.id, e.currentTarget)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), flip(ev.id, e.currentTarget))}
              >
                <div className="event-inner">
                  <div className="event-face front">
                    <EventIcon type={ev.icon} color={ev.color} />
                    <h3>{d.name}</h3>
                    <p className="ev-date">{d.date}</p>
                    <p className="ev-time">{d.time}</p>
                    <p className="ev-place">📍 {d.place}</p>
                    <span className="flip-hint">↻ {t.flip}</span>
                  </div>
                  <div className="event-face back">
                    <p className="ev-dress-label">{loc[lang].label}</p>
                    <p className="ev-dress">{loc[lang].name}</p>
                    <p className="ev-note">{loc[lang].addr}</p>
                    <a className="btn light" href={loc.map} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                      🧭 {t.goMap}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ───────────── Family: snehankit + relatives ───────────── */
export function Family({ t, lang }) {
  const ref = useReveal()
  const { snehankit, left, right, young } = FAMILY
  const L = (pair) => pair[lang === 'mr' ? 0 : 1]
  return (
    <section className="section family" ref={ref}>
      <h2 className="section-title" data-reveal>{t.familyTitle}</h2>
      <p className="section-sub" data-reveal>{t.familySub}</p>

      <div className="sneh-card" data-reveal>
        <LotusTitle>{t.snehankit}</LotusTitle>
        <p className="sneh-top">{L(snehankit.top)}</p>
        <div className="sneh-pair">
          {snehankit.pair.map((n) => <p key={n[0]}>{L(n)}</p>)}
        </div>
        <p className="sneh-note">{t.snehNote}</p>
      </div>

      {/* One list in reading order (left 1, right 1, left 2, right 2 …).
          Desktop pins each name to its column; phones show them in this order. */}
      <ul className="relatives" data-reveal>
        {Array.from({ length: Math.max(left.length, right.length) }, (_, i) => [
          left[i] && <li key={left[i][0]} className="rel-l">{L(left[i])}</li>,
          right[i] && <li key={right[i][0]} className="rel-r">{L(right[i])}</li>,
        ])}
      </ul>
      <p className="young" data-reveal>{young.map(L).join(', ')}</p>

      <div className="ribbon" data-reveal>
        <p>{t.kidsNote}</p>
        <p className="ribbon-sign">{t.kidsSign}</p>
      </div>
    </section>
  )
}

/* ───────────── Mandali: roles from page 2 ───────────── */
export function Mandali({ t, lang }) {
  const ref = useReveal()
  return (
    <section className="section mandali" ref={ref}>
      <h2 className="section-title" data-reveal>{t.mandaliTitle}</h2>
      <div className="role-grid">
        {ROLES.map((r, i) => (
          <div key={r.id} className={`role-card ${r.id === 'punya' ? 'punya' : ''}`} style={{ '--i': i }} data-reveal>
            {r.id === 'punya' && <Diya size={40} />}
            <LotusTitle>{r[lang]}</LotusTitle>
            {r.names.map((n) => <p key={n[0]}>{n[lang === 'mr' ? 0 : 1]}</p>)}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ───────────── Saptapadi: seven kumkum footsteps ───────────── */
export function Saptapadi({ t, lang }) {
  const ref = useReveal()
  const [steps, setSteps] = useState(0)
  const [active, setActive] = useState(null)
  const take = (i, e) => {
    if (i > steps) return
    if (i === steps) {
      setSteps(steps + 1)
      const r = e.currentTarget.getBoundingClientRect()
      shower(r.left + r.width / 2, r.top + r.height / 2, steps === 6 ? 120 : 16)
    }
    setActive(i)
  }
  const num = (n) => (lang === 'mr' ? toMarathiDigits(n) : n)
  return (
    <section className="section saptapadi" ref={ref}>
      <h2 className="section-title light" data-reveal>{t.saptaTitle}</h2>
      <p className="section-sub light" data-reveal>{t.saptaSub}</p>
      <div className="steps" data-reveal>
        {SAPTAPADI.map((s, i) => (
          <button
            key={i}
            className={`step ${i < steps ? 'taken' : ''} ${i === steps ? 'next' : ''} ${active === i ? 'active' : ''}`}
            style={{ '--y': `${i % 2 ? 18 : -18}px` }}
            onClick={(e) => take(i, e)}
            disabled={i > steps}
            aria-label={`${num(i + 1)} — ${s[lang][0]}`}
          >
            <Footprint flip={i % 2 === 1} filled={i < steps} />
            <span className="step-num">{num(i + 1)}</span>
          </button>
        ))}
      </div>
      <div className="vow" aria-live="polite">
        {active !== null ? (
          <div key={`${active}-${lang}`} className="vow-card">
            <p className="vow-title">{num(active + 1)}. {SAPTAPADI[active][lang][0]}</p>
            <p className="vow-text">{SAPTAPADI[active][lang][1]}</p>
          </div>
        ) : (
          <p className="vow-placeholder">♡</p>
        )}
        {steps === 7 && <p className="vow-done">{t.saptaDone}</p>}
      </div>
    </section>
  )
}

/* ───────────── Venue: both locations, redirect to Google Maps ───────────── */
export function Venue({ t, lang }) {
  const ref = useReveal()
  return (
    <section className="section venue" id="venue" ref={ref}>
      <h2 className="section-title" data-reveal>{t.venueTitle}</h2>
      <p className="section-sub" data-reveal>{t.venueSub}</p>
      <div className="venue-grid">
        {['venue', 'nivas'].map((key) => {
          const L = LOCATIONS[key]
          const d = L[lang]
          return (
            <div className="venue-card" key={key} data-reveal>
              <div className="venue-arch">
                <LotusTitle>{d.label}</LotusTitle>
                <h3>{d.name}</h3>
                <p>{d.addr}</p>
                <a className="btn" href={L.map} target="_blank" rel="noreferrer">🧭 {t.directions}</a>
              </div>
              <a className="map-frame" href={L.map} target="_blank" rel="noreferrer" aria-label={t.directions}>
                <iframe
                  title={d.name}
                  loading="lazy"
                  tabIndex={-1}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(L.embed)}&z=14&output=embed`}
                />
                <span className="map-overlay">🧭 {t.directions}</span>
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ───────────── Footer ───────────── */
export function Footer({ t }) {
  const ref = useReveal()
  return (
    <footer className="footer" ref={ref}>
      <PaithaniBorder />
      <div className="footer-body">
        <Kalash size={64} />
        <p className="aaher" data-reveal>{t.aaher}</p>
        <div className="humble-names" data-reveal>{t.humbleNames.map((l) => <p key={l}>{l}</p>)}</div>
        <p className="hashtag" data-reveal>{WEDDING.hashtag}</p>
        <Swastik size={56} color="#d4a23a" />
      </div>
    </footer>
  )
}

export { PaithaniBorder }
