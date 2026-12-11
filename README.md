# Beyond the Game

Marketing site for **Beyond the Game**, a private one-to-one personal development
programme for professional footballers, led by Benjamin Ocansey Ofosu.

Built with Vite, React 19, Tailwind CSS v4, Motion and lucide-react. It is a
single-page app with client-side routing and is deployed as a static site on
Netlify.

## Pages

| Path                    | Page                   |
| ----------------------- | ---------------------- |
| `/`                     | Home                   |
| `/meet-your-coach`      | Meet Your Coach        |
| `/the-programme`        | The Programme          |
| `/your-privacy`         | Your Privacy           |
| `/what-to-expect`       | What to Expect         |
| `/faqs`                 | FAQs                   |
| `/begin`                | Begin (enquiry form)   |
| `/for-agents-and-clubs` | For Agents & Clubs     |
| `/privacy-policy`       | Privacy Policy         |
| `/thank-you`            | Thank You (no-index)   |

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build output is written to `dist/`. `netlify.toml` and `public/_redirects`
route every path to `index.html` so deep links work on Netlify.

## Project layout

```
index.html            Document shell, meta tags, fonts
public/               Favicons, robots.txt, sitemap.xml, _redirects
src/
  App.jsx             Routing, page transitions, layout chrome
  seo.js              Per-page titles, descriptions and canonical URLs
  index.css           Tailwind import, theme tokens, grain texture
  data/content.js     Copy, navigation, focus areas, contact details
  components/         Header, Footer, Button, Rule, Reveal, carousel, cookie consent
  pages/              One component per route
  assets/images/      Photography
```

## Hosting

The site is published to GitHub Pages by `.github/workflows/deploy-pages.yml` on
every push to `main`, at the custom domain **beyondthegame.london**. DNS is
managed at Namecheap: four A records for `@` pointing at GitHub Pages and a
`www` CNAME to `elkelvinwilliams.github.io`. The domain itself is set under
Settings, then Pages, in the GitHub repository.

For a preview on a host that serves a single static page, build with
`VITE_HASH_ROUTING=1` to route between pages with `#` addresses.

## Notes

- The enquiry form on `/begin` has no backend wired up yet. Submitting shows a
  fallback message with the direct email address. Point `handleSubmit` in
  `src/pages/Begin.jsx` at a form endpoint (for example Netlify Forms or
  Formspree) to make it live.
- Cookie consent is stored in `localStorage` under `btg_cookie_consent_v1`.
- Several Privacy Policy sections contain `[to be confirmed]` placeholders that
  need completing before launch.
