# Mizuora Wire

Static site. No build step.

## Add a post
Open `posts.json` and add an object at the top:

    {"id":"unique-slug","date":"2026-11-10","tag":"Jorhat1823","title":"...","excerpt":"One line.","content":"Paragraph one.\n\n## Heading\n\nParagraph two.","image":"","link":""}

- `tag`: Jorhat1823, StreetCab, Mizuora or Personal.
- `id`: lowercase slug, unique. The post URL is `post.html?id=<id>`.
- `image`: optional path or full URL. `link`: optional external button.
- Optional, for SEO: add the post to `rss.xml` and `sitemap.xml`.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: None. Build command: empty. Output directory: `/`.
4. Deploy, then Custom domains > add `mizuorawire.wasmer.app` and add the CNAME it shows.

Alternative: Pages > Upload assets, then drag in the folder.

## Test locally
`python3 -m http.server 8000` in this folder. Opening files directly (file://) will not load posts.json.
