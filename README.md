# Tejas weds Rutuja

A mobile-first wedding invitation website, built with React, Vite and Framer Motion.

## Run it on your computer

You need Node.js 18 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # live preview at http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

`npm run build:single` makes one self-contained `dist/index.html` that opens with a double-click, for sharing the file without hosting it.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Keep the defaults: build command `npm run build`, output directory `dist`.
4. Click **Deploy**. Every push to the main branch redeploys the site.

Personal links work on the deployed site too: add `?to=Name` to the address (for example `https://your-site.vercel.app/?to=Meera`) and the opening card invites that guest by name.

## Project layout

```
index.html              page shell, title and share description
public/
  favicon.svg
  music/                put the song file here (see Music below)
src/
  data.js               every detail on the site: names, parents, date, venue, schedule, RSVP date, contact
  App.jsx               section order, opening card, scroll progress bar
  main.jsx              entry point
  styles.css            colours, layout, background pattern
  fonts.css             fonts (Great Vibes, Marcellus, Prata, Jost), bundled locally
  ics.js                "Add to calendar" file
  assets/               photos, venue map and background pattern
  components/
    Intro.jsx           the invitation card guests tap Open on
    Story.jsx           save the date, ceremony info, gallery, venue, countdown, dress code, schedule, gift box, footer
    Rsvp.jsx            confirm attendance
    Music.jsx           background music with an on/off button
    Decor.jsx           mandalas, divider, date block
    Motion.jsx          animated text, petals, gold dust, bells
    Reveal.jsx          fade-up on scroll
```

## Changing things

- **Details:** edit `src/data.js`. The contact phone number there is a sample; replace it.
- **Gallery photos:** replace the images in `src/assets/` used by the `photos` list in `src/components/Story.jsx`.
- **Resort photo:** add it to `src/assets/` and set `venue.photo` in `src/data.js` (for example `'venue.jpg'`).
- **Music:** put the song at `public/music/aaj-sajeya.mp3`, or change `music.file` in `src/data.js`. Set `music.start` and `music.end` in seconds to loop just the chorus. Without a song file a soft tanpura drone plays instead. Only use a song you have the right to use on a public site.
- **RSVP:** replies are saved on the guest's phone only. To collect them, connect the form in `src/components/Rsvp.jsx` to a service such as Google Forms, Formspree or a small API.

The animations respect the phone's "reduce motion" setting.

## Credits

- Photos from Unsplash (Unsplash License): marigold and jasmine garlands by Sangram Rakate, hands at the sacred fire and the ceremony plate by One Horizon Productions, diya by Rishabh dev, Kerala temple and lit temple by Dipu Chandran and Adarsh PG, rangoli by Jyoti Singh, marigolds and rose petals by Kruti Mehta, jewellery and silk by Vetrivel Viswanathar, the draped lawn reception by Vidit Goswami.
- Reception appetizers photo from Pexels (Pexels License).
- Venue map: map data © OpenStreetMap contributors (openstreetmap.org/copyright), tinted to match the site.
- The floral linen background, mandalas, bells and other ornaments were drawn for this site.
