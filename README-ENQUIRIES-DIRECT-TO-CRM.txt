ORELQUMI DIRECT-TO-CRM ENQUIRY FIX — 19 NOVEMBER 2026

This update connects public Contact, Request a Quote and Academy enrolment forms directly to the existing Cloudflare D1 CRM. No new tables or migrations are required, as the leads table already exists.

DEPLOY CLOUDFLARE FIRST
1. Extract this ZIP. Open the folder containing public, functions and wrangler.json.
2. In File Explorer address bar, type cmd and press Enter.
3. Run: wrangler pages deploy public --project-name orelqum --branch main
4. Open https://orelqum.pages.dev/contact.html and submit one test enquiry.
5. Sign into https://orelqum.pages.dev/dashboard-login.html and open Enquiries & cancellations. Your new test enquiry should appear.

IMPORTANT: For your public GitHub Pages site at https://orelqumi.github.io/orelqum/, the corresponding GitHub root files must also be uploaded. They are in the separate GitHub-ready ZIP provided alongside this package. GitHub Pages can submit to the Cloudflare API without hosting server functions.

SECURITY: The visitor cannot read other enquiries. Public POST endpoint accepts only the two known website origins, validates inputs and consent, checks a hidden honeypot, and rate limits repeat email submissions. Admin-only leads GET/UPDATE operations remain restricted. This basic abuse protection is not a substitute for Cloudflare Turnstile in high-traffic or attack environments.

Existing PAYSTACK_SECRET_KEY, database binding DB -> orelqumi-portal, and administrator accounts are not changed.

The privacy notice has been updated to explain CRM storage, but should be completed with the organisation's actual contact information and retention policies before production use.
