# Aetheris Landing

Production-ready dark SaaS landing website for AI messenger automation.

## Features

- Next.js App Router + TypeScript + Tailwind CSS
- Lightweight pseudo-3D hero (CSS gradients, blur, transform/opacity animations)
- Scenario-based demo chat (`/demo`) without real LLM costs
- Lead capture API with validation, anti-spam checks, Telegram + SMTP delivery
- SEO routes: `robots.txt`, `sitemap.xml`, per-page metadata

## Project Structure

```txt
src/
	app/
		(site)/
			page.tsx
			demo/page.tsx
			pricing/page.tsx
			contact/page.tsx
			privacy/page.tsx
			layout.tsx
		api/
			contact/route.ts
			demo-chat/route.ts
		globals.css
		layout.tsx
		robots.ts
		sitemap.ts
	components/
		layout/
		sections/
		demo/
		ui/
	hooks/
	lib/
	types/
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill required values.

## Local Development

```bash
npm install
npm run dev
```

Checks:

```bash
npm run lint
npm run build
```

## Deploy on Small VPS (1 GB RAM)

1. Build standalone output:

```bash
npm ci
npm run build
```

2. Run with Node:

```bash
PORT=3000 npm run start
```

3. Recommended production setup:

- Run behind Nginx reverse proxy
- Enable gzip/brotli in Nginx
- Use PM2 (`pm2 start npm --name flowreply -- start`)
- Configure SSL via Let's Encrypt
- Add 1-2 GB swap file on 1 GB RAM VPS

## Performance Notes

- `next.config.ts` uses `output: "standalone"`
- Only minimal client components are interactive
- No heavy 3D or video backgrounds
- Framer Motion is used sparingly
- Static pages are pre-rendered where possible

