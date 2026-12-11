# Domain and hosting for Auraleaf Studio

**Management review can run for ₹0** using a provider subdomain, free static hosting, a free Express instance and a separate Atlas Free cluster within their quotas. A custom domain and a business mailbox can wait for launch approval. Prices below were checked on 11 December 2026. [Render free hosting](https://render.com/docs/free) · [Atlas pricing](https://www.mongodb.com/pricing)

## Domain and email

Try **auraleafstudio.com** first for an audience across countries. **auraleafstudio.in** signals the studio’s Indian roots and costs less to renew at the sampled registrar. **studioauraleaf.com** follows the order of the studio’s existing Gmail address and gives management a second choice. These are candidate names. Check live availability, premium-name pricing and ownership before ordering.

| Single-year registration | First year | Annual renewal | Price source |
| --- | ---: | ---: | --- |
| BigRock .com | ₹749 | ₹1,479 | [One-year pricing table](https://www.bigrock.in/tld/com-domain) |
| BigRock .in | ₹549 | ₹899 | [One-year pricing table](https://www.bigrock.in/tld/in-domain) |
| Hostinger .com | ₹1,998 | ₹2,998 | [12-month registration guide](https://www.hostinger.com/in/tutorials/how-to-buy-a-domain-name/) |
| Hostinger .in | ₹549 | ₹899 | [12-month registration guide](https://www.hostinger.com/in/tutorials/how-to-buy-a-domain-name/) |

The ₹1 offers can require three years of registration. Compare the complete cart, including renewal, tax and optional add-ons. The estimates below use the published BigRock single-year table. [BigRock .com terms](https://www.bigrock.in/tld/com-domain) · [BigRock .in terms](https://www.bigrock.in/tld/in-domain)

For one address such as `hello@auraleafstudio.in`, Zoho Mail Lite lists 5 GB at ₹59 per user per month billed annually, or ₹708 per year. Google Workspace Business Starter is another option if the team also needs shared documents and meetings. Confirm its regional price and billing commitment at checkout. The review form needs no mailbox. [Zoho India pricing](https://www.zoho.com/mail/zohomail-pricing.html?src=zmail) · [Google Workspace pricing](https://workspace.google.com/intl/en_in/pricing.html)

## Hosting choices

| Component | Management preview | Alternative or upgrade |
| --- | --- | --- |
| React frontend | Render Static Site includes a free HTTPS address and can share a GitHub connection with the API. [Render](https://render.com/docs/free) | Cloudflare Pages can build the same repository and serve the same `dist` folder at a `pages.dev` address. [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) |
| Express API | Render Free shares 750 instance hours per workspace per month. After 15 minutes idle it sleeps, so open the health URL shortly before a review. [Render free limits](https://render.com/docs/free) | Railway can run Node services. Its Pro plan starts at US$20 per month with usage billing above the included credit. [Railway plans](https://docs.railway.com/pricing/plans) |
| MongoDB Atlas | Free includes 512 MB, enough to test enquiry storage while the artwork stays on the static host. [Atlas pricing](https://www.mongodb.com/pricing) | Flex adds 5 GB and usage billing up to US$30 per month. Estimate production requirements separately using traffic, backup and recovery needs. [Atlas pricing](https://www.mongodb.com/pricing) |

### Annual budget in INR

| Scenario | First year | Renewal year |
| --- | ---: | ---: |
| Provider subdomains, free hosting and database, no paid mailbox | ₹0 | ₹0 |
| Same hosting, one .in domain and one Zoho mailbox | ₹1,257 | ₹1,607 |
| Same hosting, one .com domain and one Zoho mailbox | ₹1,457 | ₹2,187 |

Totals assume one standard registration, unchanged renewal and mailbox rates, and usage inside the free allowances. Taxes, premium registrations, optional supplements and paid compute are excluded. [BigRock .com](https://www.bigrock.in/tld/com-domain) · [BigRock .in](https://www.bigrock.in/tld/in-domain) · [Zoho Mail](https://www.zoho.com/mail/zohomail-pricing.html?src=zmail)

## Deploy the full preview

1. **Create an independent repository.** In the studio’s GitHub account, create an empty private repository such as `auraleaf-studio-prototype`. Put this project’s root `package.json`, lockfile, `shared/`, `frontend/` and `backend/` at the repository root. Commit the example environment files. Keep credentials in local ignored files and each provider’s secret settings. Push the review branch and grant Render access to this repository.
2. **Deploy the API.** In Render, create a Node Web Service on Free from the review branch. Leave Root Directory empty so Express can read the shared catalogue. Select Node 22.12+ and enter `npm ci --omit=dev --workspace=backend` as the build command, `npm run start --workspace=backend` as the start command and `/api/health` as the health path. Use Render’s assigned port. Record the resulting HTTPS origin.
3. **Deploy the frontend.** Create a Render Static Site from the same repository root. Use Node 22.12+, build with `npm ci --include=dev && npm run build`, and publish `dist`. Add a build-time `VITE_API_BASE_URL` containing the full HTTPS API origin followed by `/api`. Add a SPA rewrite from `/*` to `/index.html`. Cloudflare Pages can use the same root, frontend variable and output directory. [Render static sites](https://render.com/docs/static-sites) · [Cloudflare Pages deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
4. **Connect the origins.** Set backend `CLIENT_ORIGINS` to the exact HTTPS frontend origin with no trailing slash. For rate limiting, set `TRUST_PROXY_HOPS` to the number of trusted proxy hops for that deployment. Check with the host if additional proxies are in front of Express. Redeploy the API. Rebuild the frontend after any change to a `VITE_` value.
5. **Enable test storage when required.** In a new Atlas project, create a Free cluster and a database user with read/write permission scoped to `auraleaf_prototype_test`. Copy the Render service’s outbound ranges from **Connect → Outbound** to the Atlas IP access list. In Render’s backend secrets set `MONGODB_TEST_URI` to the Atlas connection string with the database path `/auraleaf_prototype_test` before its query string. Deploy again. [Render outbound ranges](https://render.com/docs/outbound-ip-addresses) · [Atlas IP access list](https://www.mongodb.com/docs/atlas/security/add-ip-address-to-list/)
6. **Seed the catalogue.** On an authorised workstation, set the same test URI in `backend/.env`, temporarily allow that workstation’s IP in Atlas, run `npm ci` and `npm run seed --workspace=backend` from the repository root, then remove the temporary IP entry. Use the seed script after deploying a fresh test database so the connected API has portfolio and service records.
7. **Review end to end.** Open the assigned static site URL, filter a project, open its preview and follow a service enquiry link. Check the API health response, submit a clearly fictional enquiry, then confirm one matching record in the test database. With the test URI empty the site should still display its catalogue and the form should explain that storage is unavailable. Keep the prototype’s indexing directives in place for management review.

## DNS and certificates after approval

The provider-generated HTTPS domains cover the review. When a branded address is approved, add the new hostname in the hosting dashboard first, then add the registrar DNS records shown there. For a subdomain such as `review`, use the provider’s specified CNAME target. Use the provider’s apex instructions for a root domain. Wait for domain verification and automatic TLS issuance, then open the HTTPS address and update the frontend API URL and backend allowed origins. [Render custom domains and TLS](https://render.com/docs/custom-domains) · [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

For a separately approved business mailbox, verify domain ownership and add the mail provider’s MX, SPF and DKIM records. Set up DMARC reporting after confirming that the authorised senders authenticate. Keep the marketing site and enquiry preview independent of mailbox credentials. [Zoho domain setup](https://www.zoho.com/mail/help/adminconsole/add-domains.html)
