// generate.js - run: node generate.js
const fs = require('fs');
const posts = require('./posts.json');

const esc = s => String(s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => new Date(d+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});

function body(md){
  return String(md||'').split(/\n\n+/).map(b => 
    b.startsWith('## ') ? `<h2>${esc(b.slice(3))}</h2>` :
    b.startsWith('- ') ? `<ul>${b.split('\n').map(l=>`<li>${esc(l.slice(2))}</li>`).join('')}</ul>` :
    `<p>${esc(b)}</p>`
  ).join('');
}

function layout(title, desc, content, canonical, schema){
  return `<!DOCTYPE html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} – Mizuora Wire</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="article">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link rel="stylesheet" href="style.css">
</head><body>${content}</body></html>`;
}

// Har post ke liye static page
posts.forEach(p => {
  const url = `https://mizuora.wasmer.app/post-${p.id}.html`;
  const schema = {
    "@context":"https://schema.org",
    "@type":"NewsArticle",
    "headline": p.title,
    "description": p.excerpt,
    "datePublished": p.date,
    "author": {"@type":"Person","name":"Anub Saikia","url":"https://instagram.com/4nuv09"},
    "publisher": {"@type":"Organization","name":"Mizuora Wire","url":"https://mizuora.wasmer.app"}
  };
  const html = layout(p.title, p.excerpt, `
    <main><a href="index.html">All updates</a>
    <span>${esc(p.tag)}</span> <time datetime="${p.date}">${fmt(p.date)}</time>
    <h1>${esc(p.title)}</h1>
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : ''}
    ${body(p.content)}
    </main>`, url, schema);
  fs.writeFileSync(`post-${p.id}.html`, html);
});

// Sitemap
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${posts.map(p=>`<url><loc>https://mizuora.wasmer.app/post-${p.id}.html</loc><lastmod>${p.date}</lastmod></url>`).join('\n')}
</urlset>`;
fs.writeFileSync('sitemap.xml', sitemap);
console.log('Done: '+posts.length+' pages generated');