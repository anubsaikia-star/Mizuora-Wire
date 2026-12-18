(() => {
  const TAGS = ['Jorhat1823', 'StreetCab', 'Mizuora', 'Personal'];
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'});
  const body = md => String(md || '').split(/\n\n+/).map(b => b.startsWith('## ') ? `<h2>${esc(b.slice(3))}</h2>` : `<p>${esc(b)}</p>`).join('');
  const setMeta = (sel, val) => { const el = $(sel); if (el) el.setAttribute('content', val); };

  fetch('posts.json').then(r => r.json()).then(all => {
    const posts = all.slice().sort((a, b) => b.date.localeCompare(a.date));
    if ($('#list')) list(posts);
    if ($('#post')) single(posts);
  }).catch(() => {
    const t = $('#list') || $('#post');
    if (t) t.innerHTML = '<p class="empty">Could not load posts.json. Serve the site over http (not file://).</p>';
  });

  function list(posts) {
    const fixed = document.body.dataset.tag;
    const params = new URLSearchParams(location.search);
    let tag = fixed || (TAGS.includes(params.get('tag')) ? params.get('tag') : 'All');
    let q = '', limit = 10;
    const f = $('#filters');
    if (f) {
      f.innerHTML = ['All', ...TAGS].map(t => `<button type="button" data-f="${t}">${t}</button>`).join('');
      f.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        tag = b.dataset.f; limit = 10;
        history.replaceState(null, '', tag === 'All' ? location.pathname : '?tag=' + tag);
        render();
      });
    }
    $('#q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); limit = 10; render(); });
    $('#more').addEventListener('click', () => { limit += 10; render(); });

    function cardHTML(p, isFeatured) {
      if (isFeatured) {
        return `
        <article class="entry featured">
          <div class="featured-img">
            ${p.image ? `<img class="thumb" src="${esc(p.image)}" alt="" loading="lazy">` : ''}
          </div>
          <div class="featured-body">
            <time class="date" datetime="${esc(p.date)}">${fmt(p.date)}</time>
            <a class="card" href="post.html?id=${encodeURIComponent(p.id)}">
              <span class="tag" data-t="${esc(p.tag)}">${esc(p.tag)}</span>
              <h2>${esc(p.title)}</h2>
              <p>${esc(p.excerpt)}</p>
              <span class="more">Read more</span>
            </a>
          </div>
        </article>`;
      }
      return `
        <div class="entry"><time class="date" datetime="${esc(p.date)}">${fmt(p.date)}</time>
        <a class="card" href="post.html?id=${encodeURIComponent(p.id)}">
          ${p.image ? `<img class="thumb" src="${esc(p.image)}" alt="" loading="lazy">` : ''}
          <span class="tag" data-t="${esc(p.tag)}">${esc(p.tag)}</span>
          <h2>${esc(p.title)}</h2><p>${esc(p.excerpt)}</p><span class="more">Read more</span>
        </a></div>`;
    }

    function render() {
      if (f) f.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f === tag));
      const m = posts.filter(p => (tag === 'All' || p.tag === tag) && (!q || (p.title + ' ' + p.tag + ' ' + p.excerpt).toLowerCase().includes(q)));
      const showFeatured = tag === 'All' && !q;
      $('#list').innerHTML = m.slice(0, limit).map((p, i) => cardHTML(p, showFeatured && i === 0)).join('') || '<p class="empty">No updates match. Try another tag or search.</p>';
      $('#more').hidden = m.length <= limit;
    }
    render();
  }

  function single(posts) {
    const id = new URLSearchParams(location.search).get('id') || location.hash.slice(1);
    const i = posts.findIndex(p => p.id === id), p = posts[i], box = $('#post');
    if (!p) { box.innerHTML = '<p class="empty">Post not found. <a href="index.html">Back to all updates</a></p>'; return; }
    const url = location.origin + '/post.html?id=' + encodeURIComponent(p.id);
    document.title = p.title + ' – Mizuora Wire';
    setMeta('meta[name=description]', p.excerpt); setMeta('[property="og:title"]', p.title);
    setMeta('[property="og:description]', p.excerpt); setMeta('[property="og:url"]', url);
    setMeta('[property="og:type"]', 'article');
    if (p.image) setMeta('[property="og:image"]', new URL(p.image, location.href).href);
    const c = $('link[rel=canonical]'); if (c) c.href = url;
    box.innerHTML = `<a class="back" href="index.html">All updates</a>
      <div class="meta"><span class="tag" data-t="${esc(p.tag)}">${esc(p.tag)}</span><time datetime="${esc(p.date)}">${fmt(p.date)}</time></div>
      <h1>${esc(p.title)}</h1>
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : ''}
      ${body(p.content)}
      ${p.link ? `<a class="ext" href="${esc(p.link)}" rel="noopener" target="_blank">Visit link</a>` : ''}`;
    const n = posts[i - 1], o = posts[i + 1];
    $('#pn').innerHTML = (o ? `<a href="post.html?id=${encodeURIComponent(o.id)}">Older: ${esc(o.title)}</a>` : '<span></span>') +
      (n ? `<a href="post.html?id=${encodeURIComponent(n.id)}" style="text-align:right">Newer: ${esc(n.title)}</a>` : '');
  }
})();