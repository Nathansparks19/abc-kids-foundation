# ABC Kids Foundation — Website

A React + Vite site for ABC Kids Foundation (Advocates for Better Care).

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

This outputs a `dist/` folder — deploy that to Vercel, Netlify, or any static host.
(Given your stack, Vercel is the fastest: `npm i -g vercel` then `vercel`.)

## Pages included

- **Home** — hero, impact stats, intro, programs preview, CTA
- **About** — mission, vision, story, values
- **Programs** — Child Education & Care, Widow Support, Health & Welfare, Community & Emergency Support
- **Get Involved** — volunteer / donate / partner, bank transfer details
- **Contact** — contact form (opens email client — see note below) + direct info

## ⚠️ Before you deploy

**Note on current status:** placeholder contact info (email, phone, bank
details) is still in the code as of this version. That's a deliberate choice
to get a real link to share with your sister — but it means anyone who
visits before these are fixed will see fake info. Fix these fast once you
have a live URL.

This was built with draft copy and styled photo placeholders since real
content wasn't ready yet. Search the codebase for these before going live:

1. **Photos** — every page has illustrated placeholder panels (simple line-art "people" scenes in the brand colors) marking exactly where a real photo goes. Each one has a small corner tag describing what kind of photo belongs there. To replace one:
   - Drop your image file in `public/` (e.g. `public/photos/classroom.jpg`)
   - Find the `<PhotoSlot ... />` in the relevant page file (e.g. `src/pages/Home.jsx`)
   - Replace it with `<img src="/photos/classroom.jpg" alt="Children in a classroom" />` — keep the same wrapping `<div className="...">` around it so sizing stays correct
2. **Bank details** — `src/pages/GetInvolved.jsx`: account name, bank, account number are placeholders (`[Bank name]`, `[0000000000]`).
3. **Email** — `hello@abckidsfoundation.org` appears in Footer and Contact. Replace with the real inbox.
4. **Phone number** — `+234 000 000 0000` in Footer and Contact.
5. **Social links** — Footer "Follow along" links currently go nowhere (`href="#"`). Link real accounts or remove the section.
6. **Logo** — currently a simple SVG mark (circle + smile) in `Header.jsx`. Swap for the real logo once your sister has one.
7. **All program/about copy** — written to sound right, but your sister should read through and confirm it's accurate to what the foundation actually does. There are no fabricated statistics anymore (the old "500+ lives reached" stats bar was removed since those numbers weren't real) — but the descriptive copy is still a draft.
8. **Contact form** — currently just opens the user's email app with a pre-filled message (no backend). Fine for launch, but if you want it to actually land in an inbox or a spreadsheet, that needs a small backend or a service like Formspree.

## Stack

- React 19 + Vite
- React Router for pages
- Plain CSS with design tokens (see `src/index.css` `:root` block for the full color/type system)
- Fonts: Fraunces (display) + Inter (body), loaded via Google Fonts in `index.html`

## Design notes

Palette and "case file" motif (File No. 01/02/03) were chosen deliberately to
fit an advocacy organization — the idea that every child is a name and a
record someone is tracking, not a statistic. Swap colors in `:root` in
`src/index.css` if you want to adjust the palette later — everything derives
from those variables.
