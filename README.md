# Borrowdale Dental Surgery

A multi-page Next.js website for Borrowdale Dental Surgery in Sam Levy’s Village, Borrowdale, Harare.

## Local development

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

## Cloudflare deployment

The project uses OpenNext for Cloudflare Workers. The generated Worker is configured in `wrangler.jsonc`.

For a local deployment:

```sh
npm run build:cloudflare
npx wrangler deploy
```

For Cloudflare Workers Builds, use:

- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy`

## Site pages

- `/` — Home
- `/about` — About the practice
- `/services` — Dental services
- `/medical-aid` — Medical aid information
- `/contact` — Contact and appointments
- `/privacy-policy` — Website privacy notice

## Content and imagery

Practice contact details, opening hours, medical aid schemes and treatment descriptions are maintained in `components/content.ts`. Approved visual assets are stored in `public/images/`.
