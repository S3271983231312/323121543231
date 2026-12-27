/* Série V3 Interactive Kit: Custom Styled Dropdowns, 5-Game Rotating Spotlight Banner, Interactive Search Header */
(function (global) {
  const enhancedSelects = new WeakMap();

  function buildDropdownUI(select) {
    let wrap = enhancedSelects.get(select);
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'v3-dd';
      if (select.dataset.ddAlign === 'right') wrap.classList.add('align-right');
      select.style.display = 'none';
      select.parentNode.insertBefore(wrap, select.nextSibling);
      enhancedSelects.set(select, wrap);
    }

    const opts = Array.from(select.options);
    const active = opts.find(o => o.selected) || opts[0];
    wrap.innerHTML = `
      <button type="button" class="v3-dd-btn" aria-haspopup="listbox" aria-expanded="false">
        <span class="v3-dd-label">${global.ECO.escapeHtml(active ? active.textContent : '')}</span>
        <svg class="v3-dd-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6"></path>
        </svg>
      </button>
      <div class="v3-dd-menu" role="listbox">
        ${opts.map((o, idx) => `
          <button type="button" class="v3-dd-opt ${o.selected ? 'selected' : ''}" role="option" aria-selected="${o.selected}" data-val="${global.ECO.escapeHtml(o.value)}" data-idx="${idx}">
            <span>${global.ECO.escapeHtml(o.textContent)}</span>
            <span>${o.selected ? '✓' : ''}</span>
          </button>
        `).join('')}
      </div>
    `;

    const btn = wrap.querySelector('.v3-dd-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('open');
      document.querySelectorAll('.v3-dd.open').forEach(x => {
        x.classList.remove('open');
        const b = x.querySelector('.v3-dd-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        wrap.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    wrap.querySelectorAll('.v3-dd-opt').forEach(optBtn => {
      optBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        select.value = optBtn.dataset.val;
        wrap.classList.remove('open');
        buildDropdownUI(select);
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });

    return wrap;
  }

  let ddGlobalWired = false;
  function initDropdowns(selector) {
    document.querySelectorAll(selector || 'select[data-v3-dd]').forEach(sel => buildDropdownUI(sel));
    if (!ddGlobalWired) {
      ddGlobalWired = true;
      document.addEventListener('click', () => {
        document.querySelectorAll('.v3-dd.open').forEach(x => {
          x.classList.remove('open');
          const b = x.querySelector('.v3-dd-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.v3-dd.open').forEach(x => {
            x.classList.remove('open');
            const b = x.querySelector('.v3-dd-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
      });
    }
  }

  function syncDropdown(selectEl) {
    if (selectEl) buildDropdownUI(selectEl);
  }

  function wireHeaderSearch(inputEl, btnEl, openGlobalFn) {
    if (!inputEl) return;
    const go = () => openGlobalFn(inputEl.value.trim());
    if (btnEl) btnEl.addEventListener('click', go);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        go();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        inputEl.focus();
      }
    });
  }

  /* Rotating 5-Game Real Catalog Spotlight Banner with Live Steam Synopsis + Instant-Gaming CTA */
  async function mountSpotlightBanner(container, options) {
    if (!container) return;
    const getCatalogHref = (options && options.getCatalogHref) || ((id) => `preview-21-catalogo.html?cat=${id}`);

    container.innerHTML = `
      <div class="v3-spot" aria-busy="true">
        <div class="v3-spot-grid">
          <div class="eco-sk" style="min-height:240px;border-radius:0;"></div>
          <div class="v3-spot-info">
            <div class="eco-sk eco-sk-line" style="width:36%;"></div>
            <div class="eco-sk eco-sk-title" style="width:74%;height:26px;"></div>
            <div class="eco-sk eco-sk-line" style="width:94%;"></div>
            <div class="eco-sk eco-sk-line" style="width:86%;"></div>
            <div class="eco-sk eco-sk-line" style="width:62%;"></div>
            <div style="display:flex;gap:10px;padding-top:8px;">
              <div class="eco-sk eco-sk-btn" style="width:152px;"></div>
              <div class="eco-sk eco-sk-btn" style="width:110px;"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const picks = await global.ECO.pickSpotlightGames(5);
    if (!picks.length) {
      container.innerHTML = '';
      return;
    }

    let index = 0;
    let timer = null;
    const synopsisCache = new Map();

    container.innerHTML = `
      <div class="v3-spot" id="v3SpotRoot">
        <div class="v3-spot-grid">
          <div class="v3-spot-media">
            <img id="v3SpotImg" src="assets/capa_padrao.jpg" alt="Jogo em destaque" referrerpolicy="no-referrer">
          </div>
          <div class="v3-spot-info">
            <div>
              <div class="v3-spot-meta num" id="v3SpotMeta"></div>
              <h2 class="v3-spot-title" id="v3SpotTitle"></h2>
              <p class="v3-spot-syn" id="v3SpotSyn"></p>
            </div>
            <div class="v3-spot-acts">
              <a class="v3-spot-btn-buy" id="v3SpotBuy" href="#" target="_blank" rel="noopener">Comprar Jogo (Instant-Gaming) ↗</a>
              <a class="v3-spot-btn-sec" id="v3SpotSteam" href="#" target="_blank" rel="noopener">Steam ↗</a>
              <a class="v3-spot-btn-sec" id="v3SpotCat" href="#">Abrir Catálogo →</a>
            </div>
          </div>
        </div>
        <div class="v3-spot-foot">
          <span class="num" style="font-size:13px;color:var(--muted);" id="v3SpotCounter">Destaque 1 de 5</span>
          <div class="v3-spot-dots" id="v3SpotDots">
            ${picks.map((_, i) => `<button type="button" class="v3-spot-dot ${i === 0 ? 'active' : ''}" data-sidx="${i}">${i + 1}</button>`).join('')}
          </div>
        </div>
        <div class="v3-spot-prog"><div class="v3-spot-prog-fill" id="v3SpotBar"></div></div>
      </div>
    `;

    const root = document.getElementById('v3SpotRoot');
    const imgEl = document.getElementById('v3SpotImg');
    const metaEl = document.getElementById('v3SpotMeta');
    const titleEl = document.getElementById('v3SpotTitle');
    const synEl = document.getElementById('v3SpotSyn');
    const buyEl = document.getElementById('v3SpotBuy');
    const steamEl = document.getElementById('v3SpotSteam');
    const catEl = document.getElementById('v3SpotCat');
    const cntEl = document.getElementById('v3SpotCounter');

    async function showSlide(nextIdx) {
      index = ((nextIdx % picks.length) + picks.length) % picks.length;
      const g = picks[index];
      imgEl.onerror = () => global.ECO.handleImgError(imgEl);
      imgEl.src = g.imageUrl || 'assets/capa_padrao.jpg';
      imgEl.alt = g.cleanName;
      metaEl.textContent = `${g.sourceName} · ${g.primaryGenre} · ${g.size} · ${g.date}`;
      titleEl.textContent = g.cleanName;
      buyEl.href = g.instantGamingUrl;
      steamEl.href = g.steamUrl;
      catEl.href = getCatalogHref(g.sourceId);
      cntEl.textContent = `Jogo aleatório ${index + 1} de ${picks.length} · AppID ${g.appId}`;

      container.querySelectorAll('.v3-spot-dot').forEach(b =>
        b.classList.toggle('active', Number(b.dataset.sidx) === index)
      );

      // Restart CSS progress animation seamlessly
      const bar = document.getElementById('v3SpotBar');
      if (bar) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }

      const fallback = `${g.cleanName} (${g.primaryGenre}): Versão ${g.version !== 'N/A' ? g.version : 'Release'}, tamanho ${g.size}, indexado em ${g.sourceName} (${g.date}). Veja detalhes na Steam ou compre via Instant-Gaming.`;
      if (synopsisCache.has(g.appId)) {
        synEl.textContent = synopsisCache.get(g.appId);
        return;
      }

      synEl.textContent = fallback;
      const steamData = await global.ECO.fetchSteamDetails(g.appId);
      const text = (steamData && steamData.short_description) ? steamData.short_description : fallback;
      synopsisCache.set(g.appId, text);
      if (picks[index] === g) synEl.textContent = text;
    }

    function startAuto() {
      stopAuto();
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;
      timer = setInterval(() => showSlide(index + 1), 6800);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    root.addEventListener('mouseenter', () => { root.classList.add('paused'); stopAuto(); });
    root.addEventListener('mouseleave', () => { root.classList.remove('paused'); startAuto(); });
    container.querySelectorAll('.v3-spot-dot').forEach(b => b.addEventListener('click', () => {
      showSlide(Number(b.dataset.sidx));
      startAuto();
    }));

    showSlide(0);
    startAuto();
  }

  global.ECO_V3 = {
    initDropdowns,
    syncDropdown,
    wireHeaderSearch,
    mountSpotlightBanner
  };
})(typeof window !== 'undefined' ? window : globalThis);
