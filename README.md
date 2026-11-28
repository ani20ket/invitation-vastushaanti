# ॥ शुभ विवाह ॥ — Marathi Wedding Invite

An interactive, static wedding invitation built with React + Vite.

```bash
npm install
npm run dev      # local dev
npm run build    # static site in dist/ (relative paths — host anywhere, e.g. GitHub Pages / Netlify)
```

**Personalise it:** edit everything in `src/data.js`: names, family lists, roles, date and muhurta, events, locations, and the RSVP WhatsApp number. Every string has Marathi and English versions.

## What's inside
- **Antarpaat reveal**: tap the silk cloth. The mangalashtak lines appear, then on "शुभमंगल सावधान!" the cloth drops and akshata showers down.
- **Akshata everywhere**: tap anywhere to throw turmeric rice and marigold petals (canvas particles).
- **Shehnai**: a shehnai synthesized live (double-reed voice with meend and vibrato, shruti drone, soft dholak) playing Raag Bhoopali. The real track lives at `public/music/shehnai.m4a` (128 kbps AAC, ~2.9 MB); it is detected and looped automatically, and only downloads once it starts playing. `.mp3` also works. The original 320 kbps file is kept in `.original-audio/` (git-ignored).
- **Temple bells**: tap the brass bells in the header to ring them.
- **Exact map pins**: the निवास (Nashik) and विवाहस्थळ (Dhule) buttons open the same Google Maps links as the QR codes on the printed card.
- **Marathi ⇄ English** toggle, with Devanagari numerals in Marathi mode.
- **Language links**: `?lang=en` opens the invite in English, `?lang=mr` in Marathi. Browser auto-translation is switched off (it garbles names), and phones not set to Marathi/Hindi see a "Read in English" button on the opening screen instead.
- Swaying **toran** (mango leaves and marigolds), a rotating mandala, a Paithani border, a kalash, and diyas. All are hand-built SVGs.
- **Countdown** with flickering diyas, plus an **.ics** download to add the date to a calendar.
- **Event flip cards**: Sakharpuda, Haldi, Seemant Poojan, Sangeet, Lagna, and Reception, each with its dress code.
- **Interactive Saptapadi**: tap seven kumkum footprints to reveal the seven vows.
- Venue map, a **WhatsApp RSVP** (remembered locally), and the classic little-cousin note and "no aaher" request.

## Deploying (Vercel)
No configuration needed: Vercel detects Vite (`npm run build` → `dist`).

```bash
npx vercel          # preview deployment
npx vercel --prod   # live
```

The site asks search engines not to index it (meta tag, `public/robots.txt`, and an `X-Robots-Tag` header in `vercel.json`), so only people with the link will find it.

To re-encode a new track on macOS: `afconvert -f m4af -d aac -b 128000 input.mp3 public/music/shehnai.m4a`

## Credits
- Swastik shape: [HinduSwastika.svg](https://commons.wikimedia.org/wiki/File:HinduSwastika.svg), Wikimedia Commons, public domain.
- Ganesh image: cropped from the family's printed invitation card.
- Fonts: Amita (patched for Marathi shaping), Rozha One, Laila, Tillana, Mukta, Cormorant Garamond, all SIL Open Font License.
