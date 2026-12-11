# Tree Medic Ltd — Website

Redesigned, conversion-focused website for Tree Medic Ltd, the owner-operated
arborist business of Svend Jensen, Christchurch, New Zealand.

Built as a fast static site: no frameworks, no build step, no dependencies.
Upload the contents of this folder to any web host (cPanel, Netlify,
Cloudflare Pages, GitHub Pages) and connect the domain — nothing else to do.

## Contents

```
index.html        Home: photo masthead, services index, work gallery, areas + CTA
about.html        About Svend Jensen and the business
services.html     All six services, each with its enquiry CTA
contact.html      Contact details + enquiry form
404.html          Friendly not-found page
styles.css        One stylesheet (Ranade, self-hosted)
scripts.js        Menu sheet, service hover preview, scroll reveals (~60 lines)
sitemap.xml       Search engines
robots.txt        Search engines
fonts/            Ranade 400/500/700 (SIL OFL, self-hosted via Fontshare)
assets/           Company logo, emblem, favicons, OG image, work photographs
```

## Company facts used (all from the original website)

- Name: Tree Medic Ltd · Owner-operator: Svend Jensen, qualified arborist
- Phone: 027 340 0734 (click-to-call: `tel:+64273400734`)
- Email: treemedicltd@gmail.com
- Address: 34c Harrison Street, Mairehau, Christchurch 8013
- Since 2016 · 10+ years industry experience · fully insured and guaranteed
- Services: tree pruning & thinning, hedge trimming, tree removal & felling,
  crown thinning & reductions, site clearance & chipping, tree reports
- Area: Christchurch and Canterbury-wide
- Facebook: facebook.com/treemedicltd

## The enquiry form

The contact form has no backend (this is a static site). On submit it opens the
visitor's email app with the enquiry fully written, addressed to
treemedicltd@gmail.com. This works on any phone or desktop with a mail client.
If you later want server-side submissions, wire the `submit` handler in
contact.html to your form service (Formspree, Netlify Forms, or your own
endpoint) — the note under the form in the page says plainly how it works today.

## Deploying

1. Extract this ZIP.
2. Upload every file and folder to your web root (`public_html`, or drag the
   folder into Netlify / Cloudflare Pages).
3. Point www.treemedic.co.nz at the host.
4. Done. There is no build step.

For hosts that use a custom error page, set the 404 document to `404.html`
(cPanel: "Error Pages"; Netlify: `_redirects` not needed by default).

## Notes

- All photography is the company's own work (from the original website's media
  library). No stock photos are used anywhere.
- The logo is the original, unmodified Tree Medic logo at `assets/logo.png`.
- Phone, email and Facebook links are live on every page.
- LocalBusiness structured data (in index.html) contains only verified details
  from the original site.
