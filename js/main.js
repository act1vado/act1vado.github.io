/* Site behaviour. You don't need to edit this file: your content is in js/content.js */
{
  const S = window.SITE || {};
  const V = window.VIDEO_PROJECTS || [];
  const D = window.DESIGN_PROJECTS || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NAME = S.name || 'Activado';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Placeholder artwork: soft gradient "wallpapers" for projects without an image ---------- */
  const PAL = [
    ['#160b2e', '#7b2ff7', '#ff4f8b', '#ffb36b'],
    ['#04142c', '#0a84ff', '#5ee7ff', '#b39bff'],
    ['#250810', '#ff375f', '#ff9f0a', '#ffd60a'],
    ['#06180f', '#30d158', '#64d2ff', '#e0ff8a'],
    ['#170c2c', '#bf5af2', '#ff6fd8', '#7aa7ff'],
    ['#1a0f08', '#ff6b2c', '#ff2d78', '#ffc4a3']
  ];
  let uid = 0;
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
  const n = v => +v.toFixed(1);

  function poster(i) {
    const p = PAL[(i * 2 + Math.floor(i / 6)) % PAL.length];
    const r = rng(i * 7919 + 13);
    const id = 'pg' + (uid++);
    let defs = '', blobs = '';
    for (let k = 0; k < 6; k++) {
      const c = p[1 + (k % 3)];
      defs += `<radialGradient id="${id}b${k}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".55" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
      blobs += `<circle cx="${n(10 + r() * 140)}" cy="${n(5 + r() * 80)}" r="${n(34 + r() * 46)}" fill="url(#${id}b${k})"/>`;
    }
    const y = 30 + r() * 30, t = r() * 30 - 15;
    const wave = (dy, w, o) => `<path d="M-20 ${n(y + dy)} C 30 ${n(y + dy - 34 + t)}, 100 ${n(y + dy + 40 - t)}, 180 ${n(y + dy - 12)}" fill="none" stroke="url(#${id}g)" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
    return `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}` +
      `<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
      `<rect width="160" height="90" fill="${p[0]}"/>${blobs}${wave(0, 14, .35)}${wave(14, 5, .45)}</svg>`;
  }

  /* ---------- 2. Video links: YouTube, Vimeo, mp4 files, anything else ---------- */
  function media(url) {
    if (!url) return null;
    let m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    if (m) return { kind: 'yt', id: m[1], thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return { kind: 'vimeo', id: m[1] };
    if (/\.(mp4|webm|m4v|mov)(\?|#|$)/i.test(url)) return { kind: 'file', src: url };
    return { kind: 'link', src: url };
  }
  // "videoHQ" files are AV1: sharper at the same size, but older iPhones, iPads and Macs can't play them
  const AV1 = document.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.10"') === 'probably';
  // runs fn when a video can't load, after trying the normal file if the AV1 one was the problem
  function onFail(v, fn) {
    v.addEventListener('error', () => {
      const alt = v.dataset.alt;
      if (!alt) { fn(); return; }
      v.removeAttribute('data-alt');
      v.src = alt;
      v.play().catch(() => { /* blocked: the controls stay visible to press play */ });
    });
  }
  function playerHTML(url, art, title, cover = '', hq = '') {
    const m = media(url);
    if (!m) return `${poster(art)}<p class="nolink">Video coming soon.</p>`;
    if (m.kind === 'yt') return `<iframe src="https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1&rel=0&playsinline=1" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    if (m.kind === 'vimeo') return `<iframe src="https://player.vimeo.com/video/${m.id}?autoplay=1&title=0&byline=0&portrait=0" title="${esc(title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    if (m.kind === 'file') return `<video src="${esc(hq && AV1 ? hq : m.src)}"${hq && AV1 ? ` data-alt="${esc(m.src)}"` : ''}${cover ? ` poster="${esc(cover)}"` : ''} controls autoplay playsinline preload="auto"></video>`;
    let host = 'the web';
    try { host = new URL(m.src, location.href).hostname.replace(/^www\./, '') || host; } catch (e) { /* keep default */ }
    return `${poster(art)}<a class="pill golink" href="${esc(m.src)}" target="_blank" rel="noopener">Watch on ${esc(host)}</a>`;
  }
  function imgOrPoster(src, art, alt = '', focus = '') {
    return src ? `<img src="${esc(src)}" alt="${esc(alt)}"${focus ? ` style="object-position:${esc(focus)}"` : ''} loading="lazy" decoding="async" data-art="${art}">` : poster(art);
  }
  // if an image is missing or blocked, draw the placeholder instead
  function fallbacks(root) {
    $$('img[data-art]', root).forEach(img => {
      const swap = () => { const t = document.createElement('template'); t.innerHTML = poster(+img.dataset.art); img.replaceWith(t.content.firstChild); };
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) swap();
      else img.addEventListener('error', swap, { once: true });
    });
  }
  const playIcon = '<span class="playbtn" aria-hidden="true"><svg><use href="#play"/></svg></span>';

  /* ---------- 3. Fill in the site text ---------- */
  document.title = `${NAME} Portfolio`;
  $$('[data-name]').forEach(e => { e.textContent = NAME; });
  $$('[data-role]').forEach(e => { e.textContent = S.role || ''; });
  $$('[data-tagline]').forEach(e => { e.textContent = S.tagline || ''; });
  $$('[data-email]').forEach(e => { e.textContent = S.email || ''; });
  $$('[data-reply]').forEach(e => { if (S.replyNote) e.textContent = S.replyNote; });
  $$('[data-status]').forEach(e => { e.textContent = S.status || ''; e.hidden = !S.status; });
  if (S.logo) $$('img[data-logo]').forEach(e => { e.src = S.logo; });
  if (S.heroImage) $('#heroArt').src = S.heroImage;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- 4. Showreel ---------- */
  const reel = S.reel || {};
  const reelName = reel.title || 'Showreel';
  $('#reelTitle').textContent = reelName;
  $('#heroReelTitle').textContent = reelName;
  $('#reelNotes').textContent = reel.notes || '';
  $('#reelTools').innerHTML = (reel.tools || []).map(t => `<li>${esc(t)}</li>`).join('');
  $$('[data-reel-length]').forEach(e => { e.textContent = reel.length || ''; });
  const heroReelArt = $('#heroReelArt');
  heroReelArt.innerHTML = reel.poster ? `<img src="${esc(reel.poster)}" alt="" data-art="1">` : poster(1);
  fallbacks(heroReelArt);
  const reelBox = $('#reelPlayer');
  function reelCover() {
    reelBox.innerHTML = `${reel.poster ? `<img src="${esc(reel.poster)}" alt="" data-art="0">` : poster(0)}` +
      playIcon + (reel.length ? `<span class="rlen">${esc(reel.length)}</span>` : '') +
      `<button class="reelbtn" type="button" aria-label="Play ${esc(reelName)}"></button>`;
    fallbacks(reelBox);
  }
  // Starts the reel. It runs inside the click, so phones allow it to play with sound.
  function playReel() {
    if (!media(reel.video)) { toast('Showreel coming soon.'); return; }
    if ($('video, iframe', reelBox)) return; // already playing
    reelBox.innerHTML = playerHTML(reel.video, 0, reelName, reel.poster, reel.videoHQ);
    const v = $('video', reelBox);
    if (!v) return;
    onFail(v, () => {
      reelCover();
      toast('The showreel couldn\'t load. Check your connection and try again.');
    });
    const started = v.play();
    if (started && started.catch) started.catch(() => { /* blocked: the controls stay visible to press play */ });
  }
  reelCover();
  reelBox.addEventListener('click', e => { if (e.target.closest('.reelbtn')) playReel(); });
  $$('[data-play-reel]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    playReel();
    reelBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }));

  /* ---------- 5. Filters (segmented control) ---------- */
  function filters(el, list, render) {
    const types = ['All', ...new Set(list.map(p => p.type).filter(Boolean))];
    if (types.length < 3 || list.length < 4) { el.hidden = true; return; } // too few projects to need filters
    el.innerHTML = types.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-t="${esc(t)}">${esc(t)}</button>`).join('');
    el.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      $$('button', el).forEach(c => c.setAttribute('aria-pressed', String(c === b)));
      render(b.dataset.t);
    });
  }

  /* ---------- 6. Video work ---------- */
  const vGrid = $('#videoGrid');
  function renderVideos(type = 'All') {
    const list = V.map((p, i) => ({ p, i })).filter(({ p }) => type === 'All' || p.type === type);
    vGrid.innerHTML = list.length ? list.map(({ p, i }) => {
      const m = media(p.video);
      const meta = [p.client, p.year].filter(Boolean).join(', ');
      return `<button class="card" type="button" data-v="${i}">
        <span class="thumb">${imgOrPoster(p.thumbnail || (m && m.thumb) || '', i + 2)}${playIcon}
          ${p.vertical ? '<span class="vtag">Vertical</span>' : ''}
          ${p.length ? `<span class="dur">${esc(p.length)}</span>` : ''}</span>
        <span class="cbody">${p.type ? `<span class="ctype">${esc(p.type)}</span>` : ''}
          <span class="ctitle">${esc(p.title)}</span>
          ${meta ? `<span class="meta">${esc(meta)}</span>` : ''}</span>
      </button>`;
    }).join('') : '<p class="empty">No video projects yet. Add them in js/content.js.</p>';
    fallbacks(vGrid);
  }
  filters($('#videoFilters'), V, renderVideos);
  renderVideos();
  vGrid.addEventListener('click', e => { const c = e.target.closest('[data-v]'); if (c) openVideo(+c.dataset.v); });

  /* ---------- 7. Design work ---------- */
  const dGrid = $('#designGrid');
  let shownDesign = [];
  function renderDesign(type = 'All') {
    shownDesign = D.map((p, i) => i).filter(i => type === 'All' || D[i].type === type);
    dGrid.innerHTML = shownDesign.length ? shownDesign.map(i => {
      const p = D[i];
      const size = ['big', 'wide', 'tall'].includes(p.size) ? p.size : '';
      return `<button class="tile ${size}" type="button" data-d="${i}">${imgOrPoster(p.image, i + 9, p.title, p.focus)}
        <span class="cap">${p.type ? `<span>${esc(p.type)}</span>` : ''}<b>${esc(p.title)}</b></span></button>`;
    }).join('') : '<p class="empty">No design projects yet. Add them in js/content.js.</p>';
    fallbacks(dGrid);
  }
  filters($('#designFilters'), D, renderDesign);
  renderDesign();
  dGrid.addEventListener('click', e => { const t = e.target.closest('[data-d]'); if (t) openDesign(+t.dataset.d); });

  /* ---------- 8. Pop-up ---------- */
  const modal = $('#modal'), mBody = $('#mBody');
  let lastFocus = null, designOpen = null;
  const fact = (k, v) => v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : '';
  function openModal(html) {
    if (modal.hidden) lastFocus = document.activeElement;
    $$('video', reelBox).forEach(v => v.pause()); // don't play two things at once
    if ($('iframe', reelBox)) reelCover();        // a YouTube or Vimeo reel can't be paused from here, so close it
    mBody.innerHTML = html;
    fallbacks(mBody);
    modal.hidden = false;
    document.body.classList.add('lock');
    $('.x', modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    mBody.innerHTML = '';
    designOpen = null;
    document.body.classList.remove('lock');
    if (lastFocus) lastFocus.focus();
  }
  function openVideo(i) {
    const p = V[i];
    openModal(`<p class="mlabel">${esc(p.type || 'Video')}</p>
      <h3 class="mtitle" id="mTitle">${esc(p.title)}</h3>
      <div class="mmedia${p.vertical ? ' vert' : ''}">${playerHTML(p.video, i + 2, p.title, p.thumbnail, p.videoHQ)}</div>
      <div class="mgrid">
        <div>${p.description ? `<p>${esc(p.description)}</p>` : ''}${p.result ? `<p><b>Result:</b> ${esc(p.result)}</p>` : ''}</div>
        <dl class="facts">${fact('Client', p.client)}${fact('Role', p.role)}${fact('Year', p.year)}${fact('Length', p.length)}${fact('Tools', (p.tools || []).join(', '))}</dl>
      </div>`);
    // if a video file is missing or can't load, show its thumbnail and a note instead of a black box
    const v = $('video', mBody);
    if (v) onFail(v, () => {
      v.parentElement.innerHTML = `${imgOrPoster(p.thumbnail, i + 2)}<p class="nolink">This video couldn't load. Check your connection and try again.</p>`;
      fallbacks(mBody);
    });
  }
  function openDesign(i) {
    const p = D[i];
    designOpen = i;
    const imgs = [p.image, ...(p.gallery || [])].filter(Boolean);
    const pos = shownDesign.indexOf(i);
    openModal(`<p class="mlabel">${esc(p.type || 'Design')}</p>
      <h3 class="mtitle" id="mTitle">${esc(p.title)}</h3>
      <div class="lb">${imgs.length ? imgs.map((s, k) => `<img src="${esc(s)}" alt="${esc(p.title)}${imgs.length > 1 ? `, image ${k + 1}` : ''}" data-art="${i + 9}">`).join('') : `<div class="lbart">${poster(i + 9)}</div>`}</div>
      <div class="mgrid">
        <div>${p.description ? `<p>${esc(p.description)}</p>` : ''}</div>
        <dl class="facts">${fact('Client', p.client)}${fact('Year', p.year)}${fact('Tools', (p.tools || []).join(', '))}</dl>
      </div>
      ${shownDesign.length > 1 ? `<div class="lbnav"><button type="button" data-step="-1" aria-label="Previous piece"><svg aria-hidden="true"><use href="#chev-l"/></svg></button><span>${pos + 1} of ${shownDesign.length}</span><button type="button" data-step="1" aria-label="Next piece"><svg aria-hidden="true"><use href="#chev-r"/></svg></button></div>` : ''}`);
  }
  function stepDesign(d) {
    if (designOpen === null) return;
    const pos = shownDesign.indexOf(designOpen);
    openDesign(shownDesign[(pos + d + shownDesign.length) % shownDesign.length]);
  }
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('.x')) { closeModal(); return; }
    const s = e.target.closest('[data-step]');
    if (s) stepDesign(+s.dataset.step);
  });
  function trapFocus(e, box) {
    const f = $$('button, a[href], input, select, textarea, iframe, video', box).filter(el => !el.hidden);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  // Skip through a playing video from the keyboard: ← → 5 seconds, J L 10 seconds.
  // (When the video itself has focus, the browser's own controls already do this.)
  const SKIP = { ArrowLeft: -5, ArrowRight: 5, j: -10, J: -10, l: 10, L: 10 };
  function skipKeys(e) {
    const step = SKIP[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('input, textarea, select, video'))) return false;
    const v = $('video', modal.hidden ? reelBox : mBody);
    if (!v || !isFinite(v.duration)) return false;
    const r = v.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return false; // only when it's on screen
    v.currentTime = Math.max(0, Math.min(v.duration - 0.25, v.currentTime + step));
    e.preventDefault();
    return true;
  }
  document.addEventListener('keydown', e => {
    if (!passed.hidden) {
      if (e.key === 'Escape') hidePassed();
      if (e.key === 'Tab') trapFocus(e, passed);
      return;
    }
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); return; }
    if (skipKeys(e)) return;
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') stepDesign(1);
    if (e.key === 'ArrowLeft') stepDesign(-1);
    if (e.key === 'Tab') trapFocus(e, modal);
  });

  /* ---------- 9. About: bio, skill rings, tools, services ---------- */
  const about = S.about || {};
  const RING = ['#ff2d55', '#ff9500', '#34c759', '#32ade6', '#af52de', '#5856d6'];
  $('#bio').innerHTML = (about.bio || []).map(t => `<p>${esc(t)}</p>`).join('');
  $('#stats').innerHTML = (about.stats || []).map(([k, v], i) => {
    const pct = Math.max(0, Math.min(100, Math.round(+v || 0)));
    const c = RING[i % RING.length];
    return `<li class="ring"><div class="rdial" role="img" aria-label="${esc(k)}: ${pct} out of 100">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" stroke="${c}" stroke-opacity=".18"/><circle class="rbar" cx="50" cy="50" r="42" stroke="${c}" pathLength="100" data-pct="${pct}"/></svg>
        <output>${pct}</output></div><span>${esc(k)}</span></li>`;
  }).join('');
  $('#tools').innerHTML = (about.tools || []).map(t => `<li>${esc(t)}</li>`).join('');
  $('#services').innerHTML = (about.services || []).map(t => `<li>${esc(t)}</li>`).join('');

  const fillRings = () => $$('.rbar').forEach(b => { b.style.strokeDashoffset = 100 - +b.dataset.pct; });
  if (reduceMotion || !('IntersectionObserver' in window)) fillRings();
  else {
    const ringObserver = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      fillRings();
      ringObserver.disconnect();
    }, { threshold: .3 });
    ringObserver.observe($('#stats'));
  }

  /* ---------- 10. Contact: list, form, sent sheet ---------- */
  // the email has its own row with a Copy button, so this list holds the socials
  const people = (S.socials || []).filter(c => c.handle || c.url);
  const okIcons = ['mail', 'instagram', 'tiktok', 'youtube', 'discord', 'behance', 'x', 'link'];
  $('#contacts').innerHTML = people.map(c => {
    const icon = okIcons.includes(c.icon) ? c.icon : 'link';
    const inner = `<span class="ic ${icon}"><svg aria-hidden="true"><use href="#i-${icon}"/></svg></span><span class="ct"><span class="cname">${esc(c.label)}</span><span class="chandle">${esc(c.handle || '')}</span>${c.url ? '' : '<span class="ccopy">Copy</span>'}</span>`;
    const ext = c.url && !c.url.startsWith('mailto:') ? ' target="_blank" rel="noopener"' : '';
    // no link (Discord names can't be linked): a click copies the name
    return `<li>${c.url ? `<a href="${esc(c.url)}"${ext}>${inner}</a>` : `<button class="row" type="button" data-copy="${esc(c.handle)}">${inner}</button>`}</li>`;
  }).join('');
  $('#footLinks').innerHTML = (S.socials || []).map(c => c.url
    ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)}</a>`
    : `<span>${esc(c.label)}: ${esc(c.handle)}</span>`).join('');

  const fill = (sel, items) => { $(sel).innerHTML = (items || []).map(t => `<option>${esc(t)}</option>`).join(''); };
  fill('#f-type', S.projectTypes);
  fill('#f-budget', S.budgets);

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* try the older way */ }
    const t = document.createElement('textarea');
    t.value = text;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t);
    t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* stays false */ }
    t.remove();
    return ok;
  }
  $$('[data-copy-email]').forEach(b => b.addEventListener('click', async () => {
    toast(await copyText(S.email) ? `Copied ${S.email}` : `Copy didn't work here. The address is ${S.email}`);
  }));
  $('#contacts').addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]');
    if (b) toast(await copyText(b.dataset.copy) ? `Copied ${b.dataset.copy}` : `Copy didn't work here. The name is ${b.dataset.copy}`);
  });

  // How the form sends: formKey = straight to the inbox, email = the visitor's email app, neither = copies the brief for a DM
  const dmTo = people.find(c => c.url);
  const dmNames = people.map(c => `${c.label} (${c.handle || c.url})`).join(' or ');
  const askEmail = !!(S.formKey || S.email); // the visitor's address, to reply to
  $$('[data-mail-only]').forEach(e => { e.hidden = !S.email; });
  $$('[data-reply-field]').forEach(e => { e.hidden = !askEmail; });
  if (S.formKey) {
    $('#hireNote').textContent = 'Goes straight to my inbox, sent through Web3Forms.';
  } else if (!S.email) {
    $('#hireBtn').textContent = 'Copy the brief';
    $('#hireNote').textContent = `Then paste it to me on ${people.map(c => c.label).join(' or ')}.`;
  }

  const passed = $('#passed');
  let passedFocus = null;
  function hidePassed() {
    passed.hidden = true;
    document.body.classList.remove('lock');
    if (passedFocus) passedFocus.focus();
  }
  passed.addEventListener('click', e => { if (e.target === passed || e.target.closest('#doneBtn')) hidePassed(); });

  // Sends the form through Web3Forms. True only if they confirm they took it.
  async function sendBrief(data) {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: stop.signal
      });
      const d = await r.json();
      return r.ok && String(d.success) === 'true';
    } catch (x) {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  let sending = false;
  $('#hire').addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    const form = e.target;
    const f = new FormData(form);
    const get = k => String(f.get(k) || '').trim();
    const err = $('#ferr');
    if (!get('name') || !get('message')) { err.textContent = 'Add your name and a few words about the project.'; return; }
    if (askEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'))) { err.textContent = 'That email doesn\'t look right.'; $('#f-email').focus(); return; }
    err.textContent = '';
    const subject = `New project: ${get('type')} (${get('name')})`;
    const body = [`Hi ${NAME},`, '', `Name: ${get('name')}`, ...(askEmail ? [`Email: ${get('email')}`] : []), `Project: ${get('type')}`, `Budget: ${get('budget')}`, `Deadline: ${get('deadline') || 'Flexible'}`, '', get('message')].join('\n');
    passedFocus = document.activeElement;
    let sent = false;
    if (S.formKey) {
      const btn = $('#hireBtn'), label = btn.textContent;
      sending = true;
      btn.disabled = true;
      btn.textContent = 'Sending...';
      sent = await sendBrief({
        access_key: S.formKey, subject, from_name: `${NAME} portfolio`,
        ...(get('botcheck') ? { botcheck: true } : {}), // only bots fill in the hidden field
        name: get('name'), email: get('email'), project: get('type'), budget: get('budget'),
        deadline: get('deadline') || 'Flexible', message: get('message')
      });
      sending = false;
      btn.disabled = false;
      btn.textContent = label;
    }
    $('#passedText').hidden = true;
    $('#passedGo').hidden = true;
    $('#doneBtn').classList.remove('ghost');
    if (sent) {
      $('#doneH').textContent = 'Brief sent';
      $('#passedNote').textContent = `Thanks, ${get('name')}. I'll reply to ${get('email')}.`;
      form.reset();
    } else if (S.email) {
      try { window.location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; } catch (x) { /* shown below */ }
      $('#passedNote').textContent = `Your email app should open with the brief filled in. Hit send there. If nothing opened, write to ${S.email}.`;
    } else {
      const ok = await copyText(body);
      $('#doneH').textContent = S.formKey ? 'It didn\'t send' : ok ? 'Brief copied' : 'Brief ready';
      $('#passedNote').textContent = `${S.formKey && ok ? 'Your brief is copied, so nothing is lost. ' : ''}${ok ? 'Paste' : 'Copy the text below and send'} it to me on ${dmNames}.`;
      $('#passedText').value = body;
      $('#passedText').hidden = ok;
      if (dmTo) {
        $('#passedGo').href = dmTo.url;
        $('#passedGo').textContent = `Open ${dmTo.label}`;
        $('#passedGo').hidden = false;
        $('#doneBtn').classList.add('ghost');
      }
    }
    passed.hidden = false;
    document.body.classList.add('lock');
    $($('#passedGo').hidden ? '#doneBtn' : '#passedGo').focus();
  });

  /* ---------- 11. Top bar: hairline on scroll, phone menu, current section ---------- */
  const nav = $('#gnav'), menuBtn = $('#menuBtn');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { nav.classList.toggle('scrolled', scrollY > 8); ticking = false; });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const tabs = $$('#navLinks a');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      tabs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['reel', 'video', 'design', 'about', 'contact'].forEach(id => sectionObserver.observe(document.getElementById(id)));
  const heroObserver = new IntersectionObserver(([en]) => { if (en.isIntersecting) tabs.forEach(a => a.classList.remove('on')); }, { rootMargin: '-45% 0px -50% 0px' });
  heroObserver.observe($('#top'));
}
