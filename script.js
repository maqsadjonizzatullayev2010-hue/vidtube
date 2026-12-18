/* ==========================================================================
   VidTube – YouTube-style demo (vanilla JS)
   1 Data · 2 Helpers/Storage · 3 State · 4 Home grid · 5 Watch view
   6 Comments · 7 Header/Sidebar/Theme · 8 Routing · 9 Init
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA – mock videos (sample MP4s are public Google/Blender test clips)
     ------------------------------------------------------------------------ */
  const BASE = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/';
  const avatar = (name, bg) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&bold=true&size=96`;
  const thumb = seed => `https://picsum.photos/seed/${seed}/640/360`;

  const VIDEOS = [
    {
      id: 'v1', title: 'Build a Responsive Portfolio with Vanilla JavaScript in 30 Minutes',
      channel: 'CodeCraft Academy', avatar: avatar('Code Craft', '1d4ed8'), thumbnail: thumb('vidtube-code1'),
      duration: '9:56', views: 1284500, daysAgo: 12, category: 'Coding', likes: 48200, subs: 1250000,
      src: BASE + 'BigBuckBunny.mp4',
      description: 'Step by step we build a modern portfolio: semantic HTML, a CSS Grid layout, dark mode and smooth animations – no frameworks required.'
    },
    {
      id: 'v2', title: 'Top 10 Indie Games You Need to Play This Winter',
      channel: 'PixelPulse', avatar: avatar('Pixel Pulse', '7c3aed'), thumbnail: thumb('vidtube-game1'),
      duration: '10:53', views: 842100, daysAgo: 20, category: 'Gaming', likes: 31900, subs: 890000,
      src: BASE + 'ElephantsDream.mp4',
      description: 'From cozy farming sims to brutal roguelikes – these are the indie hits we cannot stop playing. Which one is your favourite?'
    },
    {
      id: 'v3', title: 'Guitar Riff of the Day in 15 Seconds',
      channel: 'Sunset Sessions', avatar: avatar('Sunset Sessions', 'ea580c'), thumbnail: thumb('vidtube-music1'),
      duration: '0:15', views: 5200300, daysAgo: 9, category: 'Music', likes: 402000, subs: 2100000, short: true,
      src: BASE + 'ForBiggerBlazes.mp4',
      description: 'A quick, catchy riff you can learn today. Tabs are in the pinned comment.'
    },
    {
      id: 'v4', title: 'Goal of the Week: Unreal Long-Range Strike',
      channel: 'Goal Zone TV', avatar: avatar('Goal Zone', '15803d'), thumbnail: thumb('vidtube-foot1'),
      duration: '0:15', views: 931700, daysAgo: 1, category: 'Football', likes: 61800, subs: 3400000, short: true,
      src: BASE + 'ForBiggerEscapes.mp4',
      description: 'Top-corner perfection. Watch the slow-motion replay from three angles.'
    },
    {
      id: 'v5', title: 'Chill Lo-fi Beats to Code & Relax To',
      channel: 'Lo-Fi Lounge', avatar: avatar('Lo Fi', '0f766e'), thumbnail: thumb('vidtube-music2'),
      duration: '1:00', views: 12840000, daysAgo: 95, category: 'Music', likes: 702000, subs: 5600000,
      src: BASE + 'ForBiggerFun.mp4',
      description: 'Warm, mellow beats for deep focus, studying or late-night coding sessions. Press play and get into the flow.'
    },
    {
      id: 'v6', title: 'Insane 1v4 Clutch in 15 Seconds',
      channel: 'ClutchKing', avatar: avatar('Clutch King', 'be123c'), thumbnail: thumb('vidtube-game2'),
      duration: '0:15', views: 2710400, daysAgo: 3, category: 'Gaming', likes: 188500, subs: 1740000, short: true,
      src: BASE + 'ForBiggerJoyrides.mp4',
      description: 'Last man standing. Ice-cold nerves and a perfectly timed flick.'
    },
    {
      id: 'v7', title: 'The Trading Mistake That Cost Me 20%',
      channel: 'Market Mind', avatar: avatar('Market Mind', '0369a1'), thumbnail: thumb('vidtube-trade1'),
      duration: '0:15', views: 318900, daysAgo: 2, category: 'Trading', likes: 14700, subs: 620000, short: true,
      src: BASE + 'ForBiggerMeltdowns.mp4',
      description: 'A quick lesson about position sizing and why you should never trade without a stop. This is for education only, not financial advice.'
    },
    {
      id: 'v8', title: 'LIVE: 24/7 Gold & Forex Market Watch – Charts, News & Levels',
      channel: 'Market Mind', avatar: avatar('Market Mind', '0369a1'), thumbnail: thumb('vidtube-live1'),
      duration: 'LIVE', views: 18420, daysAgo: 0, category: 'Trading', likes: 2300, subs: 620000, live: true,
      src: BASE + 'Sintel.mp4',
      description: 'Streaming live market commentary with key support and resistance levels. Educational content only – not financial advice.'
    },
    {
      id: 'v9', title: 'LIVE: Full-Stack Coding Marathon – Building an App from Scratch',
      channel: 'CodeCraft Academy', avatar: avatar('Code Craft', '1d4ed8'), thumbnail: thumb('vidtube-live2'),
      duration: 'LIVE', views: 9640, daysAgo: 0, category: 'Coding', likes: 1180, subs: 1250000, live: true,
      src: BASE + 'SubaruOutbackOnStreetAndDirt.mp4',
      description: 'Join the chat while we plan, build and deploy a complete app in one sitting. Bring your questions!'
    },
    {
      id: 'v10', title: 'How to Read Candlestick Charts Like a Pro',
      channel: 'Market Mind', avatar: avatar('Market Mind', '0369a1'), thumbnail: thumb('vidtube-trade2'),
      duration: '12:14', views: 674300, daysAgo: 45, category: 'Trading', likes: 29800, subs: 620000,
      src: BASE + 'TearsOfSteel.mp4',
      description: 'Dojis, engulfing patterns, pin bars and more – learn what price action is really telling you. Educational only; trading involves risk.'
    },
    {
      id: 'v11', title: 'Premier League Tactical Breakdown: Why High Pressing Wins Games',
      channel: 'Tactics Board', avatar: avatar('Tactics Board', '4338ca'), thumbnail: thumb('vidtube-foot2'),
      duration: '9:44', views: 455600, daysAgo: 6, category: 'Football', likes: 22100, subs: 780000,
      src: BASE + 'VolkswagenGTIReview.mp4',
      description: 'We break down pressing triggers, passing lanes and transitions using real match examples.'
    },
    {
      id: 'v12', title: 'Acoustic Sessions: Live in the Studio (Full Set)',
      channel: 'Sunset Sessions', avatar: avatar('Sunset Sessions', 'ea580c'), thumbnail: thumb('vidtube-music3'),
      duration: '9:12', views: 2150900, daysAgo: 150, category: 'Music', likes: 96400, subs: 2100000,
      src: BASE + 'WeAreGoingOnBullrun.mp4',
      description: 'Six songs recorded live in one take. Headphones recommended.'
    },
    {
      id: 'v13', title: 'JavaScript Closures Explained Simply (With Real Examples)',
      channel: 'DevDaily', avatar: avatar('Dev Daily', 'b45309'), thumbnail: thumb('vidtube-code2'),
      duration: '9:49', views: 389200, daysAgo: 5, category: 'Coding', likes: 21400, subs: 410000,
      src: BASE + 'WhatCarCanYouGetForAGrandma.mp4',
      description: 'Closures are not scary! We look at lexical scope, private state and common interview questions.'
    },
    {
      id: 'v14', title: 'CSS Grid vs Flexbox – The Complete Guide for 2026',
      channel: 'CodeCraft Academy', avatar: avatar('Code Craft', '1d4ed8'), thumbnail: thumb('vidtube-code3'),
      duration: '9:56', views: 976800, daysAgo: 70, category: 'Coding', likes: 44100, subs: 1250000,
      src: BASE + 'BigBuckBunny.mp4',
      description: 'When should you use Grid and when Flexbox? Build five real layouts and finally understand both.'
    },
    {
      id: 'v15', title: 'Speedrun World Record Attempt – Live Reactions',
      channel: 'ClutchKing', avatar: avatar('Clutch King', 'be123c'), thumbnail: thumb('vidtube-game3'),
      duration: '10:53', views: 1520000, daysAgo: 30, category: 'Gaming', likes: 87300, subs: 1740000,
      src: BASE + 'ElephantsDream.mp4',
      description: 'Frame-perfect tricks, heartbreaking resets and one amazing final run.'
    }
  ];

  // Mock comments shown under every video (user comments are stored separately)
  const SEED_COMMENTS = [
    { id: 's1', name: 'Alex Morgan', text: 'Super clear explanation – exactly what I was looking for. Thanks!', ago: '2 days ago', color: '2563eb' },
    { id: 's2', name: 'Dilnoza K.', text: 'Subscribed! Would love to see a follow-up video on this topic.', ago: '5 days ago', color: 'db2777' },
    { id: 's3', name: 'Jake_Builds', text: 'Watched it twice already. The pacing is perfect. 🔥', ago: '1 week ago', color: '16a34a' }
  ];

  const NOTIFICATIONS = [
    { who: 'CodeCraft Academy', color: '1d4ed8', text: 'uploaded: CSS Grid vs Flexbox – The Complete Guide', time: '1 hour ago' },
    { who: 'Market Mind', color: '0369a1', text: 'is live: 24/7 Gold & Forex Market Watch', time: '3 hours ago' },
    { who: 'Goal Zone TV', color: '15803d', text: 'uploaded: Goal of the Week', time: 'Yesterday' },
    { who: 'Lo-Fi Lounge', color: '0f766e', text: 'replied to your comment', time: '2 days ago' }
  ];

  const SECTIONS = {
    home:          { title: '',                emptyText: 'No videos found.' },
    shorts:        { title: 'Shorts',          emptyText: 'No short videos found.' },
    subscriptions: { title: 'Subscriptions',   emptyText: 'Subscribe to a channel from any video page and its videos will show up here.' },
    library:       { title: 'Library',         emptyText: 'Videos you like, save or watch will appear here.' },
    history:       { title: 'Watch history',   emptyText: 'Videos you watch will appear here.' },
    later:         { title: 'Watch later',     emptyText: 'Save videos to Watch Later and they will appear here.' },
    liked:         { title: 'Liked videos',    emptyText: 'Videos you like will appear here.' }
  };

  /* ------------------------------------------------------------------------
     2. HELPERS & STORAGE
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const byId = id => VIDEOS.find(v => v.id === id);

  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const VERIFIED_SVG =
    '<svg class="verified" viewBox="0 0 24 24" aria-label="Verified"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>';

  /** 1234 -> "1.2K", 1500000 -> "1.5M" */
  function fmtCount(n) {
    const trim = x => x.replace(/\.0$/, '');
    if (n >= 1e9) return trim((n / 1e9).toFixed(1)) + 'B';
    if (n >= 1e6) return trim((n / 1e6).toFixed(n >= 1e7 ? 0 : 1)) + 'M';
    if (n >= 1e3) return trim((n / 1e3).toFixed(n >= 1e4 ? 0 : 1)) + 'K';
    return String(n);
  }

  /** days -> "3 days ago", "2 months ago" … */
  function fmtDays(d) {
    if (d <= 0) return 'Today';
    if (d === 1) return '1 day ago';
    if (d < 7) return `${d} days ago`;
    if (d < 30) { const w = Math.floor(d / 7); return `${w} week${w > 1 ? 's' : ''} ago`; }
    if (d < 365) { const m = Math.floor(d / 30); return `${m} month${m > 1 ? 's' : ''} ago`; }
    const y = Math.floor(d / 365); return `${y} year${y > 1 ? 's' : ''} ago`;
  }

  /** timestamp (ms) -> "just now", "5 minutes ago" … */
  function fmtAgo(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 45) return 'just now';
    const m = Math.floor(s / 60);
    if (m < 60) return `${Math.max(m, 1)} minute${m > 1 ? 's' : ''} ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
    const d = Math.floor(h / 24);
    return `${d} day${d > 1 ? 's' : ''} ago`;
  }

  const viewsLine = v => v.live
    ? `${fmtCount(v.views)} watching`
    : `${fmtCount(v.views)} views • ${fmtDays(v.daysAgo)}`;

  /** Safe localStorage wrapper (never throws) */
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem('vidtube_' + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('vidtube_' + key, JSON.stringify(value)); } catch { /* storage full / blocked */ }
    }
  };

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ------------------------------------------------------------------------
     3. STATE (persisted pieces are loaded from localStorage)
     ------------------------------------------------------------------------ */
  const state = {
    section: 'home',
    category: 'All',
    query: '',
    currentId: null
  };

  const saved = {
    liked:    store.get('liked', []),      // video ids (newest first)
    disliked: store.get('disliked', []),
    later:    store.get('later', []),
    subs:     store.get('subs', []),       // channel names
    history:  store.get('history', []),
    comments: store.get('comments', {})    // { videoId: [{id,text,ts}] }
  };
  const persist = key => store.set(key, saved[key]);

  /** add/remove an id; returns true when the item is now present */
  function toggleIn(key, value) {
    const list = saved[key];
    const i = list.indexOf(value);
    if (i > -1) list.splice(i, 1); else list.unshift(value);
    persist(key);
    updateCounts();
    return i === -1;
  }

  /* ------------------------------------------------------------------------
     4. HOME GRID
     ------------------------------------------------------------------------ */
  const el = {
    grid: $('#videoGrid'), empty: $('#emptyState'), emptyText: $('#emptyText'),
    sectionTitle: $('#sectionTitle'), homeView: $('#homeView'), watchView: $('#watchView'),
    chipsBar: $('#chipsBar'), chips: $('#chips'),
    searchInput: $('#searchInput'), searchClear: $('#searchClear'),
    player: $('#player'), playerError: $('#playerError')
  };

  /** Videos for the active sidebar section, category chip and search query */
  function getVisibleVideos() {
    const fromIds = ids => ids.map(byId).filter(Boolean);
    let list;
    switch (state.section) {
      case 'shorts':        list = VIDEOS.filter(v => v.short); break;
      case 'subscriptions': list = VIDEOS.filter(v => saved.subs.includes(v.channel)); break;
      case 'history':       list = fromIds(saved.history); break;
      case 'later':         list = fromIds(saved.later); break;
      case 'liked':         list = fromIds(saved.liked); break;
      case 'library':       list = fromIds([...new Set([...saved.later, ...saved.liked, ...saved.history])]); break;
      default:              list = VIDEOS.slice();
    }

    if (state.category === 'Recently uploaded') list = list.filter(v => v.daysAgo <= 7);
    else if (state.category === 'Live')         list = list.filter(v => v.live);
    else if (state.category !== 'All')          list = list.filter(v => v.category === state.category);

    const q = state.query.trim().toLowerCase();
    if (q) list = list.filter(v => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q));

    if (state.category === 'Recently uploaded') list.sort((a, b) => a.daysAgo - b.daysAgo);
    return list;
  }

  function cardHTML(v, i) {
    const badge = v.live
      ? '<span class="duration live">● LIVE</span>'
      : `<span class="duration">${esc(v.duration)}</span>`;
    return `
      <article class="card" data-id="${v.id}" tabindex="0" role="link" aria-label="${esc(v.title)}" style="animation-delay:${Math.min(i, 12) * 30}ms">
        <div class="thumb">
          <img src="${v.thumbnail}" alt="" loading="lazy" />
          ${v.short ? '<span class="short-tag">SHORT</span>' : ''}
          ${badge}
        </div>
        <div class="card-meta">
          <img class="avatar" src="${v.avatar}" alt="" loading="lazy" width="36" height="36" />
          <div class="card-info">
            <h3 class="card-title" title="${esc(v.title)}">${esc(v.title)}</h3>
            <p class="card-channel"><span>${esc(v.channel)}</span>${VERIFIED_SVG}</p>
            <p class="card-stats">${viewsLine(v)}</p>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    const list = getVisibleVideos();
    const meta = SECTIONS[state.section];

    el.sectionTitle.hidden = !meta.title;
    el.sectionTitle.textContent = meta.title;

    el.grid.innerHTML = list.map(cardHTML).join('');
    el.empty.hidden = list.length > 0;

    if (!list.length) {
      const filtered = state.query.trim() || state.category !== 'All';
      el.emptyText.textContent = state.query.trim()
        ? `No results for “${state.query.trim()}”.`
        : filtered && state.section === 'home' ? 'No videos in this category yet.' : meta.emptyText;
    }
  }

  function updateCounts() {
    const set = (k, n) => { const e = $(`[data-count="${k}"]`); if (e) e.textContent = n ? n : ''; };
    set('later', saved.later.length);
    set('liked', saved.liked.length);
    set('subscriptions', saved.subs.length);
  }

  // Open a video from the grid (event delegation)
  el.grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) go('#watch=' + card.dataset.id);
  });
  el.grid.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.card');
      if (card) { e.preventDefault(); go('#watch=' + card.dataset.id); }
    }
  });

  // Category chips
  el.chips.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.category = chip.dataset.cat;
    $$('.chip', el.chips).forEach(c => c.classList.toggle('active', c === chip));
    chip.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    renderGrid();
  });

  /* ------------------------------------------------------------------------
     5. WATCH VIEW
     ------------------------------------------------------------------------ */
  function showWatch(v) {
    state.currentId = v.id;
    el.homeView.hidden = true;
    el.chipsBar.hidden = true;
    el.watchView.hidden = false;
    document.title = `${v.title} – VidTube`;

    // Player
    el.playerError.hidden = true;
    if (el.player.dataset.id !== v.id) {
      el.player.dataset.id = v.id;
      el.player.poster = v.thumbnail;
      el.player.src = v.src;
    }
    const p = el.player.play();
    if (p && p.catch) p.catch(() => { /* autoplay blocked – user can press play */ });

    // Static info
    $('#watchTitle').textContent = v.title;
    $('#wAvatar').src = v.avatar;
    $('#wChannel').textContent = v.channel;
    $('#descText').textContent = `${v.description}\n\n#${v.category.toLowerCase()} #vidtube #demo`;
    $('#descStats').textContent = v.live
      ? `${v.views.toLocaleString()} watching now`
      : `${v.views.toLocaleString()} views • ${fmtDays(v.daysAgo)}`;
    $('#descBox').classList.add('clamped');
    $('#descToggle').textContent = 'Show more';

    // History (most recent first, max 50)
    saved.history = [v.id, ...saved.history.filter(id => id !== v.id)].slice(0, 50);
    persist('history');

    renderActions(v);
    renderUpNext(v);
    renderComments(v.id);
    window.scrollTo({ top: 0 });
  }

  /** Refresh like / dislike / subscribe / watch-later button states */
  function renderActions(v) {
    const liked = saved.liked.includes(v.id);
    const disliked = saved.disliked.includes(v.id);
    const later = saved.later.includes(v.id);
    const subbed = saved.subs.includes(v.channel);

    $('#likeCount').textContent = fmtCount(v.likes + (liked ? 1 : 0));
    $('#likeBtn').setAttribute('aria-pressed', liked);
    $('#dislikeBtn').setAttribute('aria-pressed', disliked);

    $('#laterBtn').setAttribute('aria-pressed', later);
    $('#laterLabel').textContent = later ? 'Saved' : 'Save';

    const sub = $('#subBtn');
    sub.textContent = subbed ? 'Subscribed' : 'Subscribe';
    sub.classList.toggle('subscribed', subbed);
    $('#wSubs').textContent = `${fmtCount(v.subs + (subbed ? 1 : 0))} subscribers`;
  }

  function renderUpNext(current) {
    // Same category first, then everything else
    const others = VIDEOS.filter(v => v.id !== current.id);
    const sorted = [
      ...others.filter(v => v.category === current.category),
      ...others.filter(v => v.category !== current.category)
    ];
    $('#upNext').innerHTML = sorted.map(v => `
      <article class="next-card" data-id="${v.id}" tabindex="0" role="link" aria-label="${esc(v.title)}">
        <div class="next-thumb">
          <img src="${v.thumbnail}" alt="" loading="lazy" />
          <span class="duration${v.live ? ' live' : ''}">${v.live ? '● LIVE' : esc(v.duration)}</span>
        </div>
        <div class="next-info">
          <h3>${esc(v.title)}</h3>
          <p>${esc(v.channel)}</p>
          <p>${viewsLine(v)}</p>
        </div>
      </article>`).join('');
  }

  const upNext = $('#upNext');
  upNext.addEventListener('click', e => {
    const c = e.target.closest('.next-card');
    if (c) go('#watch=' + c.dataset.id);
  });
  upNext.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const c = e.target.closest('.next-card'); if (c) go('#watch=' + c.dataset.id); }
  });

  // Action buttons
  $('#likeBtn').addEventListener('click', () => {
    const v = byId(state.currentId); if (!v) return;
    const nowLiked = toggleIn('liked', v.id);
    if (nowLiked && saved.disliked.includes(v.id)) toggleIn('disliked', v.id);
    renderActions(v);
    if (nowLiked) toast('Added to Liked videos');
  });

  $('#dislikeBtn').addEventListener('click', () => {
    const v = byId(state.currentId); if (!v) return;
    const nowDisliked = toggleIn('disliked', v.id);
    if (nowDisliked && saved.liked.includes(v.id)) toggleIn('liked', v.id);
    renderActions(v);
  });

  $('#laterBtn').addEventListener('click', () => {
    const v = byId(state.currentId); if (!v) return;
    const added = toggleIn('later', v.id);
    renderActions(v);
    toast(added ? 'Saved to Watch Later' : 'Removed from Watch Later');
  });

  $('#subBtn').addEventListener('click', () => {
    const v = byId(state.currentId); if (!v) return;
    const added = toggleIn('subs', v.channel);
    renderActions(v);
    toast(added ? `Subscribed to ${v.channel}` : `Unsubscribed from ${v.channel}`);
  });

  $('#shareBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      toast('Link copied to clipboard');
    } catch {
      toast('Copy the link from your address bar');
    }
  });

  $('#descToggle').addEventListener('click', () => {
    const box = $('#descBox');
    const clamped = box.classList.toggle('clamped');
    $('#descToggle').textContent = clamped ? 'Show more' : 'Show less';
  });

  el.player.addEventListener('error', () => { el.playerError.hidden = false; });
  el.player.addEventListener('playing', () => { el.playerError.hidden = true; });

  /* ------------------------------------------------------------------------
     6. COMMENTS (stored per video)
     ------------------------------------------------------------------------ */
  const commentForm = $('#commentForm');
  const commentInput = $('#commentInput');
  const commentSubmit = $('#commentSubmit');
  const commentList = $('#commentList');

  function renderComments(videoId) {
    const mine = saved.comments[videoId] || [];
    $('#commentCount').textContent = `${mine.length + SEED_COMMENTS.length} Comments`;

    const mineHTML = mine.map(c => `
      <li class="comment" data-cid="${c.id}">
        <img class="avatar avatar-lg" src="${avatar('You', 'ff0000')}" alt="" width="40" height="40" />
        <div class="comment-body">
          <div class="comment-head"><strong>@you</strong><span>${fmtAgo(c.ts)}</span></div>
          <p class="comment-text">${esc(c.text)}</p>
          <button class="comment-del" type="button">Delete</button>
        </div>
      </li>`).join('');

    const seedHTML = SEED_COMMENTS.map(c => `
      <li class="comment">
        <img class="avatar avatar-lg" src="${avatar(c.name, c.color)}" alt="" width="40" height="40" />
        <div class="comment-body">
          <div class="comment-head"><strong>@${esc(c.name.replace(/\s+/g, '').toLowerCase())}</strong><span>${c.ago}</span></div>
          <p class="comment-text">${esc(c.text)}</p>
        </div>
      </li>`).join('');

    commentList.innerHTML = mineHTML + seedHTML;
  }

  function resetCommentForm() {
    commentInput.value = '';
    commentSubmit.disabled = true;
    commentForm.classList.remove('has-text');
    commentInput.blur();
  }

  commentInput.addEventListener('input', () => {
    const has = commentInput.value.trim().length > 0;
    commentSubmit.disabled = !has;
    commentForm.classList.toggle('has-text', has);
  });

  commentForm.addEventListener('submit', e => {
    e.preventDefault();
    const text = commentInput.value.trim();
    const id = state.currentId;
    if (!text || !id) return;
    const list = saved.comments[id] || (saved.comments[id] = []);
    list.unshift({ id: 'u' + Date.now(), text, ts: Date.now() });
    persist('comments');
    resetCommentForm();
    renderComments(id);
  });

  $('#commentCancel').addEventListener('click', resetCommentForm);

  commentList.addEventListener('click', e => {
    const btn = e.target.closest('.comment-del');
    if (!btn) return;
    const cid = btn.closest('.comment').dataset.cid;
    const id = state.currentId;
    saved.comments[id] = (saved.comments[id] || []).filter(c => c.id !== cid);
    persist('comments');
    renderComments(id);
    toast('Comment deleted');
  });

  /* ------------------------------------------------------------------------
     7. HEADER · SIDEBAR · THEME · SEARCH · NOTIFICATIONS
     ------------------------------------------------------------------------ */
  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

  // Hamburger: collapse on desktop, drawer on mobile
  $('#menuBtn').addEventListener('click', () => {
    if (isMobile()) {
      document.body.classList.toggle('sidebar-open');
    } else {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      store.set('sidebarCollapsed', collapsed);
    }
  });
  $('#backdrop').addEventListener('click', () => document.body.classList.remove('sidebar-open'));
  window.addEventListener('resize', () => { if (!isMobile()) document.body.classList.remove('sidebar-open'); });

  // Sidebar navigation
  $('#sidebar').addEventListener('click', e => {
    const item = e.target.closest('.nav-item');
    if (!item) return;
    state.section = item.dataset.section;
    setActiveNav();
    document.body.classList.remove('sidebar-open');
    go('');
    renderGrid();
    window.scrollTo({ top: 0 });
  });

  function setActiveNav() {
    $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.section === state.section));
  }

  // Logo → home
  $('#logo').addEventListener('click', e => {
    e.preventDefault();
    state.section = 'home';
    state.category = 'All';
    state.query = '';
    el.searchInput.value = '';
    el.searchClear.hidden = true;
    $$('.chip').forEach(c => c.classList.toggle('active', c.dataset.cat === 'All'));
    setActiveNav();
    go('');
    renderGrid();
    window.scrollTo({ top: 0 });
  });

  // Search – real-time filtering by title or channel
  function applySearch() {
    state.query = el.searchInput.value;
    el.searchClear.hidden = !state.query;
    if (state.currentId && !el.watchView.hidden) go('');  // leave the watch page
    renderGrid();
  }
  el.searchInput.addEventListener('input', applySearch);
  $('#searchForm').addEventListener('submit', e => { e.preventDefault(); applySearch(); });
  el.searchClear.addEventListener('click', () => {
    el.searchInput.value = '';
    applySearch();
    el.searchInput.focus();
  });

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    store.set('theme', next);
  });

  // Notifications dropdown
  const notifMenu = $('#notifMenu');
  const notifBadge = $('#notifBadge');
  $('#notifList').innerHTML = NOTIFICATIONS.map(n => `
    <li>
      <img class="avatar" src="${avatar(n.who, n.color)}" alt="" width="36" height="36" />
      <div><strong>${esc(n.who)}</strong> ${esc(n.text)}<small>${esc(n.time)}</small></div>
    </li>`).join('');

  $('#notifBtn').addEventListener('click', e => {
    e.stopPropagation();
    notifMenu.hidden = !notifMenu.hidden;
    if (!notifMenu.hidden) { notifBadge.hidden = true; store.set('notifRead', true); }
  });
  document.addEventListener('click', e => {
    if (!notifMenu.hidden && !e.target.closest('.notif-wrap')) notifMenu.hidden = true;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { notifMenu.hidden = true; document.body.classList.remove('sidebar-open'); }
  });

  /* ------------------------------------------------------------------------
     8. ROUTING (hash based, so the browser Back button works and nothing reloads)
        ""            -> home / section grid
        "#watch=<id>" -> watch page
     ------------------------------------------------------------------------ */
  function go(hash) {
    if (location.hash === hash || (!hash && !location.hash)) route();
    else location.hash = hash;
  }

  function showHome() {
    state.currentId = null;
    el.player.pause();
    el.player.removeAttribute('src');
    el.player.removeAttribute('data-id');
    el.player.load();
    el.watchView.hidden = true;
    el.homeView.hidden = false;
    el.chipsBar.hidden = false;
    document.title = 'VidTube – YouTube Clone Demo';
    renderGrid();
  }

  function route() {
    const m = location.hash.match(/^#watch=(.+)$/);
    const video = m && byId(decodeURIComponent(m[1]));
    if (video) showWatch(video); else showHome();
  }
  window.addEventListener('hashchange', route);

  /* ------------------------------------------------------------------------
     9. INIT
     ------------------------------------------------------------------------ */
  applyTheme(store.get('theme', 'dark'));
  if (store.get('sidebarCollapsed', false) && !isMobile()) document.body.classList.add('sidebar-collapsed');
  if (store.get('notifRead', false)) notifBadge.hidden = true;
  updateCounts();
  route();
})();