ORELQUMI TECHNOLOGIES — COMPANY HOMEPAGE UPDATE

This is an ORIGINAL company-focused homepage, not an individual portfolio.
Brand: Orelqumi Technologies only. No other company or person names are used as the site owner.

EDITABLE CONTENT
public/assets/orelqumi-site-data.js (Cloudflare)
assets/orelqumi-site-data.js (GitHub)

VERIFIED BUSINESS CONTACTS
Email, phone, WhatsApp and social profiles remain blank until verified.
Never put secrets or Paystack credentials in the public data file.
After confirming official contact details, edit the data file, not the CRM database.

GITHUB
Uses public GitHub API for user orelqumi. Data is network-dependent.
Contribution graph is an external public GitHub image and may be unavailable.
Portfolio cards are illustrative concepts, NOT invented client projects.
Performance criteria are targets, NOT scores.
Prices are indicative from the existing Orelqumi site.

CRM
Existing contact and quote pages are retained, as is the Cloudflare CRM endpoint.
No database migration is needed for this HOMEPAGE upgrade; do not rerun prior SQL.
The new homepage enquiry form uses the existing public-enquiry endpoint and saves to CRM.

DEPLOYMENT
For Cloudflare, open the folder containing public/ and functions/ and run:
 wrangler pages deploy public --project-name orelqum --branch main
For GitHub Pages, upload the contents of the GitHub ROOT package to the main branch root.
The Cloudflare project runs the backend and the GitHub Pages project is static.

QA
Test mobile menu, Github fallback, project filter, enquiry form, quote links and CRM account after deployment.
