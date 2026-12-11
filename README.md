# Siquijor Island Province — Mystic Folk Healing & Spanish Convent Guide

A multi-page cultural heritage, tourism, and festival guide to Siquijor Island in the Philippines. The site introduces heritage landmarks, local celebrations, folk healing traditions, and practical visitor information.

## Built with

- Astro
- Tailwind CSS v4
- GSAP and ScrollTrigger

## Design direction

The Moonlit Mist palette pairs cool island blues and soft gray-green surfaces with a deep night mode.

## Run locally

Node.js `22.23.4` or newer is required.

```sh
npm install
npm run dev
```

Run the contact form validation tests with `npm test`.

The Vercel adapter does not support `astro preview`. Use `npm run preview` as a background Astro dev server to test the site and contact endpoint locally. Create a production build for Vercel with:

```sh
npm run build
```

## Pages

- `/` — Destination introduction and featured highlights
- `/landmarks` — Six heritage and nature destinations
- `/festivals` — Community celebrations and visitor etiquette
- `/visit` — Travel information and visitor inquiry form

Festival dates, ferry schedules, and office hours can change. Confirm current details with local authorities and transport operators before travel. The visitor inquiry form sends submissions through Resend.

## Deployment

The project uses the Astro Vercel adapter for the server-rendered contact endpoint; the other pages remain statically generated. Deploy by importing the repository into Vercel.

### Configure visitor inquiry email

Create a Resend API key and verify the sender domain at [resend.com/domains](https://resend.com/domains). Set these environment variables in Vercel Project Settings before deploying:

- `RESEND_API_KEY` — Resend API key.
- `CONTACT_TO_EMAIL` — inbox that should receive visitor inquiries.
- `CONTACT_FROM_EMAIL` — sender in `Name <email@verified-domain>` format, using your verified domain.

For local development, copy `.env.example` to `.env` and set the same values. Never commit `.env` or expose these values in client-side code. Without the required values, the form redirects to its error page and does not report a successful send.
