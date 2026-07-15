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
- 📝 **Contact Forms** - Formspree (free, 50 submissions/month)
- 🚀 **Fast & SEO Optimized** - Static site generation with Astro

## Tech Stack

- **Framework:** [Astro](https://astro.build/)
- **Hosting:** [GitHub Pages](https://pages.github.com/) (free)
- **Forms:** [Formspree](https://formspree.io/) (free tier)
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

## Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Setup Steps

1. Create a new repository on GitHub: `spotless-cleaning`
2. Push this code to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/blackars/spotless-cleaning.git
   git push -u origin main
   ```

3. Go to your repository Settings → Pages
4. Under "Source", select "GitHub Actions"
5. The workflow will automatically deploy on every push to `main`

### Your site will be available at:
`https://blackars.github.io/spotless-cleaning/`

## Formspree Setup

The contact form uses Formspree to handle form submissions.

### Configuration Steps

1. Create a free account at [formspree.io](https://formspree.io/)
2. Create a new form and get your Form ID
3. Open `src/components/ContactForm.astro`
4. Find this line:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
5. Replace `YOUR_FORM_ID` with your actual Form ID

### Form Features
- Anti-spam honeypot field
- Custom subject line for emails
- Redirect to thank you page after submission
- All submissions go to your Formspree email

## Cloudflare Email Setup

1. Create a free [Cloudflare](https://www.cloudflare.com/) account
2. Add your domain (spotlesssolutioncleaning.com)
3. Update nameservers at your domain registrar
4. Go to Email > Email Routing
5. Create forwarding rule:
   - `info@spotlesssolutioncleaning.com` → your email
   - `reservas@spotlesssolutioncleaning.com` → your email (optional)

## Project Structure

```
/
├── .github/workflows/       # GitHub Actions
│   └── deploy.yml          # Auto-deploy to GitHub Pages
├── public/images/           # Static images (add your photos here)
├── src/
│   ├── components/          # Reusable components
│   ├── layouts/            # Page layouts
│   ├── i18n/               # Translations (en.json, es.json)
│   └── pages/              # Page files
│       ├── index.astro     # Main page (EN)
│       ├── gracias.astro   # Thank you page
│       ├── es/             # Spanish pages
│       └── *.astro         # Landing pages
├── astro.config.mjs        # Astro configuration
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

## Migrating to Custom Domain

When ready to use your own domain (spotlesssolutioncleaning.com):

1. Update `astro.config.mjs`:
   ```javascript
   site: 'https://spotlesssolutioncleaning.com',
   base: '',
   ```

2. Update `src/components/ContactForm.astro`:
   ```html
   <input type="hidden" name="_next" value="https://spotlesssolutioncleaning.com/gracias.html" />
   ```

3. Update GitHub repository Settings → Pages:
   - Add custom domain: `spotlesssolutioncleaning.com`
   - Enable HTTPS

4. Configure DNS at your domain registrar:
   - Type: A, Name: @, Content: 185.199.108.153
   - Type: A, Name: @, Content: 185.199.109.153
   - Type: A, Name: @, Content: 185.199.110.153
   - Type: A, Name: @, Content: 185.199.111.153
   - Type: CNAME, Name: www, Content: blackars.github.io

## Support

For questions or issues, check the `dev-diary.md` file for detailed development notes.

## License

© 2025 Spotless Solution Cleaning. All rights reserved.
