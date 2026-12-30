# Contributing to epos.reviews

## Suggest a change without code

Search [open issues](https://github.com/epos-reviews/directory/issues) first. [Open an issue](https://github.com/epos-reviews/directory/issues/new) or add evidence to an existing one. Include the affected page, a specific correction or question, a dated public source and any relationship to the supplier. Issues and pull requests are public. Keep payment details, customer data, private support messages and credentials out of submissions.

## Edit the site

1. Fork the repository, clone your fork and enter the project directory.
2. Run `git switch -c update-provider` or choose a descriptive branch name.
3. Use Node.js 22.18 or newer. Run `npm ci`, then `npm run build` and `npm start`. Visit [the local site](http://127.0.0.1:4173/). Rebuild after editing. Never edit generated files in `dist/`.
4. Make one focused change and check the evidence against the [methodology](https://epos.reviews/methodology/).

| Change | Source file and evidence |
| --- | --- |
| Provider or price | `public/directory.js` contains the home country, UK offer, plan, VAT, term, equipment, fees, supported features and source URLs. Keep IDs stable. Include evidence of UK availability. |
| Features | Use IDs from `options` in `public/directory.js` for `features`. Pick card `tags` from those same verified features. Link to the UK evidence. `scripts/quadrant.js` calculates positions automatically from the feature groups. |
| New provider | Add the corresponding `public/brands/<id>.webp`, record its origin in `ASSETS.md` and add a feedback record. Document any evidence gaps. |
| Feedback | `public/feedback.js` separates editorial pros and cons from attributed accounts. Paraphrase, link to the public review and date it. Set `supplier: true` for supplier-published accounts. Avoid names of private individuals and do not infer a consensus or invent criticism. |
| FAQ | `scripts/questions.js` holds topic groups and stable question IDs. Use `@provider-id` to link a profile and up to three relevant providers for comparison. Register any new citations in `scripts/faq.js`. When deliberately changing the question count, update the tests and public wording together. |
| Guide or methodology | Edit `scripts/editorial.js` or `scripts/community.js`. Use British English and public UK sources. |

## Run checks and submit

```sh
npm test
npx playwright install chromium
npm run test:browser
```

The browser tests build the static site and preview it locally. Inspect the changed pages at phone and desktop widths. Check any external evidence links by hand. Keep the directory-wide review date unchanged unless you rechecked the full directory.

Commit the source changes and push your branch to your fork. Open a pull request against [main](https://github.com/epos-reviews/directory/pulls) with a short summary, source links, affiliations, test results and screenshots for visual changes. You do not need production credentials to contribute.
