/* Série V4 Motion Kit: Full-Height Bento Spotlight (5 Fixed Banner Games), Official IG Logo SVG, Real IG BRL Price Hydration, New Cursor FX */
(function (global) {
  let _v4IgSeq = 0;
  function getIgSvg() {
    const idA = `v4IgA_${++_v4IgSeq}`;
    const idB = `v4IgB_${_v4IgSeq}`;
    return `<svg width="17" height="17" viewBox="0 0 324 348" fill="none" aria-hidden="true" style="flex-shrink:0;"><defs><linearGradient id="${idA}" x1="0" y1="348" x2="319" y2="167" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8a15"/><stop offset="1" stop-color="#ff3131"/></linearGradient><linearGradient id="${idB}" x1="11" y1="219" x2="97" y2="72" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff771b"/><stop offset="1" stop-color="#ff452b" stop-opacity="0"/></linearGradient></defs><g transform="matrix(1.013953 0 0 1.013953 .002702 -4.857437)"><path d="M50.082 4.795a16.72 16.72 0 0 0-7.939 2.242L8.391 26.51C.368 31.137-2.383 41.393 2.248 49.414c3.108 5.379 8.748 8.385 14.547 8.385a16.72 16.72 0 0 0 8.375-2.248l33.752-19.472c8.023-4.627 10.774-14.884 6.143-22.904-3.186-5.513-9.032-8.533-14.982-8.379zm84.151 48.289c-2.896 0-5.793.749-8.389 2.246L8.389 123.092c-8.025 4.63-10.774 14.884-6.141 22.904 3.108 5.379 8.748 8.385 14.547 8.385a16.72 16.72 0 0 0 8.373-2.248l109.063-62.922 134.232 77.443L33.556 302.176v-58.082l1.859-1.073-24.527-24.581-2.5 1.454c-5.192 2.995-8.389 8.531-8.389 14.521v96.801c0 5.991 3.197 11.526 8.389 14.521 2.596 1.498 5.493 2.246 8.391 2.246a16.77 16.77 0 0 0 8.389-2.246L310.41 181.172a16.77 16.77 0 0 0 8.391-14.52c.002-5.992-3.199-11.525-8.391-14.52l-83.609-48.236c-.179-.108-.36-.212-.543-.312L142.621 55.33a16.78 16.78 0 0 0-8.389-2.246z" fill="url(#${idA})"/><path d="M184.481 118.255L15.633 215.661l-6.096 3.57 24.019 24.863 184.483-106.478z" fill="url(#${idB})"/></g></svg>`;
  }

  function renderRateSquares(stars) {
    const score = Math.max(1, Math.min(5, Math.round(Number(stars) || 4)));
    return `<span class="rate" title="${score}/5" aria-label="${score}/5">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= score ? 'on' : ''}"></i>`).join('')}</span>`;
  }

  function syncSideIndicator(navEl) {
    if (!navEl) return;
    const ind = navEl.querySelector('.v4-side-ind');
    const active = navEl.querySelector('.v4-side-btn.active');
    if (ind && active) {
      const y = active.offsetTop;
      navEl.style.setProperty('--y', `${y}px`);
      ind.style.setProperty('--y', `${y}px`);
      ind.style.transform = `translateY(${y}px)`;
    }
  }

  function initLangPill(container, currentLang, onChange) {
    if (!container) return;
    const langs = ['pt', 'en', 'es', 'ru'];
    container.style.setProperty('--langs', String(langs.length));
    container.innerHTML = `<span class="v4-lang-pill" id="v4LangPill"></span>` +
      langs.map(code => `<button type="button" data-lang="${code}" class="${code === currentLang ? 'active' : ''}">${code.toUpperCase()}</button>`).join('');

    const pill = container.querySelector('.v4-lang-pill');
    const updatePill = (code) => {
      const idx = Math.max(0, langs.indexOf(code));
      if (pill) pill.style.transform = `translateX(${idx * 100}%)`;
      container.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.lang === code));
    };
    updatePill(currentLang);

    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.lang;
        updatePill(next);
        if (typeof onChange === 'function') onChange(next);
      });
    });
  }

  function attachFxMotion(root) {
    const scope = root || document;
    scope.querySelectorAll('.fx').forEach(box => {
      if (box._fxBound) return;
      box._fxBound = true;
      const move = (e) => {
        const rect = box.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        box.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        box.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
        box.style.setProperty('--rx', ((nx - 0.5) * 2).toFixed(2));
        box.style.setProperty('--ry', ((ny - 0.5) * 2).toFixed(2));
      };
      box.addEventListener('mouseenter', e => {
        move(e);
        box.classList.add('hot');
        const card = box.closest('.src-card, .k-card');
        if (card) card.classList.add('hot');
      });
      box.addEventListener('mousemove', move);
      box.addEventListener('mouseleave', () => {
        box.classList.remove('hot');
        box.style.setProperty('--rx', '0');
        box.style.setProperty('--ry', '0');
        const card = box.closest('.src-card, .k-card');
        if (card) card.classList.remove('hot');
      });
    });

    const reveals = Array.from(scope.querySelectorAll('.rv:not(.in)'));
    if (!reveals.length) return;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '240px 0px' });
      reveals.forEach(el => io.observe(el));
      setTimeout(() => reveals.forEach(el => el.classList.add('in')), 240);
    } else {
      reveals.forEach(el => el.classList.add('in'));
    }
  }

  /* Batch-hydrate visible Instant-Gaming buttons with real BRL prices & direct URLs */
  function hydratePrices(root) {
    if (!global.ECO.fetchInstantGamingPrice) return;
    const scope = root || document;
    const links = Array.from(scope.querySelectorAll('[data-ig-name]'));
    const uniqueNames = [];
    const seen = new Set();

    links.forEach(a => {
      const qName = (a.getAttribute('data-ig-name') || '').trim();
      if (!qName || seen.has(qName)) return;
      seen.add(qName);
      uniqueNames.push(qName);
    });

    uniqueNames.forEach(cleanTitle => {
      global.ECO.fetchInstantGamingPrice(cleanTitle).then(ig => {
        if (ig && ig.ok && ig.price_formatted) {
          scope.querySelectorAll('[data-ig-name]').forEach(el => {
            if (el.getAttribute('data-ig-name') === cleanTitle) {
              const span = el.querySelector('.ig-price-txt');
              if (span) span.textContent = ig.price_formatted;
              if (ig.url) el.href = global.ECO.appendIgAffiliate(ig.url);
            }
          });
        }
      }).catch(() => {});
    });
  }

  async function mountKazumiHero(container, options) {
    if (!container) return;
    const getLang = (options && options.getLang) || (() => 'pt');
    const getCatalogHref = (options && options.getCatalogHref) || ((id) => global.ECO.getCatalogHref(id));
    const t0 = global.ECO.i18n[getLang()] || global.ECO.i18n.pt;

    container.innerHTML = `
      <div class="v4-hero" aria-busy="true">
        <div class="v4-stage">
          <img class="v4-bg-art" src="assets/banner/resident-evil-requiem.webp" alt="Resident Evil Requiem" style="object-position:10% 34%;">
          <div class="v4-stage-badge">${global.ECO.escapeHtml(t0.hero_featured || 'Em destaque')} · Resident Evil Requiem</div>
        </div>
        <aside class="v4-side">
          <div class="v4-info">
            <div class="v4-info-in">
              <h2 class="v4-info-title">Resident Evil Requiem</h2>
              <div class="v4-info-tags">Ação · Aventura</div>
              <p class="v4-info-syn">${global.ECO.escapeHtml(t0.hero_loading || 'Carregando sinopse e estúdio da Steam...')}</p>
              <div style="display:flex;gap:8px;margin-top:auto;">
                <div class="eco-sk eco-sk-btn" style="flex:1;"></div>
                <div class="eco-sk eco-sk-btn" style="width:120px;"></div>
              </div>
            </div>
          </div>
        </aside>
        <div class="v4-dots"><button type="button" class="on"></button><button type="button"></button><button type="button"></button><button type="button"></button><button type="button"></button></div>
      </div>
    `;

    const picks = await global.ECO.pickSpotlightGames();
    if (!picks.length) {
      container.innerHTML = '';
      return null;
    }

    let index = 0;
    let timer = null;
    let firstMount = true;
    const steamCache = new Map();
    const igCache = new Map();

    container.innerHTML = `
      <div class="v4-hero" id="v4HeroRoot">
        <div class="v4-stage" id="v4Stage">
          <img class="v4-bg-prev" id="v4StagePrev" src="${global.ECO.escapeHtml(picks[0].imageUrl)}" alt="" aria-hidden="true" style="object-position:${picks[0].objectPos || '18% center'};">
          <img class="v4-bg-art" id="v4StageImg" src="${global.ECO.escapeHtml(picks[0].imageUrl)}" alt="${global.ECO.escapeHtml(picks[0].cleanName)}" style="object-position:${picks[0].objectPos || '18% center'};">
          <div class="v4-hero-chips" id="v4Chips"></div>
          <div class="v4-stage-badge" id="v4StageBadge"></div>
          <div class="v4-stage-arrows">
            <button type="button" class="v4-round" id="v4Prev" aria-label="Anterior">‹</button>
            <button type="button" class="v4-round" id="v4Next" aria-label="Próximo">›</button>
          </div>
        </div>

        <aside class="v4-side">
          <div class="v4-info">
            <div class="v4-info-bg" id="v4InfoBg"></div>
            <div class="v4-info-in">
              <h2 class="v4-info-title" id="v4InfoTitle"></h2>
              <div class="v4-info-tags" id="v4InfoTags"></div>
              <p class="v4-info-syn" id="v4InfoSyn"></p>
              <div class="v4-info-extra" id="v4InfoExtra"></div>
              <div class="v4-info-meta">
                <span class="num" id="v4Counter">01 / 05</span>
                <a id="v4CatJump" href="#" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;font-weight:600;">Ver no catálogo →</a>
              </div>
              <div class="v4-info-acts">
                <a class="v4-btn-buy" id="v4BuyMagnet" href="#" target="_blank" rel="noopener">Comprar Jogo</a>
                <a class="v4-ig-btn" id="v4IgBtn" href="#" target="_blank" rel="noopener" title="Instant-Gaming">
                  ${getIgSvg()}
                  <span id="v4IgPrice">Consultar IG</span>
                </a>
              </div>
            </div>
          </div>
        </aside>

        <div class="v4-dots" id="v4Dots" role="tablist">
          ${picks.map((_, i) => `<button type="button" data-idx="${i}" class="${i === 0 ? 'on' : ''}" aria-label="${i + 1}"></button>`).join('')}
        </div>
      </div>
    `;

    const heroRoot = document.getElementById('v4HeroRoot');
    const stageEl = document.getElementById('v4Stage');
    const prevImgEl = document.getElementById('v4StagePrev');
    const imgEl = document.getElementById('v4StageImg');
    const chipsEl = document.getElementById('v4Chips');
    const badgeEl = document.getElementById('v4StageBadge');
    const infoBgEl = document.getElementById('v4InfoBg');
    const titleEl = document.getElementById('v4InfoTitle');
    const tagsEl = document.getElementById('v4InfoTags');
    const synEl = document.getElementById('v4InfoSyn');
    const extraEl = document.getElementById('v4InfoExtra');
    const counterEl = document.getElementById('v4Counter');
    const catJumpEl = document.getElementById('v4CatJump');
    const buyEl = document.getElementById('v4BuyMagnet');
    const igBtnEl = document.getElementById('v4IgBtn');
    const igPriceEl = document.getElementById('v4IgPrice');
    const prevBtn = document.getElementById('v4Prev');
    const nextBtn = document.getElementById('v4Next');

    async function showSlide(nextIdx, dir, skipWipe) {
      index = ((nextIdx % picks.length) + picks.length) % picks.length;
      const g = picks[index];
      const t = global.ECO.i18n[getLang()] || global.ECO.i18n.pt;
      const art = g.imageUrl || 'assets/capa_padrao.jpg';

      if (!skipWipe) {
        if (prevImgEl && imgEl.src) {
          prevImgEl.src = imgEl.src;
          prevImgEl.style.objectPosition = imgEl.style.objectPosition || '';
        }
        stageEl.classList.remove('entering', 'wiping-r', 'wiping-l');
        void stageEl.offsetWidth;
        if (firstMount) {
          stageEl.classList.add('entering');
          firstMount = false;
        } else {
          stageEl.classList.add(dir === 'prev' ? 'wiping-l' : 'wiping-r');
        }
      }

      imgEl.onerror = () => {
        if (!imgEl.src.endsWith('assets/capa_padrao.jpg')) imgEl.src = 'assets/capa_padrao.jpg';
      };
      imgEl.src = art;
      imgEl.style.objectPosition = g.objectPos || '';
      imgEl.alt = g.cleanName;
      infoBgEl.style.backgroundImage = `url("${art}")`;

      prevBtn.setAttribute('aria-label', t.hero_prev || 'Jogo anterior');
      nextBtn.setAttribute('aria-label', t.hero_next || 'Próximo jogo');

      const featuredLbl = t.hero_featured || 'Em destaque';
      const genres = (g.genres && g.genres.length ? g.genres : [g.primaryGenre || featuredLbl]).slice(0, 3);
      chipsEl.innerHTML = `<button type="button" class="v4-chip on" data-go-cat="${g.sourceId}">${global.ECO.escapeHtml(featuredLbl)}</button>` +
        genres.map(gn => `<button type="button" class="v4-chip" data-go-cat="${g.sourceId}">${global.ECO.escapeHtml(gn)}</button>`).join('');
      chipsEl.querySelectorAll('[data-go-cat]').forEach(b => b.addEventListener('click', () => {
        window.open(getCatalogHref(b.dataset.goCat), '_blank', 'noopener');
      }));

      badgeEl.textContent = `${g.sourceName} · ${g.primaryGenre}`;
      titleEl.textContent = g.cleanName;
      tagsEl.textContent = g.primaryGenre || featuredLbl;
      counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(picks.length).padStart(2, '0')}`;
      catJumpEl.href = getCatalogHref(g.sourceId);
      catJumpEl.textContent = t.hero_view_catalog || 'Ver no catálogo →';

      buyEl.href = g.magnetUri || g.url || '#';
      buyEl.textContent = t.hero_buy_game || 'Comprar Jogo';
      igBtnEl.href = g.instantGamingUrl;

      container.querySelectorAll('#v4Dots button').forEach((d, i) => {
        d.classList.toggle('on', i === index);
      });

      const studioLbl = t.hero_studio || 'Estúdio';
      const sourceLbl = t.hero_source || 'Fonte';

      const applySteam = (det) => {
        if (picks[index] !== g) return;
        const lt = global.ECO.i18n[getLang()] || global.ECO.i18n.pt;
        if (det) {
          const genreTxt = det.genres && det.genres.length ? det.genres.slice(0, 3).join(' · ') : (g.primaryGenre || featuredLbl);
          tagsEl.textContent = genreTxt;
          synEl.textContent = det.short_description || (lt.hero_fallback_desc || '').replace('{source}', g.sourceName);
          extraEl.textContent = (det.developers && det.developers.length) ? `${lt.hero_studio || studioLbl}: ${det.developers[0]}` : `${lt.hero_source || sourceLbl}: ${g.sourceName}`;
          if (det.genres && det.genres.length) {
            chipsEl.innerHTML = `<button type="button" class="v4-chip on" data-go-cat="${g.sourceId}">${global.ECO.escapeHtml(lt.hero_featured || featuredLbl)}</button>` +
              det.genres.slice(0, 3).map(gn => `<button type="button" class="v4-chip" data-go-cat="${g.sourceId}">${global.ECO.escapeHtml(gn)}</button>`).join('');
            chipsEl.querySelectorAll('[data-go-cat]').forEach(b => b.addEventListener('click', () => {
              window.open(getCatalogHref(b.dataset.goCat), '_blank', 'noopener');
            }));
          }
        } else {
          tagsEl.textContent = g.primaryGenre || featuredLbl;
          synEl.textContent = (lt.hero_fallback_desc || 'Disponível no catálogo {source}.').replace('{source}', g.sourceName);
          extraEl.textContent = `${lt.hero_source || sourceLbl}: ${g.sourceName}`;
        }
      };

      const applyIg = (ig) => {
        if (picks[index] !== g) return;
        const lt = global.ECO.i18n[getLang()] || global.ECO.i18n.pt;
        if (ig && ig.ok && ig.price_formatted) {
          igPriceEl.textContent = ig.price_formatted;
          if (ig.url) igBtnEl.href = global.ECO.appendIgAffiliate(ig.url);
        } else {
          igPriceEl.textContent = lt.hero_ig_consult || 'Consultar IG';
          igBtnEl.href = g.instantGamingUrl;
        }
      };

      if (steamCache.has(g.appId)) {
        applySteam(steamCache.get(g.appId));
      } else {
        synEl.textContent = t.hero_loading || 'Carregando sinopse e estúdio da Steam...';
        extraEl.textContent = `${sourceLbl}: ${g.sourceName}`;
        global.ECO.fetchSteamDetails(g.appId).then(det => {
          steamCache.set(g.appId, det);
          applySteam(det);
        });
      }

      if (igCache.has(g.cleanName)) {
        applyIg(igCache.get(g.cleanName));
      } else {
        igPriceEl.textContent = '...';
        global.ECO.fetchInstantGamingPrice(g.cleanName).then(ig => {
          igCache.set(g.cleanName, ig);
          applyIg(ig);
        });
      }
    }

    function startAuto() {
      stopAuto();
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;
      timer = setInterval(() => showSlide(index + 1, 'next'), 7000);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    heroRoot.addEventListener('mouseenter', () => { heroRoot.classList.add('paused'); stopAuto(); });
    heroRoot.addEventListener('mouseleave', () => { heroRoot.classList.remove('paused'); startAuto(); });
    prevBtn.addEventListener('click', () => { showSlide(index - 1, 'prev'); startAuto(); });
    nextBtn.addEventListener('click', () => { showSlide(index + 1, 'next'); startAuto(); });
    container.querySelectorAll('#v4Dots button').forEach(b => b.addEventListener('click', () => {
      const target = Number(b.dataset.idx);
      showSlide(target, target < index ? 'prev' : 'next');
      startAuto();
    }));

    showSlide(0, 'next');
    startAuto();

    return {
      refreshLang: () => showSlide(index, 'next', true)
    };
  }

  function getSocialSvg(id) {
    if (id === 'twitter') {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
    }
    if (id === 'instagram') {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
    }
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`;
  }

  function renderSocialLinks() {
    const items = global.ECO.socials || [
      { id: 'twitter', label: 'X / Twitter', url: 'https://x.com/oficialecoverde' },
      { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/ecologicaverde/' },
      { id: 'discord', label: 'Discord', url: 'https://discord.com/invite/ZPbzpcPwFf' }
    ];
    return `<div class="v4-socials">${items.map(s => `<a class="v4-soc-btn" href="${global.ECO.escapeHtml(s.url)}" target="_blank" rel="noopener" title="${global.ECO.escapeHtml(s.label)}" aria-label="${global.ECO.escapeHtml(s.label)}">${getSocialSvg(s.id)}</a>`).join('')}</div>`;
  }

  /* Grafite Fosco + Placa Técnica 3-Column Spec Ledger Fusion (100% 4-Language Ready) */
  function renderEditorialSourceCard(s, idx, opts) {
    const lang = (opts && opts.lang) || 'pt';
    const getCatalogHref = (opts && opts.getCatalogHref) || ((id) => global.ECO.getCatalogHref(id));
    const t = global.ECO.i18n[lang] || global.ECO.i18n.pt;
    const isEco = s.id === 'ecologica';
    const stLbl = s.status === 'trusted' ? t.status_trusted : s.status === 'verified' ? t.status_verified : t.status_risk;
    const donateTxt = t.donate_link || 'Link de Doação';
    const urlTxt = t.url_safely || 'Verificação da URL';
    const score = Math.max(1, Math.min(5, Math.round(Number(s.stars) || 4)));
    const gamesStr = s.gameCount.toLocaleString('pt-BR');

    const prosHtml = (s.pros || []).slice(0, 3).map(p =>
      `<li><span class="pc-mark ok">✓</span><span>${global.ECO.escapeHtml(global.ECO.translateProCon(lang, p))}</span></li>`
    ).join('');
    const consHtml = (s.cons || []).slice(0, 3).map(c =>
      `<li><span class="pc-mark err">✕</span><span>${global.ECO.escapeHtml(global.ECO.translateProCon(lang, c))}</span></li>`
    ).join('');

    const subLinksHtml = `
      <div class="src-sub-links">
        ${isEco
          ? `<span class="src-nonprofit-lbl">${global.ECO.escapeHtml(t.nonprofit || 'Projeto sem fins lucrativos')}</span>`
          : `<a href="${global.ECO.escapeHtml(s.donateUrl || '#')}" target="_blank" rel="noopener">${global.ECO.escapeHtml(donateTxt)}</a>`
        }
        <span class="sep">|</span>
        <a href="${global.ECO.escapeHtml(s.safetyLink || '#')}" target="_blank" rel="noopener">${global.ECO.escapeHtml(urlTxt)}</a>
      </div>
    `;

    const href = getCatalogHref(s.id);
    const externalAttr = href && href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';

    return `
      <article class="src-card rv" style="--i:${idx}">
        <div class="src-head-block">
          <h3 class="src-title">${global.ECO.escapeHtml(s.name)}</h3>
          ${subLinksHtml}
        </div>

        <div class="src-analysis">
          <div class="src-analysis-head">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>
            <span>${global.ECO.escapeHtml(t.catalog_analysis || 'Análise do Catálogo')}</span>
          </div>
          <div class="pc-block">
            <div class="pc-sub ok">${global.ECO.escapeHtml(t.pros || 'Prós')}</div>
            <ul class="pc-list">${prosHtml}</ul>
          </div>
          <div class="pc-divider"></div>
          <div class="pc-block">
            <div class="pc-sub err">${global.ECO.escapeHtml(t.cons || 'Contras')}</div>
            <ul class="pc-list">${consHtml}</ul>
          </div>
        </div>

        <div class="src-spec-ledger num">
          <div class="src-spec-cell"><span>${global.ECO.escapeHtml(t.status_label || 'Status')}</span><strong>${global.ECO.escapeHtml(stLbl)}</strong></div>
          <div class="src-spec-cell"><span>${global.ECO.escapeHtml(t.collection_label || 'Acervo')}</span><strong>${gamesStr} ${global.ECO.escapeHtml(t.games_count || 'jogos')}</strong></div>
          <div class="src-spec-cell"><span>${global.ECO.escapeHtml(t.index_label || 'Índice')}</span><strong>${score * 20}% ★</strong></div>
        </div>

        <a class="btn-open-full" href="${global.ECO.escapeHtml(href)}"${externalAttr}>${global.ECO.escapeHtml(t.access_catalog || 'Acessar Catálogo ↗')}</a>
      </article>
    `;
  }

  function buildCatalogSpecsHtml(g, emptyLabel) {
    const empty = emptyLabel || 'Indisponível';
    const valCell = (lbl, raw, stripV) => {
      const clean = raw && raw !== 'N/A' ? (stripV ? String(raw).replace(/^v/i, '') : String(raw)) : '';
      const valHtml = clean
        ? `<strong class="val-ok">${global.ECO.escapeHtml(clean)}</strong>`
        : `<span class="val-empty">${global.ECO.escapeHtml(empty)}</span>`;
      return `<div class="k-meta-cell"><span>${lbl}</span>${valHtml}</div>`;
    };
    return `
      <div class="k-meta-rows num">
        ${valCell('Versão', g.version, true)}
        ${valCell('Build', g.build, false)}
        ${valCell('Postado em', g.date, false)}
        ${valCell('Tamanho', g.size, false)}
      </div>
    `;
  }

  global.ECO_V4 = {
    getIgSvg,
    renderRateSquares,
    syncSideIndicator,
    initLangPill,
    attachFxMotion,
    hydratePrices,
    mountKazumiHero,
    renderSocialLinks,
    renderEditorialSourceCard,
    buildCatalogSpecsHtml
  };
})(typeof window !== 'undefined' ? window : globalThis);
