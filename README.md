# REST Solutions website (React + Vite + three.js)

Scroll-driven site for REST, built on the Optikka-style layout and motion, using the
REST Solutions 2026 brand guidelines and copy from rest-automation.com.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Pages and navigation

The site uses hash routes (`/#/business`, etc.), so it works on any static host with no server setup.

| Tab | Route | Content source | File |
|---|---|---|---|
| Home (logo) | `/#/` | Scroll story with the 3D slab | `src/pages/Home.jsx` |
| Business | `/#/business` | rest-automation.com home page | `src/pages/Business.jsx` |
| Company | `/#/company` | rest-automation.com/about | `src/pages/Company.jsx` |
| Case Studies | `/#/case-studies` | rest-automation.com/case-studies (cards link to the full articles there) | `src/pages/CaseStudies.jsx` |
| Products → HAS | `/#/products/has` | HAS_Proposal.pdf | `src/pages/Product.jsx` |
| Products → GSOMI | `/#/products/gsomi` | GSOMI_-_Redone.pdf | `src/pages/Product.jsx` |
| Get in Touch | `/#/contact` | rest-automation.com/contact | `src/pages/Contact.jsx` |

- Navbar: `src/components/Header.jsx` (cell layout, Products dropdown opens on hover or click, Escape closes it; collapses to a Menu button below 960px).
- Page copy: `src/content/site.js` and `src/content/products.js`. Nav labels: `src/content.js`.
- Tab-page styling: `src/pages.css` — a hairline "spec sheet" grid that continues the navbar, separate from the home page's cinematic style in `src/styles.css`.
- The contact form has no backend: it opens the visitor's email app with the message filled in, addressed to info@rest-automation.com.

## Brand system (from the guidelines PDF)

| Token | Hex | Used for |
|---|---|---|
| Page background | `#101013` | Site background everywhere (`--surface` in `styles.css`) |
| Midnight Navy | `#040720` | Text and chips inside the ivory sample screens |
| Warm Ivory | `#F5EFE6` | Text on navy, sample screens |
| Char Black | `#1D1E1B` | Window title bars in the illustrations |
| Deep Azure | `#0052BF` | The slab, buttons, marker cells, data highlights |
| Jade Forest | `#1B6E58` | "Online" status, live badges |
| Azure tint | `#6FA6F2` | Accent **text** on navy only (pure Deep Azure is too dark to read there) |

Typography: **Switzer** (primary: headlines, body) and **Space Mono** (little headings:
nav, labels, eyebrows, checklists, footer bar). Both are bundled, so no external font requests.

Logo: `src/assets/rest-logo.svg` (original) and `src/assets/logo.js` (paths split into
the R mark and the wordmark, used as inline SVG so colour follows the theme).

## Where things live

| Piece | File |
|---|---|
| All copy, contact details, links | `src/content.js` |
| Colours, type, spacing | `src/styles.css` (`:root`) |
| The 3D slab and its scroll moves | `src/scene/Scene.js` |
| Pinned scroll story (hero, statements, hand-off) | `src/components/Experience.jsx` |
| "How we deploy" illustrations | `src/components/Collage.jsx` |
| Header, mobile menu | `src/components/Header.jsx` |
| Footer | `src/components/Footer.jsx` |

## The slab (scroll timeline, fraction of the pinned section)

- `0.00–0.11` sits small on the left, floating, then glides to centre
- `0.10–0.32` one full turn, swells, settles on the left
- `0.30–0.74` turns slowly while the four statements pass
- `0.74–0.83` returns to centre and turns to its back face ("REST operations · live")
- `0.82–0.97` grows until its navy face fills the screen; the live dashboard appears on it
- `0.955–1.00` hands off to the navy "How we deploy" section

Slab size is set by `W`, `H`, `D` at the top of `Scene.js` (currently 1 × 1.62 × 0.2).
The face artwork is drawn in `makeFace()`.

Note: dashboard numbers in the illustrations are the sample figures from REST's own
site demo. Swap them for real data before launch if needed.
