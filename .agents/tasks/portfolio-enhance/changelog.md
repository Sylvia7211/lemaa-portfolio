# Portfolio Enhancement — Changelog

## Task 1: Profile photo circle (index.html + about.html)
- `assets/css/styles.css`:
  - `.hero__portrait-frame` (index.html hero): 240px base / 320px at ≥1024px, `border-radius: 50%`, `border: 4px solid rgba(255,255,255,0.3)`, soft box-shadow.
  - `.hero__portrait-img`: `object-fit: cover; object-position: center top;` so the face stays fully visible.
  - `.profile-photo img` (about.html): 320px desktop, 240px at ≤768px, 200px at ≤480px, same border/shadow/object-position. Both circles now look identical in shape and style.

## Task 2: Navigation link audit and fixes
- `public/index.html`: hero "Contact" button changed from `#site-footer` to `contact.html`.
- `components/footer.html`: "Back to top" changed from `#top` to `#` (top of page, smooth scroll via `html { scroll-behavior: smooth }` in styles.css).
- `components/footer.html`: phone updated to `tel:+254115193347` (0115193347); nav links are relative filenames including Contact.
- `components/header.html`: nav links are relative filenames; Contact points to `contact.html` (verified).
- All "Get in touch" CTAs on index, education, certifications, leadership link to `contact.html` (verified via grep).
- "See all leadership" on index.html → `leadership.html` (verified).
- Book "Read more" links on index.html → `about.html#writing`; the `id="writing"` section exists on about.html (verified).
- Old phone `0118 883867` / `tel:+254118883867` replaced with `0115193347` / `tel:+254115193347` in `components/footer.html` and `public/contact.html`.

## Task 3: Professional imagery (Unsplash source URLs, no downloads)
- `public/education.html`:
  - Integrated Healthcare Education: full-width banner `https://source.unsplash.com/1100x400/?medical,education,students` (class `img-banner`).
  - Learning Philosophy: two-column layout (text left, image right via `content-with-image content-with-image--image-right`) with `https://source.unsplash.com/500x500/?doctor,learning,medicine`.
  - Scholarships: card images `https://source.unsplash.com/400x200/?canada,university,scholarship` and `https://source.unsplash.com/400x200/?malaysia,university,campus` (class `card-img`).
- `public/about.html`: Medicine & Surgery (`?surgery,hospital,medicine`), Pharmacy (`?pharmacy,laboratory,drugs`), Health Innovation & Research (`?healthcare,innovation,research`) — all `https://source.unsplash.com/500x400/...` in two-column `content-with-image` layouts (stack on mobile).
- `public/leadership.html`: Young Health Innovators Kenya banner `https://source.unsplash.com/1100x300/?youth,innovation,healthcare,kenya` (class `img-banner img-banner--sm`, 250px tall).
- `public/certifications.html`: Silver Medal card image `https://source.unsplash.com/400x200/?medal,award,competition` (class `card-img`).
- All images have descriptive alt text; all CSS is in `assets/css/styles.css` via new utility classes (`.img-banner`, `.img-banner--sm`, `.content-with-image`, `.card-img`); no new inline styles added on images.

## Task 4: Contact form (contact.html)
- Added hidden `_next` redirect: `contact.html?sent=true`.
- Added optional Phone field (tel input with icon, autocomplete).
- Success banner (`.form-success-banner`, hidden by default) shown via JS in `assets/js/main.js` when URL contains `?sent=true`; URL is cleaned with `history.replaceState`.
- Below the form: "Your message goes directly to Lemayian's inbox. He typically responds within 48 hours."
- Contact info panel: email mailto, phone tel:+254115193347, location Narok County, Kenya — each with inline SVG icons (already present; phone number corrected).
- Form action remains `https://formspree.io/f/YOUR_FORM_ID` (placeholder — user must replace with their real Formspree form ID).

## Verification
- Opened/checked each modified HTML file; `<section>`/`</section>` counts balanced (education: 7/7, about: 9/9).
- Grepped all pages: every "Get in touch"/"Contact" CTA resolves to `contact.html`; no mailto: CTA buttons remain; anchor targets (`#writing`, `#site-footer`, `#main`) exist on their pages.
- CSS: added `--success-50/200/500/700` variables to `:root` (banner uses variables only, no hardcoded hex); `html { scroll-behavior: smooth }` added.
- main.js: success-banner logic syntax-checked by inspection (IIFE inside the main IIFE).

## Files changed
- public/index.html
- public/about.html
- public/education.html
- public/certifications.html
- public/leadership.html
- public/contact.html
- components/header.html (verified, already relative)
- components/footer.html
- assets/css/styles.css
- assets/js/main.js
