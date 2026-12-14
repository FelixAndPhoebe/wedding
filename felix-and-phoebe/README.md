# Felix & Phoebe — Wedding Website

A simple, elegant one-page wedding invitation site. The theme pairs a warm
beige background with dusty-blue watercolor florals, champagne accents, and
large calligraphy names.

## Files

```
felix-and-phoebe/
├── index.html            ← all page content lives here
├── styles.css            ← colors, fonts, layout
├── script.js             ← countdown, menu, scroll effects
├── robots.txt            ← allows search engines to index the page
└── assets/
    ├── logo.png                  transparent logo used in nav + footer
    ├── logodark.PNG              original transparent logo artwork
    ├── logowhite.PNG             alternate white-background logo (unused)
    ├── blue-flower.jpg           watercolor floral used across the page
    ├── blue-flower-light.png     pale floral silhouette for the RSVP panel
    ├── blue-flower-source.jpg    original supplied flower artwork (source)
    ├── blue-gold-watercolor-flowers-arranging-botanical-bouquet_160152-11931.avif
    │                             earlier bouquet artwork (unused archive)
    ├── side dark blue.png        original dark-blue side floral (source)
    ├── side-dark-blue-tile.png   seamless dark-blue side floral (wide screens)
    ├── side gold.png             original gold side floral (source)
    ├── side-gold-tile.png        seamless mirrored gold floral (wide screens)
    ├── ceremony.png              original ceremony venue photo (source)
    ├── ceremony-web.jpg          optimized ceremony venue photo (used on page)
    ├── reception.png             original reception venue photo (source)
    ├── reception-web.jpg         optimized reception venue photo (used on page)
    ├── proposal-web.jpg          optimized first story portrait (used on page)
    ├── proposal.JPG              original first story portrait (source)
    ├── proposal.png              original proposal portrait (source)
    ├── proposal-two-web.jpg      optimized proposal portrait (used on page)
    ├── ring.HEIC                 original ring photo (source; HEIC)
    ├── ring-web.jpg              optimized ring photo (used on page)
    ├── gift-bpi.png              optimized BPI payment QR (unused)
    ├── gift-bdo.png              optimized BDO payment QR (unused)
    ├── gift-metrobank.png        optimized Metrobank payment QR (unused)
    ├── 1.png                     original Metrobank payment QR (unused)
    ├── 2.png                     original BPI payment QR (unused)
    ├── 3.png                     original BDO payment QR (unused)
    ├── clairdelune.mp3           background music (replace with your own)
    ├── photo-placeholder.svg     optional placeholder (unused)
    ├── photo-placeholder-alt.svg optional placeholder (unused)
    ├── qr-placeholder.svg        optional placeholder QR (unused)
    └── qr-placeholder-alt.svg    optional placeholder QR (unused)
```

## Quick preview

Open `index.html` in a browser, or run a tiny local server:

```bash
cd felix-and-phoebe
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What to customize

### 1. Names, date, place

Search `index.html` for:

- `Felix` and `Phoebe` — the big script names, footer and meta tags.
- `February 17, 2027` — hero, details, footer and the calendar link.
- `Bocaue, Bulacan` — hero, venue section and footer.
- `Four o’clock` (4:00 PM ceremony) and `Six o’clock` (6:00 PM
  reception) — hero and details cards. The countdown target is
  `2027-02-17T16:00:00+08:00` in `script.js`.
- Dress code wording and the four color swatches — the `.dress-code` block
  in the `#details` section.
- `#FelixAndPhoebe` — hashtag in the hero and footer.

### 2. Logo

The nav and footer use `assets/logo.png`, a trimmed, web-sized version of
`assets/logodark.PNG` (603 × 700, transparent background). To use different
artwork, replace `assets/logo.png` with a transparent PNG at a similar aspect
ratio. The logo is intentionally decorative: it has an empty `alt` because the
surrounding link and footer already carry the accessible name.

Sizing lives in `styles.css` under `.nav-logo` (3rem tall, 2.5rem when
scrolled) and `.footer-logo` (`clamp(7.5rem, 14vw, 10rem)`).

### 3. Entourage

The `#entourage` section lists the parents, principal sponsors and spouses,
Best Man, Maid of Honor, Groomsmen, Bridesmaids, Ring Bearer and Flower Girl.
Edit the names and roles directly in `index.html`.

The desktop layout is two columns. Bridesmaids, Ring Bearer and Flower Girl
share the right column under a thin gold divider so their block ends level with
the taller Groomsmen column. On tablets and phones the two-column arrangement
is kept but tightened, and the decorative floral corners are hidden below
900px.

The watercolor floral (`assets/blue-flower.jpg`) is positioned top-left
(flipped) and bottom-right of the entourage. Because the source image has an
opaque white background, it uses `mix-blend-mode: multiply` so the white drops
away against the beige section.

### 4. FAQ

The `#FAQ` section sits directly below the entourage and uses native
`<details>` / `<summary>` elements, so it opens and closes without JavaScript
and is keyboard- and screen-reader-friendly. Edit each question inside
`<summary>` and its answer inside `.faq-answer`. To add a question, copy one
whole `<details class="faq-item reveal">` block and update the text. The dress
code answer intentionally has two `.faq-answer` paragraphs.

### 5. Background music

The music button in the navigation plays `assets/clairdelune.mp3` on a loop.
Browsers block audio until a guest interacts, so the track starts only when the
music button is pressed; the icon switches to a pause state while it plays.

To use your own song:

1. Replace `assets/clairdelune.mp3` with your audio file. Keep the `.mp3` format
   for the widest support, or update the `src` in the `<audio>` element near the
   bottom of `index.html` if you use another format.
2. Adjust `data-volume="0.45"` on the `<audio>` element (0–1) to set the
   playback level.
3. Keep the file small (under ~2 MB) and make sure you have the rights to use
   it.

The shipped track is a soft piano loop, so it is safe to replace or remove.

### 6. RSVP link

The RSVP section is a call-to-action, not a built-in form. In `index.html`, find:

```html
<a class="btn btn-rsvp" id="rsvpLink" href="https://withjoy.com/felix-phoebe/rsvp" ...>
```

Replace the `href` with your form link (Google Forms, Zola, Typeform, etc.). It
opens in a new tab. Also update the deadline text ("January 17, 2027") and the
contact email (`salvadorphoebe@gmail.com`).

### 7. Venue and Google Map

In the `#venue` section:

- Replace the iframe's
  `q=Lokal%20ng%20Ciudad%20de%20Victoria%2C%20Bocaue%2C%20Bulacan` with your
  ceremony venue search query (URL-encoded).
- Update the ceremony "Get directions" link's `destination=` value the same way.
- Update the reception link's `destination=` value
  (`Wood%20Cabin%20Grove%20Events%20Place%2C%20Sta.%20Maria%2C%20Bulacan`).
- Update the venue heading, address line and description.
- Replace the two venue photos below the map: `assets/ceremony-web.jpg` and
  `assets/reception-web.jpg`, plus their `alt` text and captions. The original
  full-size `ceremony.png` and `reception.png` are kept as sources; re-export
  web versions with `sips -Z 1800 -s format jpeg -s formatOptions 80`.

The map uses Google Maps' key-free embed, so no API key is required.

### 8. Gifts (bank details)

The `#gifts` section shows three cards: BPI, BDO and Metrobank. It no longer
displays QR codes — each card shows the bank name, the account number and a copy
button. For each card in `index.html`:

- Update the bank name and the account number.
- Update the button's `data-copy` value (the number that gets copied, without
  spaces) and keep the `aria-label` in sync with the bank name.

The copy buttons use the Clipboard API with a fallback for older browsers. If a
copy still fails (for example, a browser that blocks clipboard access), the
button briefly reads "Copy failed" so the guest can select the number by hand.

The unused QR images (`assets/gift-bpi.png`, `assets/gift-bdo.png`,
`assets/gift-metrobank.png`) and their originals (`assets/2.png`,
`assets/3.png`, `assets/1.png`) are still in `assets/` in case you want to
restore them later; the page does not reference them.

### 9. Story photo

The story portrait starts as `assets/proposal-web.jpg`, an optimized 1200px-wide
version of `assets/proposal.JPG`. Clicking or tapping the portrait cycles through
two more photos: `assets/proposal-two-web.jpg` (from `assets/proposal.png`) and
`assets/ring-web.jpg` (from `assets/ring.HEIC`). The caption updates with each
photo.

Browsers cannot display HEIC files, so `ring.HEIC` is kept only as the source.
The page uses the JPG conversion instead. To replace it, convert your HEIC to
JPG first, for example:

```sh
sips -Z 1200 -s format jpeg -s formatOptions 80 ring.HEIC --out assets/ring-web.jpg
```

Replace the files and update the `alt` text in `index.html` and the image list
in `script.js` to use your own photos. A 4:5 portrait works best because the
frame is arched. Compress photos before uploading (aim under ~400 KB). The toggle
markup is the `#storyPhotoToggle` button in `index.html`; the image list lives
in `script.js` under "Story photo toggle".

### 10. Add-to-calendar

The "Add to calendar" link uses a Google Calendar template URL. Update `text`,
`dates` (UTC format `YYYYMMDDTHHMMSSZ`) and `location` to match your details.

### 11. Colors and fonts

Everything is defined at the top of `styles.css`:

```css
:root {
  --blue: #5a677d;        /* dusty blue (AA on beige) */
  --gold: #b08f58;        /* champagne */
  --gold-deep: #7f6135;   /* champagne text on beige */
  --ivory: #f7efe2;       /* warm beige background */
  --blue-pale: #efe7d9;   /* deeper beige panels */
  ...
}
```

Fonts are loaded from Google Fonts in `index.html`: Pinyon Script (names),
Cormorant Garamond (headings) and Jost (small text).

### 12. Florals and background

The supplied blue watercolor flower is the single decorative motif used across
the page:

- Four corners of the hero.
- Soft background accents in the story, details, venue, FAQ and gifts
  sections (added with CSS `::before` / `::after`). The flowers intentionally
  sit on the section edges and cross into the neighbouring sections so the
  scroll feels continuous.
- The entourage corners and the footer corners.
- A pale version on the dark RSVP panel.

Replace `assets/blue-flower.jpg` to change the floral artwork everywhere. Keep a
similar portrait ratio (the current file is 545 × 600). The RSVP panel uses
`assets/blue-flower-light.png`, a pale recolored copy; replace that too if you
want the same flower on the dark blue background.

To make the florals stronger or softer, adjust the `opacity` values in
`styles.css` under `.hero-floral`, `.story::before`,
`.details::before`, `.venue::before`, `.faq::before`, `.gifts::before`,
`.entourage-floral`, `.footer-floral`, `.rsvp-floral` and `.rsvp::after`. The
phone layout overrides these in the `@media (max-width: 760px)` block near the
bottom of the file, so tune both places if you want the flowers to feel equally
prominent on mobile.

### 13. Side florals

On screens 1200px and wider, a dark-blue floral runs down the left edge and a
gold floral down the right. They scroll with the page instead of staying fixed,
and repeat as vertically seamless tiles for the full page length. The art lives
in `.page-sides` near the bottom of `styles.css`:

- Each side column is anchored to the content gutter, so the flower’s ink edge
  stops just short of the text at every width.
- `background-size: auto 95vh` sets the crop; change that value to make the
  repeated floral larger or smaller.
- The tiles were made seamless by cross-fading the source art’s top and bottom
  edges, then cropped to the artwork and mirrored for the gold side. Left and
  right opacity and `filter` are set separately so the pale gold can be deepened
  to match the dark blue.
- Replace `assets/side-dark-blue-tile.png` / `assets/side-gold-tile.png` to
  change the artwork. Keep the tall portrait ratio. The originals
  `assets/side dark blue.png` and `assets/side gold.png` are the supplied art.
- To hide them, set `.page-sides { display: none; }`, or change the
  `@media (max-width: 1199px)` breakpoint. They are intentionally hidden on
  tablets and phones to protect the reading width.

The overall page color comes from `--ivory` and `--blue-pale` in `:root`. Raise
or lower those values to make the background warmer or lighter.

## Included features

- Full-screen invitation hero with watercolor floral corners
- Warm beige palette with watercolor florals throughout the page
- Scrolling dark-blue and gold floral borders framing wide screens
- Live countdown to the wedding
- Story section with a portrait that cycles through the proposal and ring photos
- Ceremony and reception cards with dress code
- Embedded Google Map, ceremony directions and reception link
- Ceremony and reception venue photos in framed captions
- Add-to-calendar link
- Entourage section with the watercolor bouquet
- FAQ accordion with RSVP, dress code, arrival time and photo guidance
- Gift cards (BPI, BDO, Metrobank) with copy buttons
- Footer contact details with tap-to-call and email links
- Optional background music with a play/pause control
- External RSVP call-to-action
- Fully responsive layout with mobile menu
- Gentle scroll reveals and reduced-motion support

No build step, no dependencies, no backend.
