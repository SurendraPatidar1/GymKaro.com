# GymKaro.com Website

A professional, responsive static fitness website built with HTML, CSS, and JavaScript.

## Project Files

- `index.html` - Structure and content
- `styles.css` - Visual design, responsive layout, animations
- `script.js` - Mobile menu, reveal animation, form validation
- `netlify.toml` - Netlify publish and redirect config
- `vercel.json` - Vercel rewrite config

## Local Run

You can run this site in two ways:

1. Directly open `index.html` in a browser.
2. Use a local server (recommended):

```powershell
cd c:\Gym
python -m http.server 5500
```

Then open: `http://localhost:5500`

## Deploy (Recommended: Netlify)

1. Create a GitHub repository and push this folder.
2. Sign in to Netlify.
3. Click "Add new site" -> "Import an existing project".
4. Select your GitHub repository.
5. Netlify reads `netlify.toml` automatically, so no extra build setup is needed.
6. Deploy.

## Connect Custom Domain (GymKaro.com)

After deployment on Netlify:

1. Open Site settings -> Domain management -> Add custom domain.
2. Add `gymkaro.com`.
3. Add `www.gymkaro.com` as an alias/secondary domain.
4. In your domain registrar DNS settings, configure:
   - `A` record for root (`@`) -> `75.2.60.5`
   - `A` record for root (`@`) -> `99.83.190.102`
   - `CNAME` for `www` -> your-site-name.netlify.app
5. Wait for DNS propagation (can take minutes to 24 hours).
6. Enable HTTPS certificate in Netlify (usually automatic).

## Alternative Deploy Options

- Vercel: Import repo and deploy as static site (`vercel.json` is already included).
- GitHub Pages: Enable Pages from `main` branch (root), then map custom domain.
- Cloudflare Pages: Connect repo and deploy without build command.

## Zero-Bug Pre-Deploy Checklist

- Test desktop and mobile layout.
- Confirm menu open/close behavior.
- Confirm back-to-top button appears after scroll and returns smoothly to top.
- Confirm contact form validation and success message.
- Confirm all images load over HTTPS.

## Production Checklist

- Replace demo contact email/address/phone in `index.html`.
- Add real testimonials and trainer photos.
- Integrate backend/API for form submissions (Formspree, Netlify Forms, or custom backend).
- Add analytics (Google Analytics or Plausible).
- Add legal pages (Privacy Policy, Terms).
