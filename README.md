# Disposable Enterprises — Cinematic Website

A responsive, static website implementation using custom HTML, CSS and JavaScript, with GSAP + ScrollTrigger enhancement and a native scroll-progress fallback.

## Run locally

Open `index.html` in a modern browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Included

- Responsive navigation and cinematic emerald / antique-gold visual system.
- Hero section with the supplied Disposable Enterprises / Ayyappa Swamy poster.
- Brand story, product collection, promise, campaign and enquiry sections.
- Sticky, scroll-driven serving arrangement based on the supplied section screenshots.
- Product reveal order: empty serving plate → cup → bowl → spoon and fork together → side plate → completed arrangement.
- Scroll-up reverses the assembly; the progress indicator and editorial copy follow the scroll position.
- Responsive mobile layout and reduced-motion consideration.
- CSS-drawn product mockups so the sequence works without separate product image assets.

## Important before publishing

1. Confirm the contact details before publishing. The existing `hello@shubhamenterprises.in` address is retained because a replacement business email address has not been provided.
2. Replace the CSS product mockups with separate transparent PNG/WebP product renders for the closest visual match to the reference. Keep each product as an independent asset so it can animate separately.
3. Confirm product names, material specifications, catalogue and business address before publishing.
4. GSAP and ScrollTrigger are loaded from a CDN. The scroll assembly still has a JavaScript fallback if those scripts are unavailable.
5. Upload the folder contents to the hosting account's public web root.

This is a front-end static website. It does not include a CMS, enquiry form backend, order management or database.


## Product storytelling sections (revised)

The product presentation is built as five separate full-screen scroll sections, not one pinned scene. Each section has its own copy and product arrangement:

1. Empty serving plate.
2. Serving plate + cup.
3. Serving plate + cup + bowl.
4. Serving plate + cup + bowl + spoon and fork.
5. Complete arrangement with the small side plate.

The new item animates only when its own section enters the viewport. Earlier items remain visible in the later arrangements. The layout adapts to mobile and respects reduced-motion preferences.


## Hero update (December 2026)
- Replaced the first-section poster card with a looping animated WebP tableware composition.
- Added a reduced-motion static image fallback.
- Added a branded animated loading screen that waits for page load (with a 6.5-second safety release).
- Added floating, orbit, glow, shadow and scroll-linked hero motion.


## Product-photo hero update
- Rebuilt the hero as a layered composition using the supplied leaf plate, areca bowl, kraft cup and wooden-spoon photographs.
- Added staggered entrance motion, gentle floating movement, gold glows and a responsive layout; the loader remains branded as Disposable Enterprises.
- Replaced the CSS-drawn plate, cup, bowl and spoon stand-ins in the scroll story with the supplied product photographs.
- The spoon source photo includes its original kitchen background, so it is presented as a styled image card. A separate glass product photo was not present in the supplied image set; the kraft cup is used for the drinkware visual.

## Latest brand and loader update
- Replaced the website brand copy with **Disposable Enterprises** across the page title, metadata, loader, navigation, story copy, campaign, footer and accessibility labels.
- Increased the hero tableware artwork size on desktop and mobile.
- Added a branded DE loader emblem, animated orbit ring, live progress percentage and progress bar.
- The supplied devotional catalog artwork has also been updated with the new Disposable Enterprises header branding.
- The existing email link is retained pending confirmation of the new business email address.
