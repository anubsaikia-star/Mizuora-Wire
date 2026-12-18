# Mizuora Wire

Static site. No build step.

## Add a post
Open `posts.json` and add an object at the top:

    {"id":"unique-slug","date":"2026-11-10","tag":"Jorhat1823","title":"...","excerpt":"One line.","content":"Paragraph one.\n\n## Heading\n\nParagraph two.","image":"","link":""}

- `tag`: Jorhat1823, StreetCab, Mizuora or Personal.
- `id`: lowercase slug, unique. The post URL is `post.html?id=<id>`.
- `image`: optional path or full URL. `link`: optional external button.
- Optional, for SEO: add the post to `rss.xml` and `sitemap.xml`.


