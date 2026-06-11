# buytvphoneinternet.com — Internet Services Website

A modern, responsive marketing website for selling home internet, TV, and phone services. Built with plain **HTML**, **CSS**, and **vanilla JavaScript**, styled with **Tailwind CSS**.

The page structure (number and types of pages) mirrors a multi-provider internet retailer, and the section flow is inspired by a fiber/cable comparison site — re-imagined with a distinctive "signal" design language: a warm paper canvas, near-black ink, an electric-blue connectivity accent with acid-lime signal highlights and coral pops, Space Grotesk display type with a Space Mono technical voice, hard-edged tactile cards, animated signal waves, a live equalizer, and a broadcast-style provider ticker.

## Tech Stack

- **HTML5** — static, semantic markup
- **Tailwind CSS** — via the Play CDN, themed through `js/tailwind-config.js`
- **Vanilla JavaScript** — shared header/footer rendering, mobile menu, FAQ accordion, scroll reveal, plan tabs, and form handling
- **Font Awesome 6** — single icon library
- **Google Fonts** — Space Grotesk (display) + Inter (body) + Space Mono (technical labels)

## Pages

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Signal-wave hero, provider ticker, provider comparison, services, pricing (Xfinity/AT&T tabs), why-us, features, how-it-works, testimonials, FAQ, CTA |
| Providers | `frontier.html`, `optimum.html`, `directv.html`, `earthlink.html`, `viasat.html` | Per-provider hero, plans, feature highlights, and CTA |
| About | `about.html` | Company story, values, and stats |
| Contact | `contact.html` | Contact details + validated message form |
| Privacy | `privacy.html` | Privacy policy (sample) |
| Terms | `terms.html` | Terms of service (sample) |

## Project Structure

```
.
├── index.html
├── about.html
├── contact.html
├── frontier.html / optimum.html / directv.html / earthlink.html / viasat.html
├── privacy.html / terms.html
├── css/
│   └── styles.css            # Custom styles (hard cards, marquee, equalizer, signal waves, reveal, accordion)
├── js/
│   ├── tailwind-config.js    # Shared Tailwind theme (colors, fonts, shadows, motion)
│   └── main.js               # Header/footer render + all interactions + site config
└── README.md
```

## Running Locally

No build step is required — it's a static site. Serve the folder with any static server:

```bash
# Python (3.x)
python -m http.server 5500

# or Node
npx serve .
```

Then open <http://127.0.0.1:5500/index.html>.

> Opening the files directly via `file://` also works, but using a local server is recommended so relative paths and the shared header/footer load reliably.

## Customizing

- **Contact details (phone, email, address, hours):** edit the `SITE` object at the top of `js/main.js`. The phone number and year propagate to every page automatically via `data-phone-display`, `data-phone-link`, and `data-year` attributes.
- **Providers in the nav/footer:** edit the `PROVIDERS` array in `js/main.js`.
- **Brand colors / fonts / shadows:** edit `js/tailwind-config.js`.
- **Custom effects:** edit `css/styles.css`.

## Notes

- This is a demonstration/marketing site. All plans, prices, statistics, testimonials, and the privacy/terms copy are sample content and should be reviewed before any production use.
- The Tailwind Play CDN is convenient for static sites but is intended for prototyping. For production, consider compiling Tailwind to a static CSS file to remove the runtime build and the CDN console notice.
