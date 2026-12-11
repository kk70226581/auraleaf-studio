# Auraleaf Studio

An independent MERN homepage prototype for management review. The catalogue contains six verified services and six projects. The frontend uses the studio’s original artwork and self-hosted typefaces. See [the brand review](BRAND.md) for source material.

## Run locally

Install Node.js 22.12 or later. From this folder run the following commands.

```sh
npm ci
npm run dev
```

Open http://localhost:5173 for the homepage and http://localhost:5000/api/health for API status. Vite proxies local API requests to port 5000. Both applications run with an empty database configuration. Offline catalogue reads use the verified records in `shared/catalog.json`.

For the production build run `npm run build`. Vite writes the frontend and prerendered homepage to `dist/`. Run `npm start` for Express and `npm run preview -w frontend` in another terminal for the production frontend at http://localhost:4173.

## Test enquiries

Copy `backend/.env.example` to `backend/.env` for a local environment override. Set `MONGODB_TEST_URI` only to a separate Atlas test cluster with a database user scoped to `auraleaf_prototype_test`. Include that database name in the URI path. Allow the API host’s IP in Atlas. Then run `npm run seed -w backend` and restart Express. The seed upserts catalog records by slug.

A stored test enquiry receives HTTP 201. A valid submission without storage receives HTTP 503 and the form retains the draft. The application sends no email. Frontend environment values are public at build time. Keep the Atlas connection string in the backend environment.

## REST endpoints

| Method | Endpoint | Response |
|---|---|---|
| GET | /api/health | API and storage status |
| GET | /api/services | Active services in display order |
| GET | /api/projects | Project catalogue |
| GET | /api/projects/:slug | One project or 404 |
| GET | /api/testimonials | Published testimonials |
| POST | /api/enquiries | Validate and save a test enquiry |

Submit JSON with `name`, `email`, `service` (slug or title), and `message`. Optional fields are `phone` and `budget`. Keep the `website` honeypot empty. Invalid fields return 422 and clients exceeding the enquiry limit receive 429.

## Management review

Open the [desktop screenshot](review/desktop.png) or [mobile screenshot](review/mobile.png). Chrome browser checks covered 320, 375, 390, 768, 1024, 1440 and 1920 pixels, original image loading, the featured-work controls, portfolio filtering, the project dialog, FAQ, mobile navigation and service-to-enquiry selection. Offline submission and validation were exercised. Testing a durable write and a database-backed seed requires an Atlas test connection.

| Local production build, Lighthouse 13.8 | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Mobile | 93 | 100 | 100 | 66 |
| Desktop | 98 | 100 | 100 | 66 |

Scores are single local lab runs. The preview explicitly requests no indexing. Measurements are saved in [mobile results](review/lighthouse-mobile.json) and [desktop results](review/lighthouse-desktop.json).

## Hosting

For independent GitHub, frontend, Express and Atlas setup, domain choices, renewal estimates and DNS instructions, see [DOMAIN_HOSTING.md](DOMAIN_HOSTING.md). A standalone static preview displays the verified catalogue and requires a separately deployed API and test database for enquiry storage. Set `VITE_API_BASE_URL` before building and `CLIENT_ORIGINS` on the API host.
