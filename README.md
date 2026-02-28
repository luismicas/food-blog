# Our Table Abroad

A food & travel photo portfolio — a static website for showcasing restaurant meals from our travels around the world.

## Features

- Filterable photo gallery by city
- Lightbox viewer with keyboard navigation
- Auto-calculated stats (cities, dishes, countries)
- Fully responsive (desktop, tablet, mobile)
- No build tools or dependencies required

## Project Structure

```
food-blog/
├── index.html          # Main page
├── css/style.css       # Styles
├── js/main.js          # Gallery, filters, lightbox
├── images/             # Your food photos go here
└── README.md
```

## Adding Photos

1. Place your image in the `images/` folder
2. Open `index.html` and copy an existing `<div class="photo-card">` block
3. Update the image `src`, `alt` text, `data-city`, dish name, and restaurant info
4. Save — filter buttons and stats update automatically

**Tip:** Resize images to ~1200–1600px wide and compress them with a tool like [Squoosh](https://squoosh.app) for faster page loads.

## Hosting on GitHub Pages

This is a static site so it can be hosted for free on GitHub Pages:

1. Push your code to a GitHub repository
2. Go to **Settings → Pages** in your repository
3. Under **Source**, select your branch (e.g. `main`) and folder `/ (root)`
4. Click **Save**
5. Your site will be live at `https://<username>.github.io/<repo-name>/` within a couple of minutes

Every future push to the branch will automatically update the live site.

### Custom Domain (Optional)

To use a custom domain (e.g. `ourtableabroad.com`):

1. In **Settings → Pages**, enter your domain under **Custom domain**
2. Add a `CNAME` DNS record pointing your domain to `<username>.github.io`
3. Check **Enforce HTTPS** once the certificate is provisioned

See [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for full details.

## Other Hosting Options

Any static hosting service works. Popular free alternatives:

- **[Netlify](https://netlify.com)** — drag-and-drop deploy or connect your repo
- **[Vercel](https://vercel.com)** — auto-deploys from GitHub
- **[Cloudflare Pages](https://pages.cloudflare.com)** — fast global CDN

## Local Development

No build step needed. Just open `index.html` in a browser, or start a local server:

```bash
# Python
python3 -m http.server 8000

# Node.js (if npx is available)
npx serve .
```

Then visit `http://localhost:8000`.
