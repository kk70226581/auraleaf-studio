# Auraleaf Studio

An editorial redesign of the existing MERN site, developed on `redesign/editorial-studio`. Selected Work follows the opening section and links to eight projects under All Work. The birthday invitation uses an original studio sample. The client version and Jewellery Craftsmanship are still pending. Each project and service has a direct URL. The [brand review](BRAND.md) identifies the studio’s content and imagery.

## Preview features

The opening gallery cycles through five projects every 5.2 seconds. It supports swipes, arrow keys, previous and next controls, and pause. Reduced motion starts it paused. Run `node frontend/scripts/check-carousel.mjs` against the local preview on port 4173 to test the gallery in Chromium and WebKit.

Studio concepts pairs two art studies with colour palettes and an invitation film. Visitors can search the portfolio and save projects in their browser. The enquiry links let visitors include saved titles in a WhatsApp or email draft. No enquiry is sent automatically.

## Run the prototype

Use Node.js 22.12 or later. Install dependencies and run both development servers from the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. Vite proxies the API to port 5000. To run the built application with Express, stop the development servers and run the following.

```sh
npm run build
npm start
```

The built website and API share http://127.0.0.1:5000. Set `PORT` to use another port. The review instance uses port 4317. Development binds to loopback by default. `HOST` controls the bind address.

## Enquiries

The frontend offers WhatsApp, email and phone contact. The private preview has no live Gmail or Google Sheets integration. It keeps the enquiry form hidden and passes project or service context into WhatsApp. No message is sent automatically.

The existing backend is separate from the preview. Its enquiry endpoint validates incoming submissions. A successful write returns HTTP 201. The enquiry endpoint accepts a name, email, service slug or title and project description, plus optional phone and budget. Invalid fields return HTTP 422. The endpoint includes a request-size limit, honeypot, origin policy and rate limit.

- Local development without a MongoDB URI saves one private JSON record per enquiry under `backend/.local/enquiries/`. This directory is outside the static site and excluded from Git. `AURALEAF_INBOX_DIR` overrides its location.
- For MongoDB, copy `backend/.env.example` to `backend/.env`, set `MONGODB_TEST_URI` to a dedicated `auraleaf_prototype_test` database, run `npm run seed -w backend` and restart Express. The seed updates catalogue records by slug and preserves existing enquiries.
- Production mode requires MongoDB for submissions. An unavailable configured database returns HTTP 503. The form stores enquiries only. Direct email, phone, WhatsApp and social links remain available separately.

`GET /api/health` identifies the storage mode. Catalogue routes are `/api/services`, `/api/projects`, `/api/projects/:slug` and `/api/testimonials`. Submit an enquiry to `POST /api/enquiries`.

## Rendering and deployment settings

The build prerenders the homepage, studio, portfolio, services, contact, eight project pages, eight service pages and a dedicated 404. Express serves compressed responses and immutable fingerprinted assets. Project films load on demand. The site bundles images, MP4 files, posters and fonts locally. The production frontend uses the bundled catalogue unless VITE_API_BASE_URL is set. Set it to /api for a same-origin API.

Set `VITE_SITE_URL` to the intended origin at build time to create absolute canonical and Open Graph URLs, an indexable robots file and sitemap. With no origin, the build uses private-preview indexing settings. The local SEO audit used `http://127.0.0.1:4317` as its build origin.

For a separate frontend and API, configure `VITE_API_BASE_URL` before building and `CLIENT_ORIGINS` on the server. Keep database credentials on the server.

## Review

After building, run `node frontend/scripts/check-preview.mjs` from the repository root with Chrome installed. The check uses mobile emulation, plays each local film and intercepts the WhatsApp handoff without sending a message. Pass the path to a portable preview’s `index.html` to check that copy instead. With Playwright WebKit installed and the preview running on port 4173, run `node frontend/scripts/check-iphone.mjs` to test the iPhone 13 browser profile. Check native calling and the WhatsApp recipient on a physical iPhone before publication.

[Desktop](review/december-16/modern-1440.jpg) · [Mobile](review/december-16/modern-390.jpg) · [Selected Work](review/december-16/work-1440.jpg) · [Film viewer](review/december-16/cinema.jpg) · [Enquiries](review/december-16/end-390.jpg)

Earlier local Chrome checks covered viewport widths from 320 to 1920 pixels, all 19 pages, mobile navigation, project search and filtering, keyboard image previews, film playback, service preselection, form validation and failure recovery, the studio guide, FAQs and HTTP 404s. A separate local MongoDB instance was seeded and a submitted enquiry was read back from its collection. The no-credentials local inbox was also exercised.

The earlier homepage Lighthouse measurements are recorded in [mobile results](review/lighthouse-mobile.json) and [desktop results](review/lighthouse-desktop.json).

## Service enquiries

The Services page filters eight services by discipline. Each service has four illustrated options with practical examples, a suggested combination, an editable brief and a three-stage process diagram. The examples in `serviceStories.js` follow the option order in `serviceGuides.js`. Six service pages have swipeable galleries that advance every seven seconds. The illustrated options rotate every nine seconds until someone chooses an item. Reduced motion starts both controls paused. The contact page resolves selected option indices against the service guide to build WhatsApp and email drafts. The website mockup and workflow demonstration do not send data. Run `node frontend/scripts/check-preview.mjs` after a build to check all eight enquiry paths in mobile Chrome emulation.

## Studio and navigation

The Studio page includes a four-image moodboard, founder profile, interactive invitation comparison, film player, process and FAQs. Site search runs in the browser and opens from the header, mobile menu, footer or Ctrl/Cmd + K. Footer contact buttons select the text for manual copying if the browser blocks clipboard access.

The menu keeps direct links to All Work and Services beside separate buttons for their quick links. Desktop shows project thumbnails and live service previews. The mobile menu expands one group at a time. Run `node frontend/scripts/check-navigation.mjs` against the local preview on port 4173 to test touch and keyboard access in Chrome and WebKit.

## Animated process diagram

The visible process rotates every five seconds. Visitors can pause, resume or select a step. The gold progress ring shares the animation clock with the automatic transition. Playback pauses offscreen and in background tabs. Reduced motion starts the diagram in manual mode.

## Film Room

The homepage Film Room at /#films opens featured films in the shared player. The poster links open each film directly. Project names lead to the full gallery, and hearts save the associated project on this device. The former /#concepts bookmark still reaches this section.
