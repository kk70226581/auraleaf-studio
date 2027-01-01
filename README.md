# Auraleaf Studio

The homepage introduces Auraleaf’s five service areas before Selected Work. Jewellery House by Harshitah, Harmony Exhibition and The Plant Pantry lead to their full galleries. All nine projects remain available under All Work.

## Preview features

The opening uses Auraleaf’s stationery photograph. Below the service list, Selected Work cycles through three projects every 9.5 seconds while visible. Selecting a project pauses rotation. It supports swipes, arrow keys, previous and next controls, and pause. Reduced motion starts it paused. Run `node frontend/scripts/check-carousel.mjs` against the local preview on port 4173 to test the gallery in Chromium and WebKit.

Visitors can search the portfolio, save projects in their browser and attach their choices to an enquiry. WhatsApp and email open drafts for the visitor to review.

Portfolio filters, search and layout are reflected in the address bar. The project planner at `/plan` carries catalogue selections and a launch window into an editable enquiry, WhatsApp or email. The studio confirms fees and dates after review. Run `node frontend/scripts/check-flow.mjs` against port 4173 to check navigation, brief editing and contact drafts in Chrome and WebKit.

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

### Vercel inbox

Include the root `api/` and `shared/` directories in every Vercel deployment. Both the homepage and `/contact` post to `api/enquiries.js`. A receipt confirms a private write to Vercel Blob. When configured, the function also forwards each brief to the studio address in `shared/contact.json`, with the visitor as Reply-To.

For temporary routing, set the server-only `ENQUIRY_TO` to one authorised mailbox. This leaves public email links unchanged. The Resend test sender only works for the registered account address. To restore studio delivery, set `ENQUIRY_FROM` to an approved sender on a verified domain, remove `ENQUIRY_TO`, redeploy and test both environments.

Set `RESEND_API_KEY` (sending permission only) and `ENQUIRY_FROM` (an approved sender on a verified domain) as server-only Vercel variables for the intended environment, then redeploy. Never put either value in client-side code. Submit one marked test brief and match the first eight characters of its reference to the email subject. A response of `notified: true` indicates provider acceptance. Verify receipt separately in the studio mailbox. If forwarding is unavailable, the form still saves the brief and offers an optional email draft. Check storage for any unforwarded enquiries.

1. In the studio’s Vercel dashboard open **Storage → auraleaf-enquiries**.
2. Open `preview/` for test submissions or `enquiries/` for production. Choose the UTC date folder and open the JSON record for the brief and any selected examples.
3. Restrict storage access to authorised team members. Keep `BLOB_READ_WRITE_TOKEN` server-side and out of Git. Never copy submissions into the site’s public folders.

### Express development server

Local Express uses the same form fields and returns a receipt on HTTP 201. It also accepts legacy requests with a service slug or title and `message`.

- Local development without a MongoDB URI saves one private JSON record per enquiry under `backend/.local/enquiries/`. This directory is outside the static site and excluded from Git. `AURALEAF_INBOX_DIR` overrides its location.
- For MongoDB, copy `backend/.env.example` to `backend/.env`, set `MONGODB_TEST_URI` to a dedicated `auraleaf_prototype_test` database, run `npm run seed -w backend` and restart Express. The seed updates catalogue records by slug and preserves existing enquiries.
- Express production mode requires MongoDB for submissions. An unavailable configured database returns HTTP 503. The form stores enquiries only. Direct email, phone, WhatsApp and social links remain available separately.

`GET /api/health` identifies the storage mode. Catalogue routes are `/api/services`, `/api/projects`, `/api/projects/:slug` and `/api/testimonials`. Submit an enquiry to `POST /api/enquiries`.

## Rendering and deployment settings

The build prerenders the homepage, studio, portfolio, services, contact, ten project pages, nine service pages, films, journal, information pages and a dedicated 404. Express serves compressed responses and immutable fingerprinted assets. Project films load on demand. The site bundles images, MP4 files, posters and fonts locally. The production frontend uses the bundled catalogue unless VITE_API_BASE_URL is set. Set it to /api for a same-origin API.

Set `VITE_SITE_URL` to the intended origin at build time to create absolute canonical and Open Graph URLs, an indexable robots file and sitemap. With no origin, the build uses private-preview indexing settings. The local SEO audit used `http://127.0.0.1:4317` as its build origin.

For a separate frontend and API, configure `VITE_API_BASE_URL` before building and `CLIENT_ORIGINS` on the server. Keep database credentials on the server.

## Review

After building, run `node frontend/scripts/check-preview.mjs` from the repository root with Chrome installed. The check uses mobile emulation, plays each local film and intercepts the WhatsApp handoff without sending a message. Pass the path to a portable preview’s `index.html` to check that copy instead. With Playwright WebKit installed and the preview running on port 4173, run `node frontend/scripts/check-iphone.mjs` to test the iPhone 13 browser profile. Check native calling and the WhatsApp recipient on a physical iPhone before publication.

[Desktop](review/december-16/modern-1440.jpg) · [Mobile](review/december-16/modern-390.jpg) · [Selected Work](review/december-16/work-1440.jpg) · [Film viewer](review/december-16/cinema.jpg) · [Enquiries](review/december-16/end-390.jpg)

Earlier local Chrome checks covered viewport widths from 320 to 1920 pixels, all 19 pages, mobile navigation, project search and filtering, keyboard image previews, film playback, service preselection, form validation and failure recovery, the studio guide, FAQs and HTTP 404s. A separate local MongoDB instance was seeded and a submitted enquiry was read back from its collection. The no-credentials local inbox was also exercised.

The earlier homepage Lighthouse measurements are recorded in [mobile results](review/lighthouse-mobile.json) and [desktop results](review/lighthouse-desktop.json).

## Service enquiries

The five service areas link to related detail pages. Selections from the brief builder travel with the enquiry. The website mockup and workflow demonstration do not send data.

## Studio and navigation

The Studio page includes a studio gallery, collaborative capabilities, a brief founder introduction, process and FAQs. Site search runs in the browser and opens from the header, mobile menu, footer or Ctrl/Cmd + K. Footer contact buttons select the text for manual copying if the browser blocks clipboard access.

The menu keeps direct links to All Work and Services beside separate buttons for their quick links. Desktop shows project thumbnails and live service previews. The mobile menu expands one group at a time. Run `node frontend/scripts/check-navigation.mjs` against the local preview on port 4173 to test touch and keyboard access in Chrome and WebKit.

## Studio process

The homepage, Services and Studio pages share four steps from `shared/catalog.json`. All four are visible without waiting for a transition.

## Film Room

The Film Room at `/films` opens films in the shared player. Older `/#films` and `/#concepts` bookmarks redirect there.
