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
│   └── Ayoo1.jpg … Ayoo40.jpg   ← gallery images (see below)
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

## Contact details used

- Phone / WhatsApp: **024 406 0681** (from the supplied flyer)
- Location: Alajo, Accra, Ghana (no exact street address or GPS pin was
  supplied, so the map and "Get Directions" button currently point to a
  general "Alajo, Accra" search — swap in the exact address/coordinates
  once you have them, in `contact.html` and `index.html`)
- Social media: no Instagram/Facebook/TikTok/YouTube accounts could be
  verified as belonging to Ayoo, so those icons are shown as disabled
  placeholders in the footer and contact page. Update the `href`s once
  verified accounts exist.

## Pricing

All prices in `services.html` are taken directly from the supplied
"AYOO PACKAGELIST" flyer, plus the separate Graduation Shoot flyer
(GH₵200 for 3 pictures, book 3 days ahead). If prices change, edit the
`.pkg-card` blocks in `services.html` — each package's price and copy
lives in one card, no shared table to break.

## Deploying

This is a static site — no build step. Push to a Git repo and import
into Vercel, or drag the folder into the Vercel dashboard. No
environment variables or backend are required; the booking form sends
data to WhatsApp client-side.

---
Website by Ibrahim Mohammed Lotsu (Ibratech).
