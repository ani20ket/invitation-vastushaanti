// ─────────────────────────────────────────────────────────────
//  Music
//  1. If public/music/shehnai.m4a (or .mp3) exists, it is played on loop.
//  2. Otherwise a shehnai is synthesised live with Web Audio:
//     double-reed voice with meend + vibrato over a shruti-box
//     drone and a soft dholak keherwa. Raag Bhoopali phrases.
// ─────────────────────────────────────────────────────────────

const FILES = ['./music/shehnai.m4a', './music/shehnai.mp3']
let fileOk = null // null = unknown, true/false after probe
let audioEl = null

let ctx, master, reverbIn, timer
let playing = false
let voice = null
let drone = null

export async function preloadMusic() {
  let found = null
  for (const f of FILES) {
    try {
      const r = await fetch(f, { method: 'HEAD' })
      // dev servers answer missing files with index.html, so reject HTML
      const type = r.headers.get('content-type') || ''
      if (r.ok && !type.includes('text/html')) { found = f; break }
    } catch {}
  }
  fileOk = !!found
  if (fileOk) {
    audioEl = new Audio(found)
    audioEl.loop = true
    audioEl.preload = 'metadata' // download only when it actually plays
    audioEl.volume = 0.8
  }
}

function ensureCtx() {
  if (ctx) return
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  // generated hall reverb
  const conv = ctx.createConvolver()
  const len = ctx.sampleRate * 2.6
  const buf = ctx.createBuffer(2, len, ctx.sampleRate)
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
  }
  conv.buffer = buf
  const wet = ctx.createGain()
  wet.gain.value = 0.35
  reverbIn = ctx.createGain()
  reverbIn.connect(conv).connect(wet).connect(ctx.destination)
  master.connect(reverbIn)
}

/* ── Temple bell (ghanta): inharmonic partials, long decay ── */
export function ringBell(pitch = 1) {
  ensureCtx()
  ctx.resume()
  const t = ctx.currentTime
  const base = 640 * pitch
  const out = ctx.createGain()
  out.gain.value = 0.22
  out.connect(ctx.destination)
  out.connect(reverbIn)
  ;[[1, 1, 2.8], [2.76, 0.5, 1.8], [5.4, 0.28, 1.1], [8.93, 0.16, 0.7], [0.5, 0.3, 3.2]].forEach(([r, a, dec]) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = base * r
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(a, t + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dec)
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + dec + 0.1)
  })
}

/* ── Shehnai voice ── */
const SA = 293.66 // D4 as Sa — bright shehnai register
const SEMI = { S: 0, r: 1, R: 2, g: 3, G: 4, M: 5, m: 6, P: 7, d: 8, D: 9, n: 10, N: 11 }
const freqOf = (sym) => {
  let oct = 0
  let s = sym
  if (s.endsWith("'")) { oct = 1; s = s.slice(0, -1) }
  if (s.endsWith('.')) { oct = -1; s = s.slice(0, -1) }
  return SA * 2 ** ((SEMI[s] + 12 * oct) / 12)
}

function makeVoice() {
  const out = ctx.createGain()
  out.gain.value = 0
  // reedy formants
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 350
  const f1 = ctx.createBiquadFilter(); f1.type = 'peaking'; f1.frequency.value = 1150; f1.Q.value = 2.2; f1.gain.value = 9
  const f2 = ctx.createBiquadFilter(); f2.type = 'peaking'; f2.frequency.value = 2600; f2.Q.value = 3; f2.gain.value = 6
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200
  const shaper = ctx.createWaveShaper()
  const curve = new Float32Array(1024)
  for (let i = 0; i < 1024; i++) { const x = (i / 512) - 1; curve[i] = Math.tanh(2.2 * x) }
  shaper.curve = curve
  const level = ctx.createGain(); level.gain.value = 0.11
  shaper.connect(hp).connect(f1).connect(f2).connect(lp).connect(out).connect(level).connect(master)

  // vibrato LFO -> detune (cents)
  const lfo = ctx.createOscillator(); lfo.frequency.value = 5.6
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 18
  lfo.connect(lfoGain)

  // two reeds slightly detuned (shehnai is often played in pairs)
  const oscs = [-6, 7].map((det) => {
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.detune.value = det
    o.frequency.value = SA
    lfoGain.connect(o.detune)
    const g = ctx.createGain(); g.gain.value = 0.5
    o.connect(g).connect(shaper)
    o.start()
    return o
  })
  // breath noise
  const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  const nd = nb.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1
  const noise = ctx.createBufferSource(); noise.buffer = nb; noise.loop = true
  const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 2400; nf.Q.value = 1.2
  const ng = ctx.createGain(); ng.gain.value = 0.025
  noise.connect(nf).connect(ng).connect(out)
  noise.start()
  lfo.start()
  return { out, oscs, lfoGain }
}

function makeDrone() {
  const g = ctx.createGain()
  g.gain.value = 0.045
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100
  g.connect(lp).connect(master)
  const breath = ctx.createOscillator(); breath.frequency.value = 0.18
  const bg = ctx.createGain(); bg.gain.value = 0.012
  breath.connect(bg).connect(g.gain); breath.start()
  ;[SA / 2, (SA * 1.5) / 2, SA, SA * 1.002].forEach((f) => {
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f
    const og = ctx.createGain(); og.gain.value = 0.25
    o.connect(og).connect(g); o.start()
  })
  return g
}

// Dholak keherwa: Dha Ge Na Ti | Na Ka Dhi Na
function drum(t, kind) {
  if (kind === '-') return
  const low = kind === 'D' || kind === 'G'
  const high = kind !== 'G'
  if (low) {
    const o = ctx.createOscillator(); const g = ctx.createGain()
    o.frequency.setValueAtTime(kind === 'G' ? 140 : 110, t)
    o.frequency.exponentialRampToValueAtTime(60, t + 0.25)
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.4)
  }
  if (high) {
    const o = ctx.createOscillator(); const g = ctx.createGain()
    o.type = 'triangle'; o.frequency.value = kind === 'T' ? 900 : 620
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.15)
  }
}
const KEHERWA = ['D', 'G', 'N', 'T', 'N', 'K', 'D', 'N']

// Melody: [swar, beats, meend?]   ('-' = breath)
const MELODY = [
  ['P.', 1], ['S', 1], ['R', 1], ['G', 2, 1], ['R', .5], ['G', .5], ['P', 2], ['G', 1], ['R', 1], ['S', 2], ['-', 1],
  ['G', 1], ['P', 1], ['D', 1], ["S'", 3, 1], ['D', .5], ['P', .5], ['G', 1], ['P', 1], ['G', 1], ['R', 1], ['S', 3], ['-', 1],
  ['S', .5], ['R', .5], ['G', 1], ['P', 1], ['D', 1], ['P', 1], ['D', .5], ["S'", .5], ["R'", 2, 1], ["S'", 1], ['D', 1], ['P', 2], ['-', 1],
  ['G', 1], ['R', 1], ['G', 1], ['P', 1], ['G', 1], ['R', 1], ['S', 1], ['D.', 1], ['S', 4, 1], ['-', 2],
]
const BEAT = 0.4

function scheduleCycle(start) {
  let t = start
  let prevRest = true
  for (const [sym, beats, meend] of MELODY) {
    const dur = beats * BEAT
    const g = voice.out.gain
    if (sym === '-') {
      g.setTargetAtTime(0, t, 0.07)
      prevRest = true
    } else {
      const f = freqOf(sym)
      voice.oscs.forEach((o) => o.frequency.setTargetAtTime(f, t, meend ? 0.11 : 0.022))
      if (prevRest) g.setTargetAtTime(1, t, 0.04)
      else if (!meend) {
        g.setTargetAtTime(0.5, t - 0.015, 0.008)
        g.setTargetAtTime(1, t + 0.02, 0.03)
      }
      // deepen vibrato on long notes
      voice.lfoGain.gain.setTargetAtTime(beats >= 2 ? 26 : 12, t + Math.min(dur * 0.4, 0.4), 0.15)
      prevRest = false
    }
    t += dur
  }
  const total = t - start
  for (let b = 0, i = 0; b < total - 0.001; b += BEAT, i++) drum(start + b, KEHERWA[i % 8])
  return total
}

export function toggleMusic() {
  // Real recording, if provided
  if (fileOk && audioEl) {
    if (playing) { audioEl.pause(); playing = false; return false }
    audioEl.play().catch(() => {})
    playing = true
    return true
  }
  ensureCtx()
  if (playing) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.25)
    clearTimeout(timer)
    playing = false
    const v = voice
    setTimeout(() => {
      if (!playing) {
        v.oscs.forEach((o) => o.frequency.cancelScheduledValues(0))
        v.out.gain.cancelScheduledValues(0)
        v.out.gain.value = 0
      }
    }, 1200)
    return false
  }
  ctx.resume()
  if (!voice) voice = makeVoice()
  if (!drone) drone = makeDrone()
  voice.out.gain.cancelScheduledValues(0)
  master.gain.cancelScheduledValues(0)
  master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.6)
  playing = true
  let next = ctx.currentTime + 0.3
  const loop = () => {
    while (next < ctx.currentTime + 2) next += scheduleCycle(next)
    timer = setTimeout(loop, 500)
  }
  loop()
  return true
}
