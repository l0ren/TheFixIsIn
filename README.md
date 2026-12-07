# The Fix Is In

*Fix it, don't toss it.* Live at **https://www.thefixisin.tech**

A searchable site of repair write-ups plus a curated library of outside repair links, built to help more people fix things and keep them out of the landfill.

Built with [Astro](https://astro.build) and [Fuse.js](https://www.fusejs.io/). It's a fully static site with no server or database, so it's free to host on GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## Where things live

| What | Where |
| --- | --- |
| Site name, GitHub repo, categories | `src/site.ts` |
| Repair write-ups (one Markdown file each) | `src/content/repairs/*.md` |
| Link library (the outside-links database) | `src/data/links.yaml` |
| Field definitions / validation for both | `src/content.config.ts` |
| Failure categories (failed part + why) | `COMPONENTS` and `MODES` in `src/site.ts` |
| Failure statistics page | `src/pages/stats.astro` (rebuilt automatically from all entries) |
| Photos for write-ups | `src/content/repairs/images/<repair-name>/` → reference as `![alt text](./images/<repair-name>/photo.jpg)`; an italic line right below becomes the caption. Photos are resized and converted to WebP automatically |
| Styles | `src/styles/global.css` |

The build fails with a clear message if an entry is missing a required field or uses an unknown category, so mistakes don't reach the live site.

## Search

Everything is indexed at build time and searched in the browser. The search covers make, model, device type, title, tags, symptom and fix, and tolerates typos. Model numbers match without regard to dashes and spaces (`E3612A` = `e-3612a`). The same index is also published at `/search.json`.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this folder to its `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Under **Settings → Pages → Custom domain**, enter `www.thefixisin.tech` and save. Once DNS is working, tick **Enforce HTTPS**.
4. Set `repo` in `src/site.ts` to `your-username/your-repo` so the "Suggest a link" and "Suggest an edit" buttons point at it.

### DNS for thefixisin.tech

Add these records at your domain registrar (they come from GitHub's custom-domain docs):

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | your-username.github.io |

DNS changes can take up to a day to spread. `public/CNAME` already contains the domain, so every deploy keeps it.

Every push to `main` rebuilds and deploys automatically. The workflow sets the base path for you, so it works at `username.github.io/repo-name/` or on a custom domain.

## Adding entries

- **Repair:** copy any file in `src/content/repairs/` (or the template on the Contribute page) and edit it.
- **Link:** add an entry to `src/data/links.yaml` using the template at the top of that file. Visitors can suggest links with the GitHub issue form.
