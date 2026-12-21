# Digital Wedding Invitation — GitHub Pages

A responsive wedding invitation website with an animated envelope, countdown, photo gallery/lightbox, Google Maps link, RSVP form and WhatsApp sharing.

## Files
- `index.html` — page content and sections
- `style.css` — responsive styling, envelope animation and reveal effects
- `script.js` — personalisation, countdown, RSVP, maps, gallery and WhatsApp behaviour

## 1. Personalise it first
Open `index.html` and replace the sample details:
- `Alex` and `Maya`
- `18 · APRIL · 2027`
- Ceremony/reception names, dates, times and addresses
- Gallery image URLs (search for `images.unsplash.com`)

Open `script.js` and edit the `CONFIG` object:
- `coupleNames`
- `weddingDate` — use ISO format, e.g. `2027-04-18T10:30:00+05:30`
- `mapUrl` — paste the Google Maps share link for your venue
- `rsvpEmail` — replace `your-email@example.com`
- `shareText`

For the hero background, replace the image URL in `style.css` under `.hero`.

## 2. Publish free with GitHub Pages
1. Sign in or create an account at https://github.com/
2. Create a **Public** repository, for example `our-wedding`.
3. Upload `index.html`, `style.css`, and `script.js` to the repository root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait a minute or two. Your website will appear at:
   `https://YOUR-USERNAME.github.io/our-wedding/`

## 3. RSVP form note
GitHub Pages is static hosting. It cannot receive/store RSVP submissions by itself.
The included form uses `mailto:`: after you add your email in `script.js`, a guest's email app opens with their RSVP pre-filled. For automatic collection without requiring guests to open an email app, connect a free Formspree form or Google Forms:
- Formspree: https://formspree.io/
- Google Forms: https://forms.google.com/

Do not publish private guest details in the repository.

## 4. Photos
The demo uses sample remote Unsplash photographs. Replace them with photos you have permission to use. For best loading performance, use compressed JPG/WebP images around 200–500 KB each. You can create an `images` folder and use local paths such as `images/couple-1.jpg`.

## 5. Test before sharing
- Open `index.html` locally in a browser.
- Test the envelope on mobile and desktop.
- Test the venue map link.
- Test RSVP after adding your email.
- Test WhatsApp sharing after publishing (the share message includes the live website URL).
