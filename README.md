# epos.reviews

[Browse the directory](https://epos.reviews/) · [Compare YesSensei and Toast](https://epos.reviews/?compare=yessensei,toast) · [Suggest a correction](https://github.com/epos-reviews/directory/issues)

A UK buying guide for electronic point of sale systems in hospitality and retail. Find systems by business type, company country and published features. Select feature tags to narrow the results and share a link to the filters. Compare up to three providers side by side.

[Take the Saturday Rush Test](https://epos.reviews/rush/) or [print both A4 scorecards](https://epos.reviews/saturday-rush.pdf). Compare three suppliers against the same five tasks, from selling a meal deal to refunding a discounted item.

[Explore the quadrant](https://epos.reviews/quadrant/) to see which features count towards innovation and operating tools. The [quadrant data](https://epos.reviews/data/quadrant.json) includes the rules and each system’s coordinates.

**Placement disclosure** — YesSensei has the first promoted listing and a direct link. Feature filters and user-selected sorting apply equally to every provider. The profiles summarise supplier documentation. Read the [methodology](https://epos.reviews/methodology/) for coverage and limitations.

## Run locally

Use Node.js 22.18 or newer. The build and preview use only Node built-ins.

```sh
npm run build
npm start
```

Open [localhost on port 4173](http://127.0.0.1:4173/). Run the build again after editing source files. The output in `dist/` works on static hosting with directory indexes. The site uses no server functions or private API keys.

### Demo scorecards

The [receipt printer samples](public/receipts) are monochrome PNGs for 384-dot and 576-dot print widths. Their QR codes open the matching challenges.

The mobile page and handout share [ten fictional transactions](scripts/rush-data.json). After changing the tasks, regenerate the checked-in PDF with `python3 scripts/print-rush.py` in an environment with `reportlab`, `fonttools[woff]` and `qrcode`. The published handout links to the two tests on epos.reviews. Python is unnecessary for the site build.

### Optional analytics

The production build uses the public GA4 measurement ID from `GA_MEASUREMENT_ID`. Leave it unset to build without the analytics controls. Only the live HTTPS domain epos.reviews can load the Google tag, and only after a visitor opts in. Keep enhanced measurement off in the web stream. The footer lets visitors withdraw consent. See [Privacy and cookies](https://epos.reviews/methodology/#privacy).

Each page load sends one explicit page view with the canonical URL and, when available, the external referring site's scheme and hostname. Searches, filters, shortlists and referring paths stay out of analytics. For campaign links, use public labels such as `?utm_source=reddit&utm_medium=social&utm_campaign=uk_launch`. The loader accepts a single `utm_source` and optional `utm_medium` and `utm_campaign`. Use up to 64 letters or digits with dots, hyphens or underscores, starting with a letter or digit. Avoid personal data and identifiers. The loader skips labels with seven consecutive digits and ignores other query parameters.

## Checks

```sh
npm test
npm ci
npx playwright install chromium
npm run test:browser
npm run test:analytics
```

The browser suite builds the site, serves it on a temporary loopback port, checks desktop and mobile flows, runs axe on the directory and comparison, and opens each profile with JavaScript disabled.

## How to contribute

For corrections, source requirements and pull requests, read [CONTRIBUTING.md](CONTRIBUTING.md) or visit [the contribution guide](https://epos.reviews/contribute/).

1. Edit [the provider records](public/directory.js). Choose a unique lowercase slug and add the company country, a UK product link and evidence for pricing and feature claims. The country describes the provider’s home market. List only products available in the UK.
2. Name the plan, subscription period, required equipment and known fees. Explain the difference between offline till use and offline card payments. Leave an unverified feature out of the filters.
3. Add the matching WebP icon in `public/brands/` and record its provenance in [ASSETS.md](ASSETS.md). Review the profile, filters and comparison in a browser.
4. Run the checks and submit a pull request with source links. Update the directory-wide check date only after reviewing all entries.

[The build](scripts/build.js) generates the directory, provider pages, buying guide, [50 FAQs](https://epos.reviews/faq/), contribution guide, methodology, 404, sitemap and robots file. [Browser code](public/app.js) manages search, filters and the comparison. The shortlist uses session storage. Shared comparisons carry public provider IDs in the URL.

## Public data

[Systems](https://epos.reviews/data/systems.json) and [FAQs](https://epos.reviews/data/faq.json) are public JSON snapshots. Fetch one system at `/data/systems/<id>.json`. The build also publishes [a machine-readable index](https://epos.reviews/llms.txt) and [the complete buyer content](https://epos.reviews/llms-full.txt). All are static files. Use the included source links, pricing qualifications, review context and promotion disclosures when citing the directory.

## Hosting

[vercel.json](vercel.json) builds with Node and serves only `dist/`. The canonical origin is `https://epos.reviews`. The build uses this origin for canonical URLs, social metadata, the sitemap and robots file. For a separate deployment, set `SITE_URL` to its full origin before running the build.

## Licence

The project code is available under the [MIT licence](LICENSE). Provider trademarks belong to their respective owners. See [asset credits](ASSETS.md) for the font and brand assets.
