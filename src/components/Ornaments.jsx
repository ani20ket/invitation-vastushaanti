import React, { useMemo } from 'react'

/* ── Toran: mango leaves + marigold strings hanging from a gold cord ── */
export function Toran({ count = 17 }) {
  const w = 1200
  const step = w / count
  const items = useMemo(() => Array.from({ length: count }, (_, i) => i), [count])
  return (
    <svg className="toran" viewBox={`0 0 ${w} 190`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <radialGradient id="marigold" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffd54a" />
          <stop offset="55%" stopColor="#f7931e" />
          <stop offset="100%" stopColor="#d35400" />
        </radialGradient>
        <radialGradient id="marigoldY" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fff2a8" />
          <stop offset="60%" stopColor="#ffc928" />
          <stop offset="100%" stopColor="#e09200" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" x2="1">
          <stop offset="0%" stopColor="#2e7d32" />
          <stop offset="50%" stopColor="#4caf50" />
          <stop offset="100%" stopColor="#1b5e20" />
        </linearGradient>
      </defs>
      <path d={`M0 14 Q ${w / 2} 34 ${w} 14`} stroke="#d4a23a" strokeWidth="5" fill="none" />
      {items.map((i) => {
        const x = step * i + step / 2
        const sag = 14 + 20 * Math.sin((Math.PI * x) / w)
        const isLeaf = i % 2 === 1
        const len = isLeaf ? 0 : 4 + (i % 4 === 0 ? 2 : 0)
        return (
          <g key={i} className="toran-strand" style={{ '--d': `${(i % 5) * 0.35}s`, transformOrigin: `${x}px ${sag}px` }}>
            {isLeaf ? (
              <g transform={`translate(${x} ${sag})`}>
                <path d="M0 0 C 16 20 14 62 0 86 C -14 62 -16 20 0 0Z" fill="url(#leaf)" />
                <path d="M0 4 L0 82" stroke="#a5d6a7" strokeWidth="1.2" opacity=".7" />
              </g>
            ) : (
              <g>
                <line x1={x} y1={sag} x2={x} y2={sag + len * 22} stroke="#8d6e00" strokeWidth="1.2" />
                {Array.from({ length: len }, (_, k) => (
                  <g key={k} transform={`translate(${x} ${sag + 14 + k * 22})`}>
                    <circle r="11" fill={k % 2 ? 'url(#marigoldY)' : 'url(#marigold)'} />
                    <circle r="11" fill="none" stroke="#b34700" strokeWidth=".8" strokeDasharray="2 2" opacity=".6" />
                    <circle r="3" fill="#b34700" opacity=".55" />
                  </g>
                ))}
                <path
                  transform={`translate(${x} ${sag + 14 + len * 22 - 6})`}
                  d="M0 0 L-6 14 L0 10 L6 14Z"
                  fill="#d4a23a"
                />
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/* ── Mandala generated from rings of petals ── */
export function Mandala({ className = '', stroke = '#d4a23a' }) {
  const rings = [
    { r: 30, n: 8, len: 22, wd: 10 },
    { r: 58, n: 12, len: 26, wd: 12 },
    { r: 92, n: 16, len: 30, wd: 12 },
    { r: 130, n: 24, len: 30, wd: 10 },
    { r: 168, n: 32, len: 24, wd: 8 },
  ]
  return (
    <svg className={className} viewBox="-200 -200 400 400" aria-hidden="true">
      <g fill="none" stroke={stroke} strokeWidth="1.2">
        {rings.map((ring, ri) => (
          <g key={ri}>
            <circle r={ring.r} opacity=".6" />
            {Array.from({ length: ring.n }, (_, i) => {
              const a = (360 / ring.n) * i + (ri % 2 ? 180 / ring.n : 0)
              const L = ring.len
              const W = ring.wd
              return (
                <path
                  key={i}
                  transform={`rotate(${a}) translate(0 ${-ring.r})`}
                  d={`M0 0 C ${W} ${-L * 0.35} ${W * 0.6} ${-L * 0.8} 0 ${-L} C ${-W * 0.6} ${-L * 0.8} ${-W} ${-L * 0.35} 0 0Z`}
                />
              )
            })}
          </g>
        ))}
        <circle r="196" strokeDasharray="1 6" strokeWidth="2" strokeLinecap="round" />
        <circle r="12" />
        <circle r="5" fill={stroke} />
      </g>
    </svg>
  )
}

/* ── Swastik — hand-drawn kumkum style.
   Shape from "HinduSwastika.svg", Wikimedia Commons, public domain:
   https://commons.wikimedia.org/wiki/File:HinduSwastika.svg ── */
export const SWASTIK_PATH =
  'M 9.8663611,0.356376 C 8.6008307,0.36454106 7.4050757,0.65062968 6.5297462,1.1175136 C 1.3849146,4.4308201 1.006605,9.4780532 2.6444041,12.030103 C 3.5698937,13.174407 4.9474721,14.337354 5.9013651,16.278313 C 6.9150022,18.340842 7.532185,21.96425 7.6714526,24.633126 C 8.1692862,37.450066 6.1871677,52.798232 6.1314765,63.079427 C 6.4526695,71.019872 6.7317967,80.238411 21.867554,82.807052 C 24.645836,83.31213 51.587057,83.063805 64.986886,81.019263 C 66.297558,93.168546 66.755209,105.86739 66.349853,116.74848 C 66.249253,119.31034 63.803737,119.4672 61.207749,119.53637 C 48.871024,118.76261 39.555045,118.0263 26.991958,119.34166 C 13.165232,121.50772 5.8053273,127.76304 2.3965919,131.19239 C -0.12536649,133.57518 -0.50129909,136.47108 0.54685044,138.3701 C 2.9116055,144.04687 7.8505373,145.86856 10.972666,143.99013 C 12.55771,143.40376 14.859781,141.6563 16.097069,139.89237 C 17.512154,137.87497 26.484704,134.2038 30.452479,134.82992 C 43.715473,134.3321 51.186717,135.06837 61.774177,135.4229 C 72.986767,135.30093 80.657926,130.29176 82.085931,118.64247 C 82.775302,115.70654 82.71736,93.489541 80.873421,79.753651 C 92.585705,78.486648 104.94138,77.702827 115.32817,78.089769 C 117.89003,78.190369 117.55127,80.9368 117.62044,83.532788 C 116.84668,95.869513 116.11037,108.27429 117.42573,120.83738 C 118.99411,134.96294 124.25177,141.01976 127.78074,143.83082 C 130.06391,145.55587 133.15678,145.13563 135.0558,144.08748 C 140.20063,140.65887 141.02146,137.10792 139.38366,134.46706 C 138.7973,132.88201 137.19721,131.11512 135.9851,129.3338 C 134.77207,127.55113 133.13247,117.76554 132.91399,114.68633 C 132.41617,101.42333 133.15244,93.553819 133.50697,82.96636 C 133.38502,71.75377 130.46453,63.772845 118.81525,62.34484 C 115.97877,61.678823 93.486654,61.971924 79.404249,63.681256 C 77.934085,50.817223 77.031436,36.39847 77.448302,24.818985 C 77.545518,22.257131 79.727707,22.702091 82.236389,22.632927 C 94.057197,23.093079 105.3767,23.572818 117.8948,23.429467 C 135.10704,22.159926 137.6938,16.29366 140.41031,12.764689 C 142.07735,10.481523 141.76838,7.4948528 140.75548,5.595835 C 137.44217,0.45100063 132.84631,-0.17512039 130.29426,1.4626807 C 128.76254,2.0490385 127.90346,3.0773942 126.49743,4.6665391 C 125.15977,6.1784119 123.01226,7.1208942 120.03661,7.3393712 C 107.21967,7.8372048 91.91905,6.6938047 81.687661,6.3392718 C 72.103592,6.6604619 63.337833,10.187102 61.765327,21.836388 C 61.060747,24.941515 61.455519,51.60344 63.553115,64.999972 L 63.579666,65.017672 L 63.579666,65.336288 C 50.688521,66.80477 36.268375,67.285483 24.655442,66.867414 C 21.827774,66.681586 22.010895,64.954949 22.062264,62.486447 C 22.522416,50.665641 23.601541,40.736207 23.956258,27.022744 C 22.68672,9.8104983 17.678944,4.3385008 14.149973,1.6219886 C 12.919204,0.72335337 11.346387,0.34682886 9.8663611,0.356376 z'
const SWASTIK_DOTS = [[43.08, 42.06], [43.08, 100.24], [99.27, 42.06], [99.27, 100.24]]
const SWASTIK_R = 7.47

export function Swastik({ size = 80, color = '#f3d57a' }) {
  return (
    <svg width={size} height={(size * 145) / 142} viewBox="0 0 142 145" aria-hidden="true" className="swastik">
      <path d={SWASTIK_PATH} fill={color} fillRule="evenodd" />
      <g fill={color} opacity=".92">
        {SWASTIK_DOTS.map(([cx, cy]) => <circle key={cx + '-' + cy} cx={cx} cy={cy} r={SWASTIK_R} />)}
      </g>
    </svg>
  )
}

/* ── Kalash with coconut and mango leaves ── */
export function Kalash({ size = 120 }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 120 144" aria-hidden="true">
      <defs>
        <linearGradient id="kGold" x1="0" x2="1">
          <stop offset="0" stopColor="#9a6b12" />
          <stop offset=".4" stopColor="#f3d57a" />
          <stop offset="1" stopColor="#a8761b" />
        </linearGradient>
      </defs>
      {[-50, -28, -8, 8, 28, 50].map((a, i) => (
        <path key={i} transform={`translate(60 46) rotate(${a})`} d="M0 0 C 7 -10 6 -26 0 -34 C -6 -26 -7 -10 0 0Z" fill={i % 2 ? '#2e7d32' : '#43a047'} />
      ))}
      <ellipse cx="60" cy="34" rx="15" ry="18" fill="#8d5a2b" />
      <path d="M48 26 Q60 14 72 26" stroke="#c49a6c" strokeWidth="3" fill="none" />
      <path d="M38 50 H82 L78 60 H42Z" fill="url(#kGold)" />
      <path d="M42 60 C 8 72 10 128 40 136 H80 C 110 128 112 72 78 60Z" fill="url(#kGold)" />
      <path d="M30 92 H90" stroke="#b3122e" strokeWidth="4" />
      <path d="M33 100 H87" stroke="#0f6b5c" strokeWidth="2" />
      <g transform="translate(51.5 107.3) scale(.12)" fill="#b3122e">
        <path d={SWASTIK_PATH} fillRule="evenodd" />
        {SWASTIK_DOTS.map(([cx, cy]) => <circle key={cx + '-' + cy} cx={cx} cy={cy} r={SWASTIK_R} />)}
      </g>
      <ellipse cx="60" cy="138" rx="28" ry="5" fill="#000" opacity=".15" />
    </svg>
  )
}

/* ── Diya with flickering flame ── */
export function Diya({ size = 54 }) {
  return (
    <svg className="diya" width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffe08a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffb300" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="clay" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e07a2e" />
          <stop offset="1" stopColor="#8a3b12" />
        </linearGradient>
      </defs>
      <circle className="diya-glow" cx="30" cy="22" r="20" fill="url(#glow)" />
      <path className="diya-flame" d="M30 8 C 36 18 36 26 30 30 C 24 26 24 18 30 8Z" fill="#ffb300" />
      <path className="diya-flame" d="M30 15 C 33 21 33 26 30 28 C 27 26 27 21 30 15Z" fill="#fff3c4" />
      <path d="M6 34 Q30 30 54 34 Q50 52 30 52 Q10 52 6 34Z" fill="url(#clay)" />
      <path d="M10 37 Q30 41 50 37" stroke="#f3d57a" strokeWidth="1.5" fill="none" />
    </svg>
  )
}

/* ── Kumkum footprint (paavlan) ── */
export function Footprint({ flip = false, filled = false }) {
  const fill = filled ? '#c4122f' : 'transparent'
  return (
    <svg viewBox="0 0 60 110" className="footprint" style={{ transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <g fill={fill} stroke={filled ? '#8a0b20' : '#b98a2e'} strokeWidth="2" strokeDasharray={filled ? '0' : '4 3'}>
        <path d="M30 34 C 48 34 52 54 48 70 C 44 84 46 96 34 104 C 22 108 14 98 16 86 C 18 74 10 62 12 50 C 14 40 20 34 30 34Z" />
        <ellipse cx="17" cy="22" rx="7" ry="9" />
        <ellipse cx="29" cy="15" rx="5" ry="6.5" />
        <ellipse cx="38.5" cy="16.5" rx="4.2" ry="5.5" />
        <ellipse cx="46" cy="21" rx="3.6" ry="4.6" />
        <ellipse cx="51" cy="28" rx="3" ry="3.8" />
      </g>
    </svg>
  )
}

/* ── Paithani-style border strip (peacock + lotus motifs) ── */
export function PaithaniBorder({ flip = false }) {
  return (
    <div className={`paithani ${flip ? 'flip' : ''}`} aria-hidden="true">
      <svg width="100%" height="56" preserveAspectRatio="none">
        <defs>
          <pattern id={`pb${flip ? 'f' : ''}`} width="64" height="56" patternUnits="userSpaceOnUse">
            <rect width="64" height="56" fill="#0f6b5c" />
            <rect y="0" width="64" height="6" fill="#d4a23a" />
            <rect y="50" width="64" height="6" fill="#d4a23a" />
            <path d="M0 10 L8 16 L0 22 M64 10 L56 16 L64 22" fill="#d4a23a" />
            <g transform="translate(32 30)" fill="#f3d57a">
              <path d="M0 -14 C 6 -6 6 6 0 14 C -6 6 -6 -6 0 -14Z" />
              <path d="M0 0 C 10 -10 18 -6 18 0 C 18 6 10 10 0 0Z" opacity=".85" />
              <path d="M0 0 C -10 -10 -18 -6 -18 0 C -18 6 -10 10 0 0Z" opacity=".85" />
              <circle r="3" fill="#b3122e" />
            </g>
            <circle cx="0" cy="44" r="2" fill="#f3d57a" />
            <circle cx="64" cy="44" r="2" fill="#f3d57a" />
          </pattern>
        </defs>
        <rect width="100%" height="56" fill={`url(#pb${flip ? 'f' : ''})`} />
      </svg>
    </div>
  )
}

/* ── Event icons ── */
export function EventIcon({ type, color }) {
  const c = color
  const common = { width: 46, height: 46, viewBox: '0 0 48 48', 'aria-hidden': true }
  switch (type) {
    case 'sugar':
      return (
        <svg {...common}>
          <path d="M10 18 L24 10 L38 18 L38 36 L24 42 L10 36Z" fill={c} opacity=".18" stroke={c} strokeWidth="2" />
          <path d="M10 18 L24 26 L38 18 M24 26 V42" stroke={c} strokeWidth="2" fill="none" />
          <circle cx="24" cy="8" r="5" fill="none" stroke="#d4a23a" strokeWidth="2.5" />
          <path d="M22 4 L24 1 L26 4" fill="#d4a23a" />
        </svg>
      )
    case 'haldi':
      return (
        <svg {...common}>
          <ellipse cx="24" cy="34" rx="16" ry="6" fill={c} opacity=".25" />
          <path d="M8 30 Q24 46 40 30Z" fill={c} />
          <ellipse cx="24" cy="30" rx="16" ry="4" fill="#ffd54a" />
          <path d="M30 22 C 36 14 40 18 38 10" stroke="#8d6e00" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      )
    case 'kalash':
      return (
        <svg {...common}>
          <path d="M16 18 H32 L30 22 H18Z M18 22 C 4 28 6 44 16 44 H32 C 42 44 44 28 30 22Z" fill={c} />
          <circle cx="24" cy="13" r="6" fill="#8d5a2b" />
          <path d="M14 14 L18 18 M34 14 L30 18 M24 4 V8" stroke="#43a047" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'music':
      return (
        <svg {...common}>
          <path d="M18 34 V10 L38 6 V30" stroke={c} strokeWidth="3" fill="none" />
          <ellipse cx="14" cy="35" rx="5" ry="4" fill={c} />
          <ellipse cx="34" cy="31" rx="5" ry="4" fill={c} />
          <path d="M6 42 C 12 38 16 46 22 42" stroke="#d4a23a" strokeWidth="2" fill="none" />
        </svg>
      )
    case 'havan':
      return (
        <svg {...common}>
          <path d="M24 8 C 30 16 31 22 27 27 C 29 21 26 18 24 16 C 22 20 18 22 21 27 C 16 23 17 15 24 8Z" fill="#f7931e" />
          <path d="M24 16 C 27 21 27 25 24 28 C 21 25 21 21 24 16Z" fill="#ffd54a" />
          <path d="M8 28 H40 L36 40 H12Z" fill={c} />
          <path d="M6 28 H42" stroke="#d4a23a" strokeWidth="3" strokeLinecap="round" />
          <path d="M14 34 H34" stroke="#d4a23a" strokeWidth="1.5" strokeDasharray="2 3" />
        </svg>
      )
    case 'mandap':
      return (
        <svg {...common}>
          <path d="M6 16 Q24 2 42 16Z" fill={c} />
          <path d="M10 16 V42 M38 16 V42" stroke="#d4a23a" strokeWidth="3" />
          <path d="M6 42 H42" stroke={c} strokeWidth="3" />
          <path d="M18 32 C 18 26 24 26 24 30 C 24 26 30 26 30 32 C 30 36 24 40 24 40 C 24 40 18 36 18 32Z" fill={c} />
          {[12, 18, 24, 30, 36].map((x) => <circle key={x} cx={x} cy="20" r="1.8" fill="#f7931e" />)}
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M24 6 C 30 16 30 22 24 26 C 18 22 18 16 24 6Z" fill="#ffb300" />
          <path d="M6 28 Q24 24 42 28 Q38 42 24 42 Q10 42 6 28Z" fill={c} />
        </svg>
      )
  }
}

/* ── Lotus used in headings, as on the printed card ── */
export function Lotus({ size = 22 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 40 28" aria-hidden="true" className="lotus">
      <path d="M20 2 C 25 9 25 17 20 24 C 15 17 15 9 20 2Z" fill="#a3245a" />
      <path d="M20 24 C 15 16 8 13 3 14 C 6 21 13 25 20 24Z" fill="#c2185b" opacity=".85" />
      <path d="M20 24 C 25 16 32 13 37 14 C 34 21 27 25 20 24Z" fill="#c2185b" opacity=".85" />
      <circle cx="2" cy="25" r="1.6" fill="#d4a23a" />
      <circle cx="38" cy="25" r="1.6" fill="#d4a23a" />
    </svg>
  )
}

export function LotusTitle({ children, as: Tag = 'h3', className = '' }) {
  return (
    <Tag className={`lotus-title ${className}`}>
      <Lotus />
      <span>{children}</span>
      <Lotus />
    </Tag>
  )
}

/* ── Brass temple bell (ghanta) — tap to ring ── */
export function BellSvg() {
  return (
    <svg viewBox="0 0 60 78" className="bell-svg" aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" x2="1">
          <stop offset="0" stopColor="#7a5a1c" />
          <stop offset=".35" stopColor="#e8c873" />
          <stop offset=".55" stopColor="#c9a24e" />
          <stop offset="1" stopColor="#6e4f15" />
        </linearGradient>
      </defs>
      <circle cx="30" cy="5" r="4" fill="none" stroke="url(#brass)" strokeWidth="2.5" />
      <path d="M24 16 Q30 6 36 16Z" fill="url(#brass)" />
      <path d="M20 18 Q30 12 40 18 L44 48 Q46 56 54 59 L6 59 Q14 56 16 48Z" fill="url(#brass)" />
      {[24, 30, 36, 42, 48, 54].map((y, i) => (
        <path key={y} d={`M${18.5 - i * 0.6} ${y} Q30 ${y + 2} ${41.5 + i * 0.6} ${y}`} stroke="#6e4f15" strokeWidth=".9" fill="none" opacity=".55" />
      ))}
      <rect x="4" y="59" width="52" height="5" rx="2.5" fill="url(#brass)" />
      <g className="clapper">
        <line x1="30" y1="50" x2="30" y2="68" stroke="#6e4f15" strokeWidth="2" />
        <circle cx="30" cy="71" r="4.5" fill="url(#brass)" />
      </g>
    </svg>
  )
}
