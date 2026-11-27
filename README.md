# Traditional Indian Wedding Invitation Website

A luxurious, responsive, static digital wedding invitation built with **HTML5**, **CSS3**, and **Vanilla JavaScript**—designed to be shared easily with wedding guests via **WhatsApp** and a public **Netlify** link.

---

## Project Folder Structure

```text
wedding-invitation/
│
├── index.html                  # Semantic HTML5 invitation structure
├── style.css                   # Traditional maroon, gold & cream theme + responsive layout
├── script.js                   # Centralized WEDDING_CONFIG + countdown, gallery, music & maps
├── README.md                   # Customization, local testing, and Netlify deployment guide
│
└── assets/
    ├── photos/
    │   ├── hero-image.jpg      # Full-screen welcome backdrop (placeholder)
    │   ├── couple-1.jpg        # Gallery photo 1 (placeholder)
    │   ├── couple-2.jpg        # Gallery photo 2 (placeholder)
    │   ├── engagement.jpg      # Gallery photo 3 (placeholder)
    │   ├── family.jpg          # Gallery photo 4 (placeholder)
    │   └── venue.jpg           # Venue & Gallery photo (placeholder)
    │
    ├── audio/
    │   └── wedding-music.mp3   # Background music MP3 (silent placeholder included)
    │
    └── icons/
        └── favicon.png         # Browser tab & mobile icon
```

---

## 1. Customizing Your Wedding Details

All couple names, parents' names, dates, Muhurtham timings, venue address, Google Maps link, ceremony schedule, photo gallery items, and WhatsApp share URL live in **one place** at the top of `script.js` inside `WEDDING_CONFIG`.

Open `script.js` and update the placeholder values:

1. **Couple & Parents:**
   - `brideName`, `groomName`
   - `brideParents`, `groomParents`
2. **Wedding Date & Muhurtham:**
   - `weddingDateDisplay` (e.g., `"Sunday, 14 February 2027"`)
   - `weddingDay` (e.g., `"Sunday"`)
   - `muhurthamTime` (e.g., `"10:30 AM – 11:45 AM"`)
   - `countdownTargetISO` in ISO-8601 format (e.g., `"2027-02-14T10:30:00+05:30"`)
     - *Note:* When the wedding day arrives, the timer automatically displays **"Today is our special day!"**. Once the day passes, it displays **"Thank you for celebrating with us!"**.
3. **Venue & Google Maps:**
   - `venueName`, `venueAddress`, `venueCityState`
   - `googleMapsQuery`: Enter the exact venue name & address (or `"latitude,longitude"`). This powers both the embedded map preview and the **GET DIRECTIONS** button.
   - `googleMapsUrl` *(optional)*: Paste a direct Google Maps share link if you prefer a specific pin URL; otherwise leave `""` to auto-generate it from `googleMapsQuery`.
4. **Wedding Events (`WEDDING_CONFIG.events`):**
   - Includes **Haldi Ceremony**, **Mehendi Ceremony**, **Sangeet Ceremony**, **Wedding Ceremony**, and **Reception**.
   - Fill in `date`, `time`, and `venue` for the ceremonies you are hosting.
   - To hide an event you are not hosting, set `enabled: false` (or leave `date`, `time`, and `venue` as `""`). Only events with details are displayed.
5. **Website URL for WhatsApp Sharing:**
   - Update `websiteUrl` with your live Netlify URL (e.g., `"https://your-wedding.netlify.app"`), or set `websiteUrl: ""` to automatically use the current page URL once deployed.
   - *(Tip for WhatsApp link thumbnails)*: In `index.html`, you can also update `<meta property="og:image" content="https://your-wedding.netlify.app/assets/photos/hero-image.jpg">` after deploying so WhatsApp shows a rich preview image.

---

## 2. Replacing Placeholder Photographs

The images currently inside `assets/photos/` are placeholder visuals so you can preview the complete layout immediately.

To add your real photographs:
1. Prepare your photographs in `.jpg` (recommended width `1200px–1600px`, compressed under `500 KB` each for fast loading on mobile data).
2. Replace the files in `assets/photos/` keeping the same filenames (`hero-image.jpg`, `couple-1.jpg`, `couple-2.jpg`, `engagement.jpg`, `family.jpg`, `venue.jpg`), **or** add new filenames and update the `gallery` array in `script.js`:
   ```js
   gallery: [
     {
       src: 'assets/photos/your-photo.jpg',
       alt: 'Description of the photograph',
       category: 'Pre-Wedding',
       caption: 'Our Favorite Moment'
     }
   ]
   ```

---

## 3. Adding Background Music (`assets/audio/wedding-music.mp3`)

`assets/audio/wedding-music.mp3` currently contains a valid silent placeholder track so the Play/Pause button works without browser errors.

To add real traditional Indian wedding music (such as instrumental Shehnai, Sitar, or Flute):
1. Obtain a licensed or royalty-free `.mp3` audio track (for example from YouTube Audio Library, Pixabay Music, or a licensed track you own).
2. Rename the file to `wedding-music.mp3` and place it in `assets/audio/wedding-music.mp3` (overwriting the placeholder).
3. Keep the file size reasonable (ideally under `3–5 MB`) so mobile guests on cellular networks can stream it smoothly.
4. Music **never autoplays** on page load—guests control playback anytime using the floating **Play Music / Pause Music** button.

---

## 4. Local Preview & Testing Instructions

You can preview the website locally before publishing:

### Option A: Using Python (No extra tools needed)
1. Open a terminal inside the `wedding-invitation` folder.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and visit `http://localhost:8000`.

### Option B: Using VS Code Live Server
1. Open the `wedding-invitation` folder in Visual Studio Code.
2. Install/open the **Live Server** extension and click **Go Live** on `index.html`.

### Option C: Direct File Open
Double-click `index.html` to open it in Chrome, Edge, or Safari (note: running via a local server as in Option A/B ensures the embedded map and relative assets behave identically to Netlify).

---

## 5. Free Public Deployment on Netlify (Netlify Drop)

Netlify hosts static websites for free with HTTPS enabled, making the link ideal for sharing on WhatsApp.

### Deploy in 2 Minutes with Netlify Drop
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) (sign in or create a free Netlify account if prompted).
2. Drag and drop the entire **`wedding-invitation`** folder onto the Netlify Drop zone.
3. Wait a few seconds while Netlify uploads and publishes your site.
4. Netlify will immediately give you a public HTTPS URL (for example, `https://random-name-12345.netlify.app`).
5. *(Optional)* In your Netlify dashboard under **Domain management** → **Options** → **Edit site name**, customize the subdomain (for example, `https://ananya-rohan-wedding.netlify.app`).
6. Update `websiteUrl` in `script.js` (and `og:image` in `index.html`) with your new Netlify URL so WhatsApp sharing includes your public link.

### Updating Your Deployed Website After Making Changes
1. Edit `script.js`, `index.html`, `style.css`, or swap photos/audio inside your local `wedding-invitation` folder.
2. Open your site in the Netlify dashboard and click the **Deploys** tab.
3. Drag and drop the updated **`wedding-invitation`** folder onto the **"Need to update your site? Drag and drop your site output folder here"** area.
4. Your live public URL updates automatically within seconds—no need to resend a new link to guests!

---

## Pre-Share Quality Checklist

- [ ] Replaced all `[Placeholder]` values in `script.js` (`WEDDING_CONFIG`).
- [ ] Updated `countdownTargetISO` to your exact wedding date and Muhurtham time.
- [ ] Verified the **GET DIRECTIONS** button opens the exact venue on Google Maps.
- [ ] Replaced placeholder photos in `assets/photos/` and verified gallery + lightbox.
- [ ] Replaced `assets/audio/wedding-music.mp3` with your licensed wedding track.
- [ ] Updated `websiteUrl` in `script.js` with your live Netlify URL and tested **Share on WhatsApp**.
- [ ] Tested layout on mobile, tablet, and desktop screens.
