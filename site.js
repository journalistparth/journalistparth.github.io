/* Builds every page from content.js. You should not need to edit this file. */
(function () {
  'use strict';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var el = function (id) { return document.getElementById(id); };
  var page = document.body.getAttribute('data-page');
  var IG_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg>';

  /* ---------- shared header and footer ---------- */
  var NAV = [
    ['football', 'football.html', 'Football'],
    ['cricket', 'cricket.html', 'Cricket'],
    ['f1', 'f1.html', 'F1'],
    ['other', 'other-sports.html', 'Other sports'],
    ['contact', 'index.html#contact', 'Contact']
  ];
  var header = el('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = '<div class="wrap"><a class="logo" href="index.html" aria-label="Home">PJ<span>.</span></a><nav class="site-nav" aria-label="Main">' +
      NAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === page ? ' class="active" aria-current="page"' : '') + '>' + n[2] + '</a>'; }).join('') +
      '</nav></div>';
  }
  var footer = el('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = '<div class="wrap"><span>© ' + new Date().getFullYear() + ' ' + esc(SITE.name) + ' · ' + esc(SITE.location) + '</span>' +
      '<span><a href="mailto:' + esc(SITE.email) + '">Email</a> · <a href="' + esc(SITE.linkedin) + '">LinkedIn</a> · <a href="' + esc(SITE.instagram) + '">Instagram</a></span></div>';
  }

  /* ---------- shared detail card ---------- */
  function linksHtml(links) {
    return (links || []).map(function (l) {
      return '<a class="btn btn-small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' →</a>';
    }).join('');
  }
  function cardHtml(p, numText, posText) {
    var cover = p.cover ? '<img class="cover' + (p.wideCover ? ' wide' : '') + '" src="' + esc(p.cover) + '" alt="">' : '';
    var meta = [p.outlet, p.date].filter(Boolean).map(esc).join(' · ');
    return '<div class="card">' + cover + '<div class="info">' +
      '<div class="top"><div><span class="num">' + esc(numText) + '</span>' + (posText ? '<span class="pos">' + esc(posText) + '</span>' : '') + '</div><span class="tag">' + esc(p.format) + '</span></div>' +
      '<div class="meta">' + meta + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' +
      '<div class="links">' + linksHtml(p.links) + '</div></div></div>';
  }

  /* ---------- home ---------- */
  if (page === 'home') {
    el('home-name').textContent = SITE.name;
    el('home-role').textContent = SITE.role;
    el('home-intro').textContent = SITE.intro;
    var L = SITE.latest;
    el('home-latest').setAttribute('href', L.link);
    el('home-latest').innerHTML = '<span class="live-pill">Latest</span><div class="meta">' + esc(L.kicker) + '</div><div class="title">' + esc(L.title) + '</div><div class="sum">' + esc(L.summary) + '</div><div style="font-weight:700;font-size:14px">' + esc(L.linkLabel) + ' →</div>';
    el('home-stats').innerHTML = SITE.stats.map(function (s) {
      return '<div><div class="stat-num">' + esc(s.number) + '</div><div class="stat-label">' + esc(s.label) + '</div></div>';
    }).join('');
    el('home-blog').innerHTML = SITE.liveBlog.map(function (e) {
      return '<div class="entry"><div class="when">' + esc(e.when) + (e.tags ? ' · <b>' + esc(e.tags) + '</b>' : '') + '</div><div class="body"><strong>' + esc(e.headline) + '</strong> ' + esc(e.text) + '</div></div>';
    }).join('');
    // Sport tiles on the home page: counts, a peek at the pieces, cover thumbnails
    var plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };
    var fbXI = FOOTBALL.startingXI, ckXI = CRICKET.fieldingXI.slice().sort(function (a, b) { return a.number - b.number; });
    var ckFirst = ckXI.filter(function (p) { return p.number === CRICKET.opensWith; }).concat(ckXI.filter(function (p) { return p.number !== CRICKET.opensWith; }));
    var fbReelCount = FOOTBALL.reels.length + fbXI.filter(function (p) { return p.format === 'Reel'; }).length;
    var ckReels = ckXI.filter(function (p) { return p.reel; }).length;
    var f1Reels = F1.grid.filter(function (p) { return p.format === 'Reel'; }).length;
    var otReels = OTHER.pieces.filter(function (p) { return p.format === 'Reel'; }).length;
    var TILES = {
      football: { count: plural(fbXI.length, 'piece') + ' · ' + plural(FOOTBALL.substitutes.length, 'substitute') + ' · ' + plural(fbReelCount, 'Reel'), items: fbXI, total: fbXI.length + FOOTBALL.substitutes.length + FOOTBALL.reels.length,
        thumbs: fbXI.map(function (p) { return p.cover; }).concat(FOOTBALL.reels.map(function (r) { return r.cover; })), go: 'See all ' + (fbXI.length + FOOTBALL.substitutes.length + FOOTBALL.reels.length) + ' pieces' },
      cricket: { count: plural(ckXI.length - ckReels, 'article') + ' & video · ' + plural(ckReels, 'Reel'), items: ckFirst, total: ckXI.length,
        thumbs: ckXI.filter(function (p) { return p.reel; }).map(function (p) { return p.cover; }), go: 'See all ' + ckXI.length + ' pieces' },
      f1: { count: plural(F1.grid.length - f1Reels, 'article') + ' · ' + plural(f1Reels, 'Reel'), items: F1.grid, total: F1.grid.length,
        thumbs: F1.grid.map(function (p) { return p.cover; }), go: 'See all ' + F1.grid.length + ' pieces' },
      other: { count: plural(OTHER.pieces.length - otReels, 'article') + ' & video · ' + plural(otReels, 'Reel'), items: OTHER.pieces, total: OTHER.pieces.length,
        thumbs: OTHER.pieces.filter(function (p) { return !p.wideCover; }).map(function (p) { return p.cover; }), go: 'See all ' + OTHER.pieces.length + ' pieces' }
    };
    Object.keys(TILES).forEach(function (k) {
      var T = TILES[k];
      var q = function (attr) { return document.querySelector('[data-' + attr + '="' + k + '"]'); };
      if (q('count')) q('count').textContent = T.count;
      if (q('peek')) q('peek').innerHTML = T.items.slice(0, 3).map(function (p) {
        return '<li><span>' + esc(p.title) + '</span><span>' + esc(p.outlet) + '</span></li>';
      }).join('') + (T.total > 3 ? '<li class="more">+ ' + (T.total - 3) + ' more inside</li>' : '');
      if (q('thumbs')) q('thumbs').innerHTML = T.thumbs.filter(Boolean).slice(0, 4).map(function (c) { return '<img src="' + esc(c) + '" alt="" loading="lazy">'; }).join('');
      if (q('go')) q('go').textContent = T.go + ' →';
    });
    el('home-availability').textContent = SITE.availability;
    var cv = SITE.cvFile
      ? '<a class="contact-card dark" href="' + esc(SITE.cvFile) + '" target="_blank" rel="noopener"><div class="k">CV</div><div class="v">Download PDF ↓</div></a>'
      : '<a class="contact-card dark" href="mailto:' + esc(SITE.email) + '?subject=CV%20request"><div class="k">CV</div><div class="v">CV on request →</div></a>';
    el('home-contact').innerHTML =
      '<a class="contact-card" href="mailto:' + esc(SITE.email) + '"><div class="k">EMAIL</div><div class="v">' + esc(SITE.email) + '</div></a>' +
      '<a class="contact-card" href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener"><div class="k">LINKEDIN</div><div class="v">' + esc(SITE.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, '').replace(/\/$/, '')) + '</div></a>' +
      '<a class="contact-card" href="' + esc(SITE.instagram) + '" target="_blank" rel="noopener"><div class="k">INSTAGRAM</div><div class="v">' + esc(SITE.instagramHandle) + '</div></a>' + cv;
    var cvBtn = el('home-cv-btn');
    if (cvBtn) {
      if (SITE.cvFile) { cvBtn.setAttribute('href', SITE.cvFile); cvBtn.setAttribute('target', '_blank'); cvBtn.textContent = 'Download CV'; }
      else { cvBtn.setAttribute('href', '#contact'); cvBtn.textContent = 'Get in touch'; }
    }
  }

  /* ---------- football ---------- */
  if (page === 'football') {
    var POS = {
      LW: ['20%', '16%', 'LW', 'Left wing'], ST: ['50%', '12%', 'ST', 'Striker'], RW: ['80%', '16%', 'RW', 'Right wing'],
      AM: ['50%', '30%', 'AM', 'Playmaker'], CM: ['26%', '39%', 'CM', 'Central mid'], DM: ['74%', '39%', 'DM', 'Holding mid'],
      LB: ['14%', '66%', 'LB', 'Left back'], CB1: ['38%', '70%', 'CB', 'Centre back'], CB2: ['62%', '70%', 'CB', 'Centre back'],
      RB: ['86%', '66%', 'RB', 'Right back'], GK: ['50%', '90%', 'GK', 'Goalkeeper']
    };
    var xi = FOOTBALL.startingXI;
    var sel = FOOTBALL.opensWith;
    var drawFootball = function () {
      var spots = xi.map(function (p) {
        var q = POS[p.position] || ['50%', '50%', p.position, p.position];
        return '<div class="spot" style="left:' + q[0] + ';top:' + q[1] + '"><button class="dot' + (p.number === sel ? ' on' : '') + '" data-n="' + p.number + '" aria-label="Number ' + p.number + ', ' + esc(q[3]) + '">' + p.number + '</button><span class="lab">' + esc(q[2]) + '</span></div>';
      }).join('');
      el('fb-pitch').innerHTML = '<i class="l" style="left:0;right:0;top:50%;border-width:2px 0 0"></i><i class="l" style="left:50%;top:50%;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%"></i><i class="l" style="left:25%;right:25%;top:0;height:14%;border-top:0"></i><i class="l" style="left:25%;right:25%;bottom:0;height:14%;border-bottom:0"></i>' + spots;
      var p = xi.filter(function (x) { return x.number === sel; })[0] || xi[0];
      var q = POS[p.position] || ['', '', '', ''];
      el('fb-card').innerHTML = cardHtml(p, '#' + p.number, q[3]);
      el('fb-sheet').innerHTML = '<div class="hd">Team sheet</div>' + xi.map(function (x) {
        return '<button class="row' + (x.number === sel ? ' on' : '') + '" data-n="' + x.number + '"><b>' + x.number + '</b><span class="t">' + esc(x.title) + '</span><span class="f">' + esc(x.format) + '</span></button>';
      }).join('');
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]');
      if (!b) return;
      sel = Number(b.getAttribute('data-n'));
      drawFootball();
      if (b.classList.contains('row') && window.innerWidth < 900) el('fb-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    drawFootball();
    el('fb-subs').innerHTML = FOOTBALL.substitutes.map(function (s) {
      return '<a class="sub" href="' + esc(s.url) + '" target="_blank" rel="noopener"><div class="top"><span class="n">' + s.number + '</span><span class="tag">' + esc(s.format) + '</span></div><div class="meta">' + esc(s.outlet) + ' · ' + esc(s.date) + '</div><div class="t">' + esc(s.title) + '</div></a>';
    }).join('');
    el('fb-reels').innerHTML = FOOTBALL.reels.map(function (r) {
      return '<a class="phone" href="' + esc(r.url) + '" target="_blank" rel="noopener"><div class="frame"><img src="' + esc(r.cover) + '" alt=""></div><div class="cap">' + esc(r.title) + ' →</div></a>';
    }).join('');
  }

  /* ---------- cricket ---------- */
  if (page === 'cricket') {
    var CPOS = {
      'Bowler': ['50%', '66%', 'Bowler'], 'Wicketkeeper': ['50%', '24%', 'Keeper'], 'Slip': ['38%', '21%', 'Slip'],
      'Point': ['25%', '40%', 'Point'], 'Cover': ['29%', '58%', 'Cover'], 'Third man': ['20%', '17%', '3rd man'],
      'Long off': ['35%', '87%', 'Long off'], 'Long on': ['65%', '87%', 'Long on'], 'Deep midwicket': ['84%', '64%', 'Deep mid'],
      'Square leg': ['76%', '40%', 'Sq leg'], 'Fine leg': ['70%', '11%', 'Fine leg']
    };
    var ORDER = ['Bowler', 'Wicketkeeper', 'Slip', 'Point', 'Cover', 'Third man', 'Long off', 'Long on', 'Deep midwicket', 'Square leg', 'Fine leg'];
    var fx = CRICKET.fieldingXI.slice().sort(function (a, b) { return a.number - b.number; });
    var csel = CRICKET.opensWith;
    var used = fx.map(function (p) { return p.position; });
    var open = ORDER.filter(function (o) { return used.indexOf(o) === -1; });
    var drawCricket = function () {
      var spots = fx.map(function (p) {
        var q = CPOS[p.position] || ['50%', '50%', p.position];
        var cls = 'dot' + (p.number === csel ? ' on' : (p.reel ? ' reel' : ''));
        return '<div class="spot" style="left:' + q[0] + ';top:' + q[1] + '"><button class="' + cls + '" data-c="' + p.number + '" aria-label="Number ' + p.number + ', ' + esc(p.position) + '">' + p.number + '</button><span class="lab">' + esc(q[2]) + '</span></div>';
      }).join('') + open.map(function (o) {
        var q = CPOS[o];
        return '<div class="spot" style="left:' + q[0] + ';top:' + q[1] + '"><span class="dot open" aria-hidden="true"></span><span class="lab" style="color:#8A857A">' + esc(q[2]) + '</span></div>';
      }).join('');
      el('ck-field').innerHTML = '<div class="ring"></div><div class="strip"></div>' + spots;
      var p = fx.filter(function (x) { return x.number === csel; })[0] || fx[0];
      el('ck-card').innerHTML = cardHtml(p, '#' + p.number, p.position);
      var reels = fx.filter(function (x) { return x.reel; }).length;
      el('ck-sheet').innerHTML = '<div class="hd">Fielding chart · ' + (fx.length - reels) + ' articles &amp; video · ' + reels + ' Reels' + (open.length ? ' · ' + open.length + ' spot open' : '') + '</div>' +
        fx.map(function (x) {
          return '<button class="row' + (x.number === csel ? ' on' : '') + '" data-c="' + x.number + '"><b>' + x.number + '</b><span class="t">' + esc(x.title) + '</span><span class="f">' + esc(x.format) + '</span></button>';
        }).join('') +
        open.map(function (o) { return '<div class="row open"><b>–</b><span class="t">Spot open: next piece coming soon</span><span class="f">' + esc(o) + '</span></div>'; }).join('');
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]');
      if (!b) return;
      csel = Number(b.getAttribute('data-c'));
      drawCricket();
      if (b.classList.contains('row') && window.innerWidth < 900) el('ck-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    drawCricket();
  }

  /* ---------- F1 ---------- */
  if (page === 'f1') {
    el('f1-intro').textContent = F1.intro;
    var g = F1.grid;
    var fsel = 0;
    var drawF1 = function () {
      var slot = function (p, i) {
        return '<button class="slot' + (i === fsel ? ' on' : '') + '" data-g="' + i + '"><b>P' + (i + 1) + '</b><span>' + esc(p.label) + '</span></button>';
      };
      el('f1-left').innerHTML = g.map(function (p, i) { return i % 2 === 0 ? slot(p, i) : ''; }).join('');
      el('f1-right').innerHTML = g.map(function (p, i) { return i % 2 === 1 ? slot(p, i) : ''; }).join('');
      el('f1-card').innerHTML = cardHtml(g[fsel], 'P' + (fsel + 1), '');
      el('f1-sheet').innerHTML = '<div class="hd">Classification</div>' + g.map(function (p, i) {
        return '<button class="row' + (i === fsel ? ' on' : '') + '" data-g="' + i + '"><b>P' + (i + 1) + '</b><span class="t">' + esc(p.title) + '</span><span class="f">' + esc(p.format) + '</span></button>';
      }).join('');
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]');
      if (!b) return;
      fsel = Number(b.getAttribute('data-g'));
      drawF1();
      if (window.innerWidth < 900) el('f1-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    drawF1();
  }

  /* ---------- other sports ---------- */
  if (page === 'other') {
    el('ot-intro').textContent = OTHER.intro;
    el('ot-cards').innerHTML = OTHER.pieces.map(function (p, i) {
      var media;
      if (p.cover && !p.wideCover) {
        media = '<img src="' + esc(p.cover) + '" alt="">';
      } else {
        media = '<div class="typo">' +
          (p.cover ? '<img src="' + esc(p.cover) + '" alt="">' : '') +
          (p.bigKicker ? '<div class="k">' + esc(p.bigKicker) + '</div>' : '') +
          '<div class="b"' + (p.cover ? ' style="font-size:30px;line-height:1.05"' : '') + '>' + esc(p.bigText || p.title) + '</div>' +
          (p.bigSub ? '<div class="s">' + esc(p.bigSub) + '</div>' : '') + '</div>';
      }
      return '<a class="tile-card" href="' + esc(p.url) + '" target="_blank" rel="noopener"><div class="media">' + media + '<span class="badge">' + (i + 1) + '</span></div>' +
        '<div class="body"><div class="tags"><span class="tag tag-dark">' + esc(p.sport) + '</span><span class="tag">' + esc(p.format) + '</span></div>' +
        '<div class="meta">' + esc(p.outlet) + ' · ' + esc(p.date) + '</div><div class="t">' + esc(p.title) + '</div><div class="go">' + esc(p.cta) + ' →</div></div></a>';
    }).join('');
  }

  /* Instagram follow buttons on any page */
  Array.prototype.forEach.call(document.querySelectorAll('[data-follow]'), function (a) {
    a.setAttribute('href', SITE.instagram);
    a.innerHTML = IG_ICON + 'Follow ' + esc(SITE.instagramHandle);
  });
})();
