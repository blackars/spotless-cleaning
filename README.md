# Spotless Solution Cleaning Website

Professional cleaning service website for Spotless Solution Cleaning in Kansas City, MO.

## Features

- 🏠 **Main Website** - Full service showcase with contact form
- 🌐 **Bilingual** - English (default) + Spanish (/es/)
- 📱 **Landing Pages** - 3 campaign pages for social media ads:
  - `/airbnb-cleaning` - For Airbnb hosts
  - `/deep-cleaning` - Deep cleaning services
  - `/move-out-cleaning` - Move-out cleaning
- 📧 **Email Forwarding** - Via Cloudflare (free)
- 📝 **Contact Forms** - Netlify Forms (free, 100 submissions/month)
- 🚀 **Fast & SEO Optimized** - Static site generation with Astro

## Tech Stack

- **Framework:** [Astro](https://astro.build/)
- **Hosting:** [Netlify](https://www.netlify.com/) (free tier)
- **Email:** [Cloudflare Email Routing](https://www.cloudflare.com/) (free)

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment to Netlify

### Option 1: Git-based deployment (Recommended)

1. Push this project to GitHub/GitLab
2. Log in to [Netlify](https://app.netlify.com/)
3. Click "Add new site" > "Import an existing project"
4. Select your repository
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 2: Manual deployment

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## Cloudflare Email Setup

1. Create a free [Cloudflare](https://www.cloudflare.com/) account
2. Add your domain (spotlesssolutioncleaning.com)
3. Update nameservers at your domain registrar
4. Go to Email > Email Routing
5. Create forwarding rule:
   - `info@spotlesssolutioncleaning.com` → your email
   - `reservas@spotlesssolutioncleaning.com` → your email (optional)

## Custom Domain Setup

1. In Netlify, go to Site settings > Domain management
2. Add custom domain: `spotlesssolutioncleaning.com`
3. Enable HTTPS (automatic via Let's Encrypt)
4. Update DNS at Cloudflare:
   - Type: A, Name: @, Content: 75.2.60.5
   - Type: CNAME, Name: www, Content: [your-site].netlify.app

## Project Structure

```
/
├── public/images/           # Static images (add your photos here)
├── src/
│   ├── components/          # Reusable components
│   ├── layouts/            # Page layouts
│   ├── i18n/               # Translations (en.json, es.json)
│   └── pages/              # Page files
│       ├── index.astro     # Main page (EN)
│       ├── es/             # Spanish pages
│       └── *.astro         # Landing pages
├── netlify.toml            # Netlify configuration
└── dev-diary.md            # Development log
```

## Adding Images

1. Add images to `public/images/`
2. Use descriptive filenames (e.g., `kitchen-cleaning-before.jpg`)
3. Optimize images for web (use tools like [Squoosh](https://squoosh.app/))

## Adding New Pages

1. Create new `.astro` file in `src/pages/`
2. Add Spanish version in `src/pages/es/`
3. Add any new translations to `src/i18n/en.json` and `es.json`

## Support

For questions or issues, check the `dev-diary.md` file for detailed development notes.

## License

© 2025 Spotless Solution Cleaning. All rights reserved.
