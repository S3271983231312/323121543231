(function (global) {
  let _v4IgSeq = 0;
  function getIgSvg() {
    const idA = `v4IgA_${++_v4IgSeq}`;
    const idB = `v4IgB_${_v4IgSeq}`;
    return `<svg width="17" height="17" viewBox="0 0 324 348" fill="none" aria-hidden="true" style="flex-shrink:0;"><defs><linearGradient id="${idA}" x1="0" y1="348" x2="319" y2="167" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8a15"/><stop offset="1" stop-color="#ff3131"/></linearGradient><linearGradient id="${idB}" x1="11" y1="219" x2="97" y2="72" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff771b"/><stop offset="1" stop-color="#ff452b" stop-opacity="0"/></linearGradient></defs><g transform="matrix(1.013953 0 0 1.013953 .002702 -4.857437)"><path d="M50.082 4.795a16.72 16.72 0 0 0-7.939 2.242L8.391 26.51C.368 31.137-2.383 41.393 2.248 49.414c3.108 5.379 8.748 8.385 14.547 8.385a16.72 16.72 0 0 0 8.375-2.248l33.752-19.472c8.023-4.627 10.774-14.884 6.143-22.904-3.186-5.513-9.032-8.533-14.982-8.379zm84.151 48.289c-2.896 0-5.793.749-8.389 2.246L8.389 123.092c-8.025 4.63-10.774 14.884-6.141 22.904 3.108 5.379 8.748 8.385 14.547 8.385a16.72 16.72 0 0 0 8.373-2.248l109.063-62.922 134.232 77.443L33.556 302.176v-58.082l1.859-1.073-24.527-24.581-2.5 1.454c-5.192 2.995-8.389 8.531-8.389 14.521v96.801c0 5.991 3.197 11.526 8.389 14.521 2.596 1.498 5.493 2.246 8.391 2.246a16.77 16.77 0 0 0 8.389-2.246L310.41 181.172a16.77 16.77 0 0 0 8.391-14.52c.002-5.992-3.199-11.525-8.391-14.52l-83.609-48.236c-.179-.108-.36-.212-.543-.312L142.621 55.33a16.78 16.78 0 0 0-8.389-2.246z" fill="url(#${idA})"/><path d="M184.481 118.255L15.633 215.661l-6.096 3.57 24.019 24.863 184.483-106.478z" fill="url(#${idB})"/></g></svg>`;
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

    return { setLang: updatePill };
  }

  let _themeDocBound = false;
  function initThemeControl(container, currentTheme, currentLang, onChange) {
    if (!container) return null;
    let activeTheme = currentTheme || 'default';
    let activeLang = currentLang || 'pt';

    const THEMES = [
      { id: 'default', c1: '#0b0b0c', c2: '#232329', cBorder: 'rgba(255,255,255,0.28)' },
      { id: 'green', c1: '#f2f2ec', c2: '#2d5e31', cBorder: 'rgba(26,40,29,0.34)' },
      { id: 'pro', c1: '#090c11', c2: '#1e2c42', cBorder: 'rgba(166,194,232,0.45)' }
    ];

    function render() {
      const t = (global.ECO && global.ECO.i18n && (global.ECO.i18n[activeLang] || global.ECO.i18n.pt)) || {};
      const names = {
        default: t.theme_default_name || 'Padrão',
        green: t.theme_green_name || 'Tons de Verde',
        pro: t.theme_pro_name || 'Midnight Slate'
      };
      const descs = {
        default: t.theme_default_desc || 'Grafite neutro original',
        green: t.theme_green_desc || 'Verde floresta harmônico',
        pro: t.theme_pro_desc || 'Ardósia profissional'
      };
      const curMeta = THEMES.find(x => x.id === activeTheme) || THEMES[0];
      const ariaLbl = t.theme_btn_aria || 'Alterar tema de cores';
      const btnText = names[curMeta.id] || t.theme_btn_label || 'Tema';
      const menuTitle = t.theme_menu_title || 'Aparência';

      container.innerHTML = `
        <button type="button" class="v4-theme-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="${global.ECO.escapeHtml(ariaLbl)}" title="${global.ECO.escapeHtml(ariaLbl)}">
          <span class="v4-theme-swatch" style="background:linear-gradient(135deg, ${curMeta.c1} 50%, ${curMeta.c2} 50%);border-color:${curMeta.cBorder};" aria-hidden="true"></span>
          <span class="v4-theme-lbl">${global.ECO.escapeHtml(btnText)}</span>
          <svg class="v4-theme-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
        </button>
        <div class="v4-theme-menu" role="listbox" aria-label="${global.ECO.escapeHtml(menuTitle)}">
          <div class="v4-theme-head">${global.ECO.escapeHtml(menuTitle)}</div>
          ${THEMES.map(item => {
            const selected = item.id === activeTheme;
            return `
              <button type="button" class="v4-theme-opt ${selected ? 'selected' : ''}" role="option" aria-selected="${selected}" data-theme-id="${item.id}">
                <span class="v4-theme-swatch is-menu" style="background:linear-gradient(135deg, ${item.c1} 50%, ${item.c2} 50%);border-color:${item.cBorder};" aria-hidden="true"></span>
                <span class="v4-theme-meta">
                  <strong>${global.ECO.escapeHtml(names[item.id])}</strong>
                  <small>${global.ECO.escapeHtml(descs[item.id])}</small>
                </span>
                <span class="v4-theme-chk" aria-hidden="true">${selected ? '✓' : ''}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;

      const trigger = container.querySelector('.v4-theme-btn');
      const menu = container.querySelector('.v4-theme-menu');
      trigger.addEventListener('click', e => {
        e.stopPropagation();
        const willOpen = !container.classList.contains('open');
        document.querySelectorAll('.v4-theme.open').forEach(el => {
          el.classList.remove('open');
          const b = el.querySelector('.v4-theme-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          if (menu) {
            menu.style.right = '';
            menu.style.maxWidth = 'calc(100vw - 20px)';
          }
          container.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          if (menu) {
            const vw = window.innerWidth || document.documentElement.clientWidth;
            const r = menu.getBoundingClientRect();
            if (r.left < 10) {
              menu.style.right = `${Math.round(r.left - 10)}px`;
            } else if (r.right > vw - 10) {
              menu.style.right = `${Math.round(r.right - (vw - 10))}px`;
            }
          }
        }
      });

      container.querySelectorAll('[data-theme-id]').forEach(optBtn => {
        optBtn.addEventListener('click', e => {
          e.stopPropagation();
          const next = optBtn.dataset.themeId;
          activeTheme = next;
          container.classList.remove('open');
          render();
          if (typeof onChange === 'function') onChange(next);
        });
      });
    }

    if (!_themeDocBound) {
      _themeDocBound = true;
      document.addEventListener('click', () => {
        document.querySelectorAll('.v4-theme.open').forEach(el => {
          el.classList.remove('open');
          const b = el.querySelector('.v4-theme-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.v4-theme.open').forEach(el => {
            el.classList.remove('open');
            const b = el.querySelector('.v4-theme-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
      });
    }

    render();
    return {
      setLang: (nextLang) => { activeLang = nextLang || 'pt'; render(); },
      setTheme: (nextTheme) => { activeTheme = nextTheme || 'default'; render(); }
    };
  }

  function attachFxMotion(root) {
    const scope = root || document;
    const finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

    scope.querySelectorAll('.k-media.fx-aperture').forEach(box => {
      if (box._fxBound) return;
      box._fxBound = true;
      const card = box.closest('.src-card, .k-card');
      const target = card || box;

      if (finePointer) {
        const move = (e) => {
          const rect = box.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
          const px = ((nx - 0.5) * 2).toFixed(2);
          const py = ((ny - 0.5) * 2).toFixed(2);
          box.style.setProperty('--pan-x', px);
          box.style.setProperty('--pan-y', py);
        };
        target.addEventListener('mouseenter', e => {
          move(e);
          box.classList.add('hot');
          if (card) card.classList.add('hot');
        });
        target.addEventListener('mousemove', move);
        target.addEventListener('mouseleave', () => {
          box.classList.remove('hot');
          box.style.setProperty('--pan-x', '0');
          box.style.setProperty('--pan-y', '0');
          if (card) card.classList.remove('hot');
        });
      } else if (card) {
        card.addEventListener('touchstart', () => {
          scope.querySelectorAll('.k-card.touch-lit').forEach(other => {
            if (other !== card) other.classList.remove('touch-lit');
          });
          card.classList.add('touch-lit');
        }, { passive: true });
      }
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

  function createEntrySplash(options) {
    const opts = options || {};
    const t = (global.ECO.i18n && global.ECO.i18n[opts.lang || 'pt']) || (global.ECO.i18n && global.ECO.i18n.pt) || {};
    const catalogLabel = opts.catalogName || t.cat_catalog_lbl || 'Catálogo';
    const initLabel = t.cat_splash_init || 'Iniciando catálogo';
    const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const minDuration = reduced ? 0 : Math.max(2000, Number(opts.minDurationMs) || 2100);

    let el = document.getElementById('ecoEntrySplash');
    const subExisting = el ? el.querySelector('#ecoSplashSub') : null;
    if (el && subExisting) {
      subExisting.textContent = catalogLabel;
      el.style.removeProperty('display');
      el.classList.remove('is-leaving');
    } else {
      if (el) el.remove();
      el = document.createElement('div');
      el.id = 'ecoEntrySplash';
      el.className = 'eco-splash';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.innerHTML = `
        <div class="eco-splash-inner">
          <div class="eco-splash-logo-wrap">
            <img class="eco-splash-logo" src="assets/logos/logo.png" alt="Ecológica Verde">
          </div>
          <div class="eco-splash-brand">ECOLÓGICA VERDE</div>
          <div class="eco-splash-sub" id="ecoSplashSub">${global.ECO.escapeHtml(catalogLabel)}</div>
          <div class="eco-splash-track" aria-hidden="true">
            <div class="eco-splash-fill" id="ecoSplashFill"></div>
          </div>
          <div class="eco-splash-status num" id="ecoSplashStatus">${global.ECO.escapeHtml(initLabel)} · 6%</div>
        </div>
      `;
      document.body.appendChild(el);
    }

    const startTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const getNow = () => (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const fillEl = el.querySelector('#ecoSplashFill');
    const statusEl = el.querySelector('#ecoSplashStatus');
    const subEl = el.querySelector('#ecoSplashSub');

    let visualPct = 6;
    let targetPct = 14;
    let statusLabel = initLabel;
    let dataReady = false;
    let finished = false;
    let rafId = null;

    function paintVisual() {
      const shown = Math.max(0, Math.min(100, Math.round(visualPct)));
      if (fillEl) fillEl.style.transform = `scaleX(${(visualPct / 100).toFixed(4)})`;
      if (statusEl) statusEl.textContent = `${statusLabel} · ${shown}%`;
    }

    function stepFrame() {
      if (finished) return;
      const elapsed = getNow() - startTs;
      const timeRatio = minDuration > 0 ? Math.min(1, elapsed / minDuration) : 1;
      const easedTime = 1 - Math.pow(1 - timeRatio, 1.85);
      const timePacedPct = 6 + easedTime * 94;

      if (dataReady) {
        visualPct = Math.max(visualPct, Math.min(100, timePacedPct));
        if (timeRatio >= 1) visualPct = 100;
      } else {
        const cap = Math.min(targetPct, Math.max(18, Math.min(94, timePacedPct)));
        visualPct = Math.max(visualPct, visualPct + (cap - visualPct) * 0.16);
      }

      paintVisual();
      if (!finished && (visualPct < 100 || !dataReady || elapsed < minDuration)) {
        rafId = requestAnimationFrame(stepFrame);
      }
    }

    if (!reduced && typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(stepFrame);
    }

    function setProgress(pct, label, subTitle) {
      targetPct = Math.max(targetPct, Math.min(100, Math.round(Number(pct) || 0)));
      if (label) statusLabel = label;
      if (subEl && subTitle) subEl.textContent = subTitle;
      if (reduced) {
        visualPct = targetPct;
        paintVisual();
      }
    }

    async function complete(finalLabel) {
      if (finished) return;
      dataReady = true;
      targetPct = 100;
      if (finalLabel) statusLabel = finalLabel;

      if (!reduced) {
        await new Promise(resolve => {
          const checkDone = () => {
            const elapsed = getNow() - startTs;
            if (elapsed >= minDuration && visualPct >= 99.6) {
              visualPct = 100;
              paintVisual();
              resolve();
            } else {
              setTimeout(checkDone, 24);
            }
          };
          checkDone();
        });
        await new Promise(r => setTimeout(r, 170));
      } else {
        visualPct = 100;
        paintVisual();
      }

      finished = true;
      if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      el.classList.add('is-leaving');
      document.body.classList.add('eco-catalog-entered');
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, reduced ? 20 : 460);
    }

    return { setProgress, complete, el };
  }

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

  function mountHeroSpotlight(container, options) {
    if (!container) return null;
    const getLang = (options && options.getLang) || (() => 'pt');
    const getCatalogHref = (options && options.getCatalogHref) || ((id) => global.ECO.getCatalogHref(id));
    const picks = global.ECO.getSpotlightGamesSync ? global.ECO.getSpotlightGamesSync() : [];
    if (!picks.length) {
      container.innerHTML = '';
      return null;
    }

    let index = 0;
    let timer = null;
    let prevClearTimer = null;
    let firstMount = true;
    const steamCache = new Map();
    const igCache = new Map();

    const slidesHtml = picks.map((p, i) => `
      <div class="v4-slide ${i === 0 ? 'is-active' : ''}" data-slide="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <img src="${global.ECO.escapeHtml(p.imageUrl)}" alt="${global.ECO.escapeHtml(p.cleanName)}" decoding="${i === 0 ? 'sync' : 'async'}" ${i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="eager"'} style="object-position:${p.objectPos || '18% center'};" onerror="ECO.handleImgError(this)">
      </div>
    `).join('');

    container.innerHTML = `
      <div class="v4-hero" id="v4HeroRoot">
        <div class="v4-stage" id="v4Stage">
          <div class="v4-slides-deck" id="v4SlidesDeck">${slidesHtml}</div>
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
    const slideEls = Array.from(stageEl.querySelectorAll('.v4-slide'));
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

    setTimeout(() => {
      slideEls.forEach((el, i) => {
        if (i === 0) return;
        const img = el.querySelector('img');
        if (img && img.loading === 'lazy') img.loading = 'eager';
        if (img && typeof img.decode === 'function') img.decode().catch(() => {});
      });
    }, 550);

    async function showSlide(nextIdx, dir, skipWipe) {
      const prevIdx = index;
      index = ((nextIdx % picks.length) + picks.length) % picks.length;
      const g = picks[index];
      const t = global.ECO.i18n[getLang()] || global.ECO.i18n.pt;
      const art = g.imageUrl || 'assets/capa_padrao.jpg';

      if (!skipWipe && !firstMount && prevIdx !== index) {
        if (prevClearTimer) clearTimeout(prevClearTimer);
        const dirClass = dir === 'prev' ? 'dir-prev' : 'dir-next';
        const prevEl = slideEls[prevIdx];
        const nextEl = slideEls[index];

        slideEls.forEach(el => {
          el.classList.remove('is-prev', 'is-active', 'is-entering', 'dir-next', 'dir-prev');
          el.setAttribute('aria-hidden', 'true');
        });
        if (prevEl) prevEl.classList.add('is-prev', dirClass);
        if (nextEl) {
          void nextEl.offsetWidth;
          nextEl.classList.add('is-active', dirClass);
          nextEl.setAttribute('aria-hidden', 'false');
        }
        prevClearTimer = setTimeout(() => {
          if (prevEl) prevEl.classList.remove('is-prev', 'dir-next', 'dir-prev');
        }, 440);
      } else if (firstMount) {
        firstMount = false;
      }

      if (infoBgEl && window.innerWidth > 1080) {
        infoBgEl.style.backgroundImage = `url("${art}")`;
      }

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

      buyEl.href = (global.ECO.getBuyUrl
        ? global.ECO.getBuyUrl(g.url || g.magnetUri)
        : (g.url || g.magnetUri)) || '#';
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

    let touchStartX = 0;
    let touchStartY = 0;
    stageEl.addEventListener('touchstart', e => {
      if (!e.touches || !e.touches[0]) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    stageEl.addEventListener('touchend', e => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        showSlide(dx < 0 ? index + 1 : index - 1, dx < 0 ? 'next' : 'prev');
        startAuto();
      }
    }, { passive: true });

    showSlide(0, 'next', true);
    startAuto();

    setTimeout(() => {
      if (global.ECO.pickSpotlightGames) {
        global.ECO.pickSpotlightGames().then(livePicks => {
          if (!Array.isArray(livePicks)) return;
          livePicks.forEach((lp, i) => {
            if (!picks[i]) return;
            Object.assign(picks[i], {
              url: lp.url,
              magnetUri: lp.magnetUri,
              name: lp.name,
              sourceId: lp.sourceId,
              sourceName: lp.sourceName,
              version: lp.version,
              size: lp.size,
              hasLiveMagnet: lp.hasLiveMagnet
            });
          });
          const cur = picks[index];
          if (cur && buyEl && document.body.contains(buyEl)) {
            buyEl.href = (global.ECO.getBuyUrl
              ? global.ECO.getBuyUrl(cur.url || cur.magnetUri)
              : (cur.url || cur.magnetUri)) || '#';
            if (badgeEl) badgeEl.textContent = `${cur.sourceName} · ${cur.primaryGenre}`;
          }
        }).catch(() => {});
      }

      picks.forEach(p => {
        if (!steamCache.has(p.appId) && global.ECO.fetchSteamDetails) {
          global.ECO.fetchSteamDetails(p.appId).then(det => {
            steamCache.set(p.appId, det);
            if (picks[index] === p) showSlide(index, 'next', true);
          }).catch(() => {});
        }
        if (!igCache.has(p.cleanName) && global.ECO.fetchInstantGamingPrice) {
          global.ECO.fetchInstantGamingPrice(p.cleanName).then(ig => {
            igCache.set(p.cleanName, ig);
            if (picks[index] === p) showSlide(index, 'next', true);
          }).catch(() => {});
        }
      });
    }, 60);

    return {
      refreshLang: () => showSlide(index, 'next', true)
    };
  }

  let _diceGradInjected = false;
  function ensureDiceGradientDefs() {
    if (_diceGradInjected || typeof document === 'undefined') return;
    if (document.getElementById('ecoDiceSharedDefs')) {
      _diceGradInjected = true;
      return;
    }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'ecoDiceSharedDefs';
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    svg.innerHTML = `<defs><radialGradient id="eco-dice-pip-grad" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#000" stop-opacity="0.22"></stop><stop offset="0.6" stop-color="#000" stop-opacity="0.04"></stop><stop offset="1" stop-color="#fff" stop-opacity="0.38"></stop></radialGradient></defs>`;
    document.body.appendChild(svg);
    _diceGradInjected = true;
  }

  function createDiceControl(btn, onRoll) {
    if (!btn) return null;
    ensureDiceGradientDefs();

    const FACES = {
      1: [0, 0],
      2: [-90, 0],
      3: [0, -90],
      4: [0, 90],
      5: [90, 0],
      6: [0, 180]
    };

    btn.innerHTML = `
      <span class="eco-dice-scene" aria-hidden="true">
        <span class="eco-dice-shadow"></span>
        <span class="eco-dice-cube">
          <span class="eco-dice-core eco-dice-core--1"></span>
          <span class="eco-dice-core eco-dice-core--2"></span>
          <span class="eco-dice-core eco-dice-core--3"></span>
          <span class="eco-dice-core eco-dice-core--4"></span>
          <span class="eco-dice-core eco-dice-core--5"></span>
          <span class="eco-dice-core eco-dice-core--6"></span>
          <span class="eco-dice-core eco-dice-core--ax1"></span>
          <span class="eco-dice-core eco-dice-core--ax2"></span>
          <span class="eco-dice-face eco-dice-face--1">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="2.4"></circle>
              <circle class="eco-dice-pip-shade" cx="12" cy="12" r="2.4"></circle>
            </svg>
          </span>
          <span class="eco-dice-face eco-dice-face--2">
            <svg viewBox="0 0 24 24">
              <circle cx="8" cy="8" r="2"></circle><circle cx="16" cy="16" r="2"></circle>
              <circle class="eco-dice-pip-shade" cx="8" cy="8" r="2"></circle><circle class="eco-dice-pip-shade" cx="16" cy="16" r="2"></circle>
            </svg>
          </span>
          <span class="eco-dice-face eco-dice-face--3">
            <svg viewBox="0 0 24 24">
              <circle cx="7" cy="7" r="1.9"></circle><circle cx="12" cy="12" r="1.9"></circle><circle cx="17" cy="17" r="1.9"></circle>
              <circle class="eco-dice-pip-shade" cx="7" cy="7" r="1.9"></circle><circle class="eco-dice-pip-shade" cx="12" cy="12" r="1.9"></circle><circle class="eco-dice-pip-shade" cx="17" cy="17" r="1.9"></circle>
            </svg>
          </span>
          <span class="eco-dice-face eco-dice-face--4">
            <svg viewBox="0 0 24 24">
              <circle cx="8" cy="8" r="1.9"></circle><circle cx="16" cy="8" r="1.9"></circle><circle cx="8" cy="16" r="1.9"></circle><circle cx="16" cy="16" r="1.9"></circle>
              <circle class="eco-dice-pip-shade" cx="8" cy="8" r="1.9"></circle><circle class="eco-dice-pip-shade" cx="16" cy="8" r="1.9"></circle><circle class="eco-dice-pip-shade" cx="8" cy="16" r="1.9"></circle><circle class="eco-dice-pip-shade" cx="16" cy="16" r="1.9"></circle>
            </svg>
          </span>
          <span class="eco-dice-face eco-dice-face--5">
            <svg viewBox="0 0 24 24">
              <circle cx="8" cy="8" r="1.7"></circle><circle cx="16" cy="8" r="1.7"></circle><circle cx="12" cy="12" r="1.7"></circle><circle cx="8" cy="16" r="1.7"></circle><circle cx="16" cy="16" r="1.7"></circle>
              <circle class="eco-dice-pip-shade" cx="8" cy="8" r="1.7"></circle><circle class="eco-dice-pip-shade" cx="16" cy="8" r="1.7"></circle><circle class="eco-dice-pip-shade" cx="12" cy="12" r="1.7"></circle><circle class="eco-dice-pip-shade" cx="8" cy="16" r="1.7"></circle><circle class="eco-dice-pip-shade" cx="16" cy="16" r="1.7"></circle>
            </svg>
          </span>
          <span class="eco-dice-face eco-dice-face--6">
            <svg viewBox="0 0 24 24">
              <circle cx="8" cy="7" r="1.6"></circle><circle cx="8" cy="12" r="1.6"></circle><circle cx="8" cy="17" r="1.6"></circle>
              <circle cx="16" cy="7" r="1.6"></circle><circle cx="16" cy="12" r="1.6"></circle><circle cx="16" cy="17" r="1.6"></circle>
              <circle class="eco-dice-pip-shade" cx="8" cy="7" r="1.6"></circle><circle class="eco-dice-pip-shade" cx="8" cy="12" r="1.6"></circle><circle class="eco-dice-pip-shade" cx="8" cy="17" r="1.6"></circle>
              <circle class="eco-dice-pip-shade" cx="16" cy="7" r="1.6"></circle><circle class="eco-dice-pip-shade" cx="16" cy="12" r="1.6"></circle><circle class="eco-dice-pip-shade" cx="16" cy="17" r="1.6"></circle>
            </svg>
          </span>
        </span>
      </span>
    `;

    const sceneEl = btn.querySelector('.eco-dice-scene');
    let face = Math.floor(Math.random() * 6) + 1;
    let prev = face;
    let spin = 0;
    let rolling = false;
    let tossing = false;
    let landing = false;
    let lastTossTs = 0;
    let animClearTimer = null;

    function syncFaceVars() {
      const [fx, fy] = FACES[face] || FACES[1];
      const [px, py] = FACES[prev] || FACES[1];
      btn.style.setProperty('--face-x', `${fx}deg`);
      btn.style.setProperty('--face-y', `${fy}deg`);
      btn.style.setProperty('--prev-x', `${px}deg`);
      btn.style.setProperty('--prev-y', `${py}deg`);
    }

    function pickNextFace() {
      prev = face;
      let next = Math.floor(Math.random() * 6) + 1;
      if (next === face) next = (face % 6) + 1;
      face = next;
      const sx = Math.random() < 0.5 ? -1 : 1;
      const sy = Math.random() < 0.5 ? -1 : 1;
      const tx = (Math.random() < 0.5 ? 360 : 720) * sx;
      const ty = (Math.random() < 0.5 ? 360 : 720) * sy;
      btn.style.setProperty('--turns-x', `${tx}deg`);
      btn.style.setProperty('--turns-y', `${ty}deg`);
      syncFaceVars();
    }

    syncFaceVars();

    if (sceneEl) {
      sceneEl.addEventListener('animationend', e => {
        if (e.target !== sceneEl) return;
        tossing = false;
        landing = false;
        if (!rolling) {
          btn.classList.remove('is-landing', 'is-toss-a', 'is-toss-b');
        }
      });
    }

    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      btn.addEventListener('pointermove', e => {
        if (rolling || tossing || landing) return;
        const r = btn.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
        btn.style.setProperty('--tilt-x', `${(nx * 5).toFixed(2)}deg`);
        btn.style.setProperty('--tilt-y', `${(ny * 5).toFixed(2)}deg`);
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--tilt-x', '0deg');
        btn.style.setProperty('--tilt-y', '0deg');
      });

      btn.addEventListener('mouseenter', () => {
        const now = Date.now();
        if (rolling || tossing || now - lastTossTs < 450) return;
        lastTossTs = now;
        tossing = true;
        landing = false;
        spin++;
        pickNextFace();
        btn.classList.remove('is-landing', 'is-toss-a', 'is-toss-b');
        void btn.offsetWidth;
        btn.classList.add(spin % 2 === 1 ? 'is-toss-a' : 'is-toss-b');
        clearTimeout(animClearTimer);
        animClearTimer = setTimeout(() => {
          tossing = false;
          if (!rolling) btn.classList.remove('is-toss-a', 'is-toss-b');
        }, 820);
      });
    }

    function startRolling() {
      clearTimeout(animClearTimer);
      rolling = true;
      tossing = false;
      landing = false;
      prev = face;
      syncFaceVars();
      btn.setAttribute('aria-busy', 'true');
      btn.classList.remove('is-landing', 'is-toss-a', 'is-toss-b');
      btn.classList.add('is-rolling');
    }

    function stopRolling() {
      rolling = false;
      landing = true;
      spin++;
      pickNextFace();
      btn.removeAttribute('aria-busy');
      btn.classList.remove('is-rolling', 'is-toss-a', 'is-toss-b');
      void btn.offsetWidth;
      btn.classList.add('is-landing');
      clearTimeout(animClearTimer);
      animClearTimer = setTimeout(() => {
        landing = false;
        btn.classList.remove('is-landing');
      }, 680);
    }

    btn.addEventListener('click', e => {
      e.preventDefault();
      if (rolling) return;
      startRolling();
      Promise.resolve(onRoll && onRoll({ startRolling, stopRolling })).finally(() => {
        stopRolling();
      });
    });

    return { startRolling, stopRolling, button: btn };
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

  function buildCatalogSpecsHtml(g, emptyLabel, lang) {
    const t = (global.ECO.i18n && global.ECO.i18n[lang || 'pt']) || (global.ECO.i18n && global.ECO.i18n.pt) || {};
    const empty = emptyLabel || t.cat_spec_unavailable || 'Indisponível';
    const valCell = (lbl, raw, stripV) => {
      const clean = raw && raw !== 'N/A' ? (stripV ? String(raw).replace(/^v/i, '') : String(raw)) : '';
      const valHtml = clean
        ? `<strong class="val-ok">${global.ECO.escapeHtml(clean)}</strong>`
        : `<span class="val-empty">${global.ECO.escapeHtml(empty)}</span>`;
      return `<div class="k-meta-cell"><span>${global.ECO.escapeHtml(lbl)}</span>${valHtml}</div>`;
    };
    return `
      <div class="k-meta-rows num">
        ${valCell(t.cat_spec_version || 'Versão', g.version, true)}
        ${valCell(t.cat_spec_build || 'Build', g.build, false)}
        ${valCell(t.cat_spec_posted || 'Postado em', g.date, false)}
        ${valCell(t.cat_spec_size || 'Tamanho', g.size, false)}
      </div>
    `;
  }

  global.ECO_V4 = {
    getIgSvg,
    syncSideIndicator,
    initLangPill,
    initThemeControl,
    attachFxMotion,
    createEntrySplash,
    createDiceControl,
    hydratePrices,
    mountHeroSpotlight,
    renderSocialLinks,
    renderEditorialSourceCard,
    buildCatalogSpecsHtml
  };
})(typeof window !== 'undefined' ? window : globalThis);
