# HARLENDON website

A finished, ready-to-deploy website for HARLENDON, built from the November 2026 concept preview.

## What is in this folder

Upload the contents of `harlendon-site/` to your web host. Nothing needs to be built or compiled.

| File | Purpose |
| --- | --- |
| `index.html` | The home page |
| `privacy.html` | Privacy notice |
| `assets/css/` | Four stylesheets (base, sections, extras, form) |
| `assets/js/site.js` | Menu, scroll reveal, assessment and form behaviour |
| `assets/fonts/` | Fraunces and Manrope fonts, with their licences |
| `assets/*.png`, `assets/*.jpg` | Logo, favicon, app icon and social share image |

## Deploy to Hostinger (or any static host)

1. Open `harlendon-site/` and select everything inside it.
2. Upload it to your domain's `public_html` folder, keeping the folder structure.
3. Visit your domain. The home page loads automatically.

The site is plain HTML, CSS and JavaScript, so it works on any static host, including Hostinger, Netlify, GitHub Pages and Cloudflare Pages.

## Before you make it public

The site is complete, but it contains placeholders and demo behaviour that must be replaced.

### 1. Contact details

In `index.html`, find the contact section (search for `contact-details`) and replace:

- `hello@harlendon.example` with your real email address, in both the visible text and the `mailto:` link.
- `+91 00000 00000` with your real phone number.
- `India` with your location, or remove that row.

Remove the preview wording around the form once a real contact route exists.

### 2. The enquiry form does not send anything

The form is a preview. It prepares the enquiry text on the visitor's device so they can copy it and email it to you. Nothing is submitted or stored.

To receive enquiries automatically, connect a form service such as Formspree, Basin, Netlify Forms or your own backend, and update the form in `index.html` and the submit handler in `assets/js/site.js`. Add spam protection and update the privacy notice to match.

### 3. Privacy notice

`privacy.html` is a sensible starting point written for the current site. It must be reviewed and completed with the legal name, address and jurisdiction of the operating business before publication, and updated once analytics, cookies or a real form are added.

### 4. Preview wording

These lines tell visitors the site is a preview. Remove or reword them when you go live:

- The note under the form: "This website is a preview."
- The button beside the form: "This form does not send anything yet."
- The caption under the dashboard: "Concept preview. Numbers are fictional."
- The caption under industries: "These are not claims of prior client engagements."

Keep the dashboard caption if the numbers stay illustrative. Replace the numbers with real client results only if you have permission to publish them.

### 5. Social share image

`assets/harlendon-og.jpg` is shown when the page is shared on social media. For it to work, the `og:image` tag in `index.html` needs a full web address. Replace `assets/harlendon-og.jpg` with `https://your-domain.com/assets/harlendon-og.jpg`.

### 6. Analytics

The site sets no cookies and uses no trackers. If you add an analytics service, update the privacy notice and, where required by law, add a cookie banner.

## Making changes

The pages are assembled from small section files so each part is easy to edit:

- The section files live in `tools/parts/`. Edit the relevant file, then run `python tools/build_home.py` from the workspace root to rebuild both pages.
- Run `python tools/validate.py` afterwards. It checks for broken links, duplicate ids and malformed markup.

If you prefer, you can edit `harlendon-site/index.html` directly. The section files are only a convenience.

## Design

- Colours are taken from the monogram: navy `#0c243c` and gold `#edc76c`, with cream backgrounds.
- Headings use Fraunces and body text uses Manrope. Both are licensed under the SIL Open Font License and are served from the site itself, with no requests to Google or any other third party.
- The monogram was rebuilt with a transparent background so it sits cleanly on any colour.
