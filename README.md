# Festiva

**Celebrate Every Moment.**

Festiva is a seasonal celebration web app. Visitors get a daily reflection, a daily challenge, a countdown to the current celebration, and a personalised greeting card creator with downloadable images and shareable links. There are no accounts and no logins.

The theme changes automatically by date (Africa/Lagos time): Christmas, New Year, and a post-season state. The season config also supports other celebrations such as Valentine's, Ramadan and Halloween.

## Features

- Seasonal theme engine with automatic switching by date
- Countdown to the current celebration
- Daily Season Reflection, with an archive, save, copy, share, and image download
- Daily festive challenge, with completion history stored in the browser
- Greeting card creator with templates and tones, PNG download, and unique share links
- Recipient page for opened greeting links
- Saved items stored in the browser (localStorage)
- Private admin analytics dashboard


## Tech stack

- React and Vite
- Tailwind CSS v4 (`@tailwindcss/vite`, no PostCSS)
- Neon PostgreSQL, accessed from server-side code only
- Vercel hosting and serverless functions (`/api`)
- `html-to-image` for card exports
- `react-icons` for interface icons

