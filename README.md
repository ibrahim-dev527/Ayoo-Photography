# Ayoo Complex Photo Studio — Website

Static HTML/CSS/vanilla JS website for Ayoo Complex Photo Studio (Alajo, Accra), built for deployment on Vercel.

## Structure

```
/
├── index.html          Home
├── about.html           About
├── services.html        Services & full price list (from Ayoo's flyer)
├── gallery.html          40-photo gallery with lightbox
├── contact.html          Booking form + WhatsApp + map
├── css/style.css
├── js/
│   ├── script.js        shared nav / header / scroll-reveal
│   ├── footer.js         injects shared footer on every page
│   ├── gallery.js         lazy-load + lightbox
│   └── booking.js         form validation + WhatsApp summary
├── images/
│   ├── logo.jpg          Ayoo logo (from supplied asset)
│   ├── owner.jpg          Studio owner portrait
│   ├── sample-*.jpg       Sample client photos used across the site
│   ├── Ayoo1.jpg … Ayoo40.jpg   ← gallery images (see below)
│   └── passport1.jpg, photoshoot1.jpg, etc.   ← package thumbnails (see below)
└── README.md
```

## ⚠️ Finish the gallery

`gallery.html` already contains all 40 `<img>` tags pointing to
`images/Ayoo1.jpg` through `images/Ayoo40.jpg`. Only a handful of real
images were supplied when this site was built, so **most of those files
don't exist yet**.

To finish the gallery:

1. Drop your 40 real photography images into `/images/`.
2. Name them exactly `Ayoo1.jpg`, `Ayoo2.jpg`, … `Ayoo40.jpg` (matching
   whatever order you want them to appear in).
3. Any slot without a matching file is automatically hidden by the
   `onerror` handler on each `<img>`, so the layout won't break in the
   meantime — it'll just show fewer photos until you add them.
4. Re-check `gallery.html` afterwards to confirm the count in the
   toolbar ("40 photos") still matches what you actually uploaded.

## ⚠️ Add the package thumbnails

Every package card on `services.html` (and the three teaser cards on
`index.html`) references a small thumbnail image that doesn't exist
yet. Add your own photos to `/images/` using this exact naming:

| Category | Files |
|---|---|
| Passport Photos | `passport1.jpg`, `passport2.jpg`, `passport3.jpg` |
| Photoshoot | `photoshoot1.jpg`, `photoshoot2.jpg` |
| Traditional Shoot | `traditional1.jpg` |
| Couple Shoot | `couple1.jpg` |
| Family Shoot | `family1.jpg` … `family5.jpg` |
| Graduation Shoot | `graduation1.jpg` |
| Frames | `frame1.jpg` … `frame8.jpg` |
| Birthday Party Shoot | `birthday1.jpg`, `birthday2.jpg` |
| Outdooring / Naming Shoot | `outdooring1.jpg`, `outdooring2.jpg` |
| Engagement / Traditional Packages | `engagement1.jpg`, `engagement2.jpg` |
| White Wedding Packages | `wedding1.jpg`, `wedding2.jpg` |
| Funeral Packages | `funeral1.jpg` |

Numbers follow the order each package appears in on the page (e.g.
`family1.jpg` = 2 People, `family2.jpg` = 3 People, and so on). Any
missing file is hidden automatically by the `onerror` handler on each
`<img>`, so the layout won't break in the meantime.

## Contact details used

- Phone / WhatsApp: **024 406 0681** (from the supplied flyer)
- Location: Alajo Rd, Alajo, Accra, Ghana — the map embeds and
  "Get Directions" button on `index.html`, `contact.html` and the
  footer all point to the verified Google Maps listing
- Social media: no Instagram/Facebook/TikTok/YouTube accounts could be
  verified as belonging to Ayoo, so those icons are shown as disabled
  placeholders in the footer and contact page. Update the `href`s once
  verified accounts exist.

## Pricing

Prices are not shown anywhere on the site. Every package card displays
a "Contact for Price" badge, and every "Book This Package" button opens
a WhatsApp chat to Ayoo with the exact package pre-filled in the
message, so pricing is shared directly by the studio. The chatbot
follows the same rule — it describes packages but hands off to
WhatsApp for pricing. If you'd like prices shown on the site again,
each `.pkg-card` in `services.html` has a `.price-row` where a price
element can be re-added.

## Deploying

This is a static site — no build step. Push to a Git repo and import
into Vercel, or drag the folder into the Vercel dashboard. No
environment variables or backend are required; the booking form sends
data to WhatsApp client-side.

---
Website by Ibrahim Mohammed Lotsu (Ibratech).
