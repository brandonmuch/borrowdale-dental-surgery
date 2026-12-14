# Borrowdale Dental Surgery

Next.js website deployed to Cloudflare Workers using OpenNext.

## Cloudflare Workers Builds settings

Configure the production build with:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

The package `build` script runs `opennextjs-cloudflare build`, which creates the `.open-next` output required by the deploy step.

Do not leave the Cloudflare Build command blank. The deploy command expects the OpenNext build output to exist.

## Local commands

- `npm run dev` starts the Next.js development server.
- `npm run build` creates the OpenNext Cloudflare build.
- `npm run preview` builds and previews the Worker locally.
- `npm run deploy` builds and deploys using the OpenNext CLI.
