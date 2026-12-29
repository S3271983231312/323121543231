(function (global) {
  let _ecoIgSeq = 0;
  function makeIgSvg() {
    const idA = `ecoIgA_${++_ecoIgSeq}`;
    const idB = `ecoIgB_${_ecoIgSeq}`;
    return `<svg width="17" height="17" viewBox="0 0 324 348" fill="none" aria-hidden="true" style="flex-shrink:0;"><defs><linearGradient id="${idA}" x1="0" y1="348" x2="319" y2="167" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8a15"/><stop offset="1" stop-color="#ff3131"/></linearGradient><linearGradient id="${idB}" x1="11" y1="219" x2="97" y2="72" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff771b"/><stop offset="1" stop-color="#ff452b" stop-opacity="0"/></linearGradient></defs><g transform="matrix(1.013953 0 0 1.013953 .002702 -4.857437)"><path d="M50.082 4.795a16.72 16.72 0 0 0-7.939 2.242L8.391 26.51C.368 31.137-2.383 41.393 2.248 49.414c3.108 5.379 8.748 8.385 14.547 8.385a16.72 16.72 0 0 0 8.375-2.248l33.752-19.472c8.023-4.627 10.774-14.884 6.143-22.904-3.186-5.513-9.032-8.533-14.982-8.379zm84.151 48.289c-2.896 0-5.793.749-8.389 2.246L8.389 123.092c-8.025 4.63-10.774 14.884-6.141 22.904 3.108 5.379 8.748 8.385 14.547 8.385a16.72 16.72 0 0 0 8.373-2.248l109.063-62.922 134.232 77.443L33.556 302.176v-58.082l1.859-1.073-24.527-24.581-2.5 1.454c-5.192 2.995-8.389 8.531-8.389 14.521v96.801c0 5.991 3.197 11.526 8.389 14.521 2.596 1.498 5.493 2.246 8.391 2.246a16.77 16.77 0 0 0 8.389-2.246L310.41 181.172a16.77 16.77 0 0 0 8.391-14.52c.002-5.992-3.199-11.525-8.391-14.52l-83.609-48.236c-.179-.108-.36-.212-.543-.312L142.621 55.33a16.78 16.78 0 0 0-8.389-2.246z" fill="url(#${idA})"/><path d="M184.481 118.255L15.633 215.661l-6.096 3.57 24.019 24.863 184.483-106.478z" fill="url(#${idB})"/></g></svg>`;
  }

  function ensureToast(theme) {
    let t = document.getElementById('ecoToast');
    if (t) return t;
    t = document.createElement('div');
    t.id = 'ecoToast';
    t.setAttribute('role', 'status');
    t.style.cssText = [
      'position:fixed', 'bottom:20px', 'right:20px', 'z-index:160',
      'padding:10px 16px', 'border-radius:8px', 'font-size:13px', 'font-weight:600',
      'display:none', 'box-shadow:0 8px 24px rgba(0,0,0,0.28)',
      theme && theme.light
        ? 'background:#111827;color:#ffffff;border:1px solid rgba(0,0,0,0.12)'
        : 'background:var(--accent, #f4f4f5);color:var(--accent-ink, #09090b);border:1px solid var(--border, rgba(255,255,255,0.12))'
    ].join(';');
    document.body.appendChild(t);
    return t;
  }

  function showToast(msg, theme) {
    const t = ensureToast(theme);
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.style.display = 'none'; }, 2400);
  }

  function copyText(text, msg, theme) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(msg || 'Link magnet copiado para a área de transferência', theme);
  }

  function injectModalStyles(light) {
    if (document.getElementById('ecoSharedModalCss')) return;
    const s = document.createElement('style');
    s.id = 'ecoSharedModalCss';
    const bg = light ? '#ffffff' : 'var(--surface, #18181c)';
    const surf = light ? '#f4f4f0' : 'var(--surface-alt, #212126)';
    const ink = light ? '#111827' : 'var(--text, #fafafa)';
    const muted = light ? '#4b5563' : 'var(--muted, #a1a1aa)';
    const border = light ? '#d8dce2' : 'var(--border, rgba(255,255,255,0.12))';
    const accent = light ? '#15803d' : 'var(--accent, #ffffff)';
    const accentInk = light ? '#ffffff' : 'var(--accent-ink, #070709)';

    s.textContent = `
      .eco-m-bg {
        position: fixed; inset: 0; z-index: 140;
        background: ${light ? 'rgba(17,24,39,0.45)' : 'var(--backdrop-bg, rgba(0,0,0,0.78))'};
        backdrop-filter: blur(8px);
        display: none; align-items: center; justify-content: center; padding: 18px;
      }
      .eco-m-bg.open { display: flex; }
      @keyframes ecoModalIn {
        from { opacity: 0; transform: translateY(10px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .eco-m-bg.open .eco-m-card {
        animation: ecoModalIn 210ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .eco-m-card {
        width: 100%; max-width: 1020px; max-height: 88vh; overflow-y: auto; overflow-x: hidden;
        background: ${bg}; color: ${ink}; border: 1px solid ${light ? border : 'var(--border, rgba(255,255,255,0.14))'};
        border-radius: 14px; padding: 26px; position: relative;
        font-family: inherit; font-size: 14px; line-height: 1.5;
        scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.18) transparent;
      }
      .eco-m-card::-webkit-scrollbar { width: 8px; }
      .eco-m-card::-webkit-scrollbar-track { background: transparent; }
      .eco-m-card::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.16); border-radius: 999px; }
      .eco-m-card::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.34); }
      .eco-ig-pill {
        height: 34px; padding: 0 11px; border-radius: 8px; min-width: 0; max-width: 100%;
        border: 1px solid var(--ig-border, rgba(255, 84, 0, 0.36));
        background: var(--ig-bg, rgba(255, 84, 0, 0.1)); color: var(--ig-text, ${ink});
        font-family: inherit; font-size: 13px; font-weight: 600;
        text-decoration: none; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      }
      .eco-ig-price { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .eco-ig-pill:hover { border-color: #ff5400; background: var(--ig-bg-hover, rgba(255, 84, 0, 0.18)); }
      .eco-m-sm { max-width: 520px; }
      .eco-m-top {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; padding-bottom: 14px; border-bottom: 1px solid ${border}; margin-bottom: 18px;
      }
      .eco-m-top h3 { font-size: 18px; font-weight: 700; margin: 0; color: ${ink}; min-width: 0; flex: 1; overflow-wrap: anywhere; }
      .eco-m-close {
        background: ${surf}; color: ${ink}; border: 1px solid ${border}; flex-shrink: 0;
        border-radius: 8px; padding: 5px 12px; cursor: pointer; font-size: 13px; font-family: inherit;
      }
      .eco-m-close:hover { border-color: var(--border-strong, rgba(255,255,255,0.36)); }
      .eco-m-searchbar { display: flex; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
      .eco-m-searchbar input {
        flex: 1; min-width: 180px; height: 42px; padding: 0 14px; border-radius: 8px;
        border: 1px solid ${border}; background: ${surf}; color: ${ink}; font-size: 14px; font-family: inherit;
      }
      .eco-m-btn {
        height: 42px; padding: 0 16px; border-radius: 8px; border: none;
        background: ${accent}; color: ${accentInk}; font-size: 13px; font-weight: 700;
        cursor: pointer; font-family: inherit; white-space: nowrap; text-decoration: none;
        display: inline-flex; align-items: center; justify-content: center;
        transition: background-color 160ms ease, opacity 160ms ease;
      }
      .eco-m-btn:hover { background: ${light ? accent : 'var(--accent-hover, #e4e4e7)'}; opacity: 0.94; }
      .eco-m-btn-sec {
        height: 34px; padding: 0 12px; border-radius: 8px; border: 1px solid ${border};
        background: ${surf}; color: ${ink}; font-size: 13px; font-weight: 500;
        cursor: pointer; font-family: inherit; text-decoration: none;
        display: inline-flex; align-items: center; justify-content: center; white-space: nowrap;
      }
      .eco-s-group { border-top: 1px solid ${border}; padding: 14px 0; }
      .eco-s-head {
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 12px;
        margin-bottom: 8px; cursor: pointer; user-select: none;
        padding: 4px 6px; margin-left: -6px; margin-right: -6px; border-radius: 8px;
        transition: background-color 150ms ease;
      }
      .eco-s-head:hover { background: var(--border-soft, rgba(255,255,255,0.04)); }
      .eco-s-head-left { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 8px; min-width: 0; flex: 1 1 auto; }
      .eco-s-head-left strong { color: ${ink}; font-weight: 700; font-size: 15px; overflow-wrap: anywhere; }
      .eco-s-group-meta { flex-shrink: 0; margin-left: auto; max-width: 100%; }
      .eco-s-group-meta a { white-space: nowrap; }
      .eco-s-chev {
        width: 16px; height: 16px; color: ${muted}; flex-shrink: 0;
        transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms ease;
      }
      .eco-s-head:hover .eco-s-chev { color: ${ink}; }
      .eco-s-group.is-collapsed .eco-s-chev { transform: rotate(-90deg); }
      .eco-s-group.is-collapsed .eco-s-rows { display: none; }
      .eco-s-group.is-collapsed .eco-s-head { margin-bottom: 0; }
      .eco-s-rows { display: flex; flex-direction: column; gap: 6px; }
      .eco-s-row {
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
        padding: 9px 12px; border-radius: 8px; background: ${surf}; min-width: 0;
      }
      .eco-s-info { flex: 1 1 200px; min-width: 0; }
      .eco-s-title { font-weight: 600; word-break: break-word; overflow-wrap: anywhere; }
      .eco-s-acts { display: flex; gap: 8px; flex-shrink: 0; align-items: center; flex-wrap: wrap; max-width: 100%; }
      .eco-s-acts .eco-m-btn { height: 34px; }
      .eco-s-meta { font-size: 13px; color: ${muted}; }
      @media (max-width: 640px) {
        .eco-m-bg { padding: 8px; }
        .eco-m-card { padding: 15px 13px; max-height: 92vh; border-radius: 12px; }
        .eco-m-top { gap: 8px; padding-bottom: 12px; margin-bottom: 14px; }
        .eco-m-top h3 { font-size: 16px; line-height: 1.25; }
        .eco-m-searchbar { flex-direction: column; gap: 8px; }
        .eco-m-searchbar input { width: 100%; min-width: 0; }
        .eco-m-searchbar .eco-m-btn { width: 100%; height: 40px; }
        .eco-s-row { flex-direction: column; align-items: stretch; gap: 10px; padding: 10px 11px; }
        .eco-s-info { flex: none; width: 100%; }
        .eco-s-acts { width: 100%; flex-shrink: 1; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 7px; }
        .eco-s-acts .eco-m-btn { grid-column: 1 / -1; order: -1; width: 100%; height: 38px; }
        .eco-s-acts .eco-ig-pill { width: 100%; justify-content: center; overflow: hidden; }
      }
      @media (max-width: 460px) {
        .eco-s-group-meta { width: 100%; margin-left: 0; padding-left: 24px; }
      }
    `;
    document.head.appendChild(s);
  }

  function attachPrincipalModals(options) {
    const light = Boolean(options && options.light);
    const getLang = (options && options.getLang) || (() => 'pt');
    const getCatalogHref = (options && options.getCatalogHref) || ((id) => global.ECO.getCatalogHref(id));
    injectModalStyles(light);

    const searchBg = document.createElement('div');
    searchBg.className = 'eco-m-bg';
    searchBg.id = 'ecoGlobalSearchModal';
    searchBg.setAttribute('role', 'dialog');
    searchBg.setAttribute('aria-modal', 'true');
    searchBg.innerHTML = `
      <div class="eco-m-card">
        <div class="eco-m-top">
          <h3 id="ecoGsTitle">Localizar Jogo nos 8 Catálogos</h3>
          <button type="button" class="eco-m-close" id="ecoGsClose">Fechar</button>
        </div>
        <div class="eco-m-searchbar">
          <input type="text" id="ecoGsInput" placeholder="Digite o nome do jogo (ex: Grand Theft Auto VI, Elden Ring...)" autocomplete="off">
          <button type="button" class="eco-m-btn" id="ecoGsBtn">Buscar</button>
        </div>
        <div id="ecoGsOut" class="eco-s-meta"></div>
      </div>
    `;

    document.body.appendChild(searchBg);

    async function runGlobalSearch() {
      const lang = getLang();
      const t = global.ECO.i18n[lang] || global.ECO.i18n.pt;
      const totalStr = (global.ECO.totalGamesAllCatalogs || 43686).toLocaleString('pt-BR');
      const q = document.getElementById('ecoGsInput').value.trim();
      const out = document.getElementById('ecoGsOut');
      if (q.length < 2) {
        out.innerHTML = `<p class="eco-s-meta">${global.ECO.escapeHtml(t.modal_min_chars || 'Digite pelo menos 2 caracteres.')}</p>`;
        return;
      }
      out.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:10px;padding:6px 0;" aria-label="Carregando resultados">
          <div style="font-size:13px;color:inherit;opacity:.75;">${global.ECO.escapeHtml(t.modal_searching || 'Consultando os 8 catálogos indexados...')}</div>
          ${[1, 2, 3].map(() => `
            <div class="eco-s-row" style="min-height:54px;">
              <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
                <div style="height:14px;width:54%;border-radius:4px;background:rgba(148,163,184,0.22);"></div>
                <div style="height:12px;width:34%;border-radius:4px;background:rgba(148,163,184,0.14);"></div>
              </div>
              <div style="height:32px;width:82px;border-radius:6px;background:rgba(148,163,184,0.18);"></div>
            </div>
          `).join('')}
        </div>
      `;
      const groups = await global.ECO.searchAllCatalogs(q);
      if (!groups.length) {
        const sub = (t.no_games_sub || 'Não localizamos "{q}" nos {count} jogos indexados.')
          .replace('{q}', global.ECO.escapeHtml(q))
          .replace('{count}', totalStr);
        out.innerHTML = `
          <div style="padding:28px 18px;text-align:center;border:1px solid rgba(148,163,184,0.2);border-radius:10px;">
            <div style="font-size:16px;font-weight:600;margin-bottom:6px;">${global.ECO.escapeHtml(t.no_games || 'Nenhum resultado encontrado')}</div>
            <p class="eco-s-meta" style="margin:0 0 12px;">${sub}</p>
            <button type="button" class="eco-m-btn-sec" id="ecoGsClearBtn">${global.ECO.escapeHtml(t.reset_filters || 'Limpar busca')}</button>
          </div>
        `;
        const clr = document.getElementById('ecoGsClearBtn');
        if (clr) {
          clr.addEventListener('click', () => {
            const inp = document.getElementById('ecoGsInput');
            inp.value = '';
            inp.focus();
            out.innerHTML = `<p class="eco-s-meta">${global.ECO.escapeHtml(t.modal_placeholder || '')}</p>`;
          });
        }
        return;
      }
      const totalHits = groups.reduce((s, g) => s + g.matches.length, 0);
      const hitPool = [];
      const igQueries = [];
      const summaryHtml = (t.modal_results_summary || '<strong>{hits}</strong> resultado(s) em <strong>{cats}</strong> catálogo(s):')
        .replace('{hits}', totalHits)
        .replace('{cats}', groups.length);
      const copyLbl = t.modal_copy || 'Copiar';
      const copiedLbl = t.modal_copied || 'Copiado ✓';
      const buyLbl = t.modal_buy || 'Comprar';
      const openCatLbl = t.modal_open_catalog || 'Abrir catálogo →';
      const viewAllLbl = t.modal_view_all || 'Ver todos no catálogo →';

      out.innerHTML = `
        <p class="eco-s-meta" style="margin-bottom:10px;">${summaryHtml}</p>
        ${groups.map(grp => `
          <div class="eco-s-group">
            <div class="eco-s-head" role="button" tabindex="0" aria-expanded="true">
              <div class="eco-s-head-left">
                <svg class="eco-s-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                <strong>${global.ECO.escapeHtml(grp.source.name)}</strong>${grp.source.id === 'onlinefix' ? `<span class="eco-s-meta"> · ${global.ECO.escapeHtml(t.password_label || 'Senha')}: online-fix.me</span>` : ''}
              </div>
              <span class="eco-s-meta eco-s-group-meta">${grp.matches.length} ${global.ECO.escapeHtml(t.games_count || 'jogos')} · <a href="${global.ECO.escapeHtml(getCatalogHref(grp.source.id))}" target="_blank" rel="noopener" style="color:var(--text, #ffffff);font-weight:600;text-decoration:none;">${global.ECO.escapeHtml(openCatLbl)}</a></span>
            </div>
            <div class="eco-s-rows">
              ${grp.matches.slice(0, 12).map(m => {
                const hid = hitPool.push(m.magnetUri || m.url) - 1;
                const buyHref = global.ECO.getBuyUrl
                  ? global.ECO.getBuyUrl(m.url || m.magnetUri)
                  : (m.url || m.magnetUri || '#');
                const cleanQ = global.ECO.cleanGameTitle ? global.ECO.cleanGameTitle(m.name) : m.name;
                if (cleanQ && igQueries.indexOf(cleanQ) === -1 && igQueries.length < 18) igQueries.push(cleanQ);
                const igHref = global.ECO.getInstantGamingUrl ? global.ECO.getInstantGamingUrl(m.name) : 'https://www.instant-gaming.com/pt/?igr=gamer-80b395a';
                return `
                <div class="eco-s-row">
                  <div class="eco-s-info">
                    <div class="eco-s-title">${global.ECO.escapeHtml(m.name)}</div>
                    <div class="eco-s-meta">${m.version !== 'N/A' ? 'v' + global.ECO.escapeHtml(m.version.replace(/^v/i, '')) : 'Release'}${m.build && m.build !== 'N/A' ? ' · Build ' + global.ECO.escapeHtml(m.build) : ''} · ${global.ECO.escapeHtml(m.size)}</div>
                  </div>
                  <div class="eco-s-acts">
                    <a class="eco-ig-pill" href="${global.ECO.escapeHtml(igHref)}" target="_blank" rel="noopener" title="Instant-Gaming" data-ig-q="${global.ECO.escapeHtml(cleanQ)}">
                      ${makeIgSvg()}
                      <span class="eco-ig-price">Instant-Gaming</span>
                    </a>
                    <button type="button" class="eco-m-btn-sec" data-hit="${hid}">${global.ECO.escapeHtml(copyLbl)}</button>
                    <a class="eco-m-btn" href="${global.ECO.escapeHtml(buyHref)}" target="_blank" rel="noopener">${global.ECO.escapeHtml(buyLbl)}</a>
                  </div>
                </div>
                `;
              }).join('')}
              ${grp.matches.length > 12 ? `<div class="eco-s-meta" style="padding:4px 0;">${global.ECO.escapeHtml((t.modal_more_in_cat || '+{n} jogos adicionais neste catálogo.').replace('{n}', grp.matches.length - 12))} <a href="${global.ECO.escapeHtml(getCatalogHref(grp.source.id))}" target="_blank" rel="noopener" style="color:inherit;font-weight:600;">${global.ECO.escapeHtml(viewAllLbl)}</a></div>` : ''}
            </div>
          </div>
        `).join('')}
      `;

      out.querySelectorAll('.eco-s-head').forEach(head => {
        const toggle = () => {
          const grp = head.closest('.eco-s-group');
          if (!grp) return;
          const collapsed = grp.classList.toggle('is-collapsed');
          head.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        };
        head.addEventListener('click', e => {
          if (e.target.closest('a')) return;
          toggle();
        });
        head.addEventListener('keydown', e => {
          if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) {
            e.preventDefault();
            toggle();
          }
        });
      });

      out.querySelectorAll('[data-hit]').forEach(btn => {
        btn.addEventListener('click', () => {
          btn.textContent = copiedLbl;
          clearTimeout(btn._tm);
          btn._tm = setTimeout(() => { btn.textContent = copyLbl; }, 1800);
          copyText(hitPool[Number(btn.dataset.hit)], t.copy_toast || 'Link copiado para a área de transferência', { light });
        });
      });

      if (global.ECO.fetchInstantGamingPrice) {
        igQueries.forEach(cq => {
          global.ECO.fetchInstantGamingPrice(cq).then(ig => {
            if (ig && ig.ok && ig.price_formatted) {
              out.querySelectorAll('[data-ig-q]').forEach(el => {
                if (el.getAttribute('data-ig-q') === cq) {
                  const p = el.querySelector('.eco-ig-price');
                  if (p) p.textContent = ig.price_formatted;
                  if (ig.url) el.href = global.ECO.appendIgAffiliate(ig.url);
                }
              });
            }
          });
        });
      }
    }

    const esc = global.ECO.escapeHtml;
    const cleanSpec = (v) => (v && v !== 'N/A' && String(v).trim() !== '' && v !== '-') ? String(v).trim() : 'Indisponível';
    const randomCtrl = createMonolitoController({
      light,
      v4: true,
      randomMode: true,
      getLang,
      getCatalogHref
    });
    let lastRandomKey = '';

    async function rollAndOpenRandomGame(diceCtrl) {
      const t = (global.ECO.i18n && global.ECO.i18n[getLang()]) || global.ECO.i18n.pt || {};
      const picked = global.ECO.pickRandomGame ? await global.ECO.pickRandomGame(lastRandomKey) : null;
      if (!picked || !picked.game) {
        showToast(t.no_games || 'Nenhum jogo disponível no momento.', { light });
        return;
      }
      lastRandomKey = `${picked.source.id}::${picked.game.idx}::${picked.game.name}`;
      searchBg.classList.remove('open');
      randomCtrl.openGameModal(picked.game, picked.source, {
        onRollRandom: async () => rollAndOpenRandomGame()
      });
    }

    document.getElementById('ecoGsClose').addEventListener('click', () => searchBg.classList.remove('open'));
    searchBg.addEventListener('click', e => { if (e.target === searchBg) searchBg.classList.remove('open'); });
    document.getElementById('ecoGsBtn').addEventListener('click', runGlobalSearch);
    document.getElementById('ecoGsInput').addEventListener('keydown', e => { if (e.key === 'Enter') runGlobalSearch(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        searchBg.classList.remove('open');
      }
    });

    return {
      openRandomGameModal: (game, source) => {
        if (!game) return;
        lastRandomKey = `${source ? source.id : ''}::${game.idx}::${game.name}`;
        searchBg.classList.remove('open');
        randomCtrl.openGameModal(game, source, {
          onRollRandom: async () => rollAndOpenRandomGame()
        });
      },
      rollRandomGame: () => rollAndOpenRandomGame(),
      getLastRandomKey: () => lastRandomKey,
      openGlobalSearch: function (prefill) {
        const t = global.ECO.i18n[getLang()] || global.ECO.i18n.pt;
        const totalStr = (global.ECO.totalGamesAllCatalogs || 43686).toLocaleString('pt-BR');
        document.getElementById('ecoGsTitle').textContent = t.modal_title;
        document.getElementById('ecoGsClose').textContent = t.modal_close || 'Fechar';
        document.getElementById('ecoGsInput').placeholder = t.modal_search_placeholder;
        document.getElementById('ecoGsBtn').textContent = (t.modal_search_btn || 'Buscar em {count} jogos').replace('{count}', totalStr);
        if (!prefill) {
          document.getElementById('ecoGsOut').textContent = t.modal_placeholder || 'Pesquisa em tempo real nos 8 catálogos indexados.';
        }
        searchBg.classList.add('open');
        if (prefill) {
          document.getElementById('ecoGsInput').value = prefill;
          runGlobalSearch();
        } else {
          setTimeout(() => document.getElementById('ecoGsInput').focus(), 40);
        }
      }
    };
  }

  function getYtSvg(size) {
    const s = size || 17;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true" style="flex-shrink:0;"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`;
  }

  function getSteamSvg(size) {
    const s = size || 16;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0;"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .127.003.19.008l2.861-4.142V8.91a4.528 4.528 0 0 1 4.524-4.524c2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396a3.406 3.406 0 0 1-3.346-2.793L.381 15.27C1.77 20.303 6.447 24 11.979 24c6.627 0 12-5.373 12-12s-5.373-12-12-12zM7.54 18.21l-1.473-.61a2.54 2.54 0 0 0 4.819-.54 2.544 2.544 0 0 0-2.541-2.543c-.217 0-.427.028-.629.078l1.522.629a1.869 1.869 0 0 1-1.425 3.46c-.09-.037-.182-.082-.273-.122zm11.247-9.297a3.02 3.02 0 0 0-3.016-3.016 3.02 3.02 0 0 0-3.016 3.016 3.02 3.02 0 0 0 3.016 3.016 3.02 3.02 0 0 0 3.016-3.016zm-5.284 0c0-1.257 1.019-2.275 2.273-2.275 1.255 0 2.273 1.018 2.273 2.275a2.273 2.273 0 0 1-2.273 2.273 2.273 2.273 0 0 1-2.273-2.273z"/></svg>`;
  }

  function getStarSvg(filled) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
  }

  function getExpandSvg() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`;
  }

  function createMonolitoController(options) {
    const light = Boolean(options && options.light);
    const v4 = Boolean(options && options.v4);
    const randomMode = Boolean(options && options.randomMode);
    const getLang = (options && options.getLang) || (() => 'pt');
    const getCatalogHref = (options && options.getCatalogHref) || ((id) => global.ECO.getCatalogHref(id));
    injectModalStyles(light);

    const gameBg = document.createElement('div');
    gameBg.className = `eco-m-bg${v4 ? ' is-monolito' : ''}${randomMode ? ' is-random' : ''}`;
    gameBg.id = 'ecoGameModal';
    gameBg.setAttribute('role', 'dialog');
    gameBg.setAttribute('aria-modal', 'true');
    gameBg.innerHTML = `
      <div class="eco-m-card${v4 ? ' is-monolito' : ''}" id="ecoGmCardShell">
        <div class="eco-m-top" id="ecoGmHeader">
          <h3 id="ecoGmHeaderTitle">${randomMode ? 'Jogo Aleatório' : 'Detalhes do Jogo & Loja'}</h3>
          <div class="eco-m-top-actions">
            ${randomMode ? '<button type="button" class="eco-dice-btn is-modal-dice" id="ecoModalDiceBtn" aria-label="Sortear outro jogo" title="Sortear outro jogo"></button>' : ''}
            <button type="button" class="eco-m-close" id="ecoGmClose">Fechar</button>
          </div>
        </div>
        <div id="ecoGmBody"></div>
      </div>
    `;
    document.body.appendChild(gameBg);

    let activeToken = 0;
    let curGame = null;
    let curSource = null;
    let curSteam = null;
    let curIg = undefined;
    let curYt = undefined;
    let trailerActive = false;
    let galleryIdx = null;
    let rollHandler = (options && options.onRollRandom) || null;

    function closeGameModal() {
      activeToken++;
      trailerActive = false;
      galleryIdx = null;
      gameBg.classList.remove('open');
      const bodyEl = document.getElementById('ecoGmBody');
      if (bodyEl) {
        const ifr = bodyEl.querySelector('iframe');
        if (ifr) ifr.remove();
      }
    }

    document.getElementById('ecoGmClose').addEventListener('click', closeGameModal);
    gameBg.addEventListener('click', e => { if (e.target === gameBg) closeGameModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && gameBg.classList.contains('open')) closeGameModal();
    });

    if (randomMode) {
      const mDiceBtn = document.getElementById('ecoModalDiceBtn');
      if (mDiceBtn && global.ECO_V4 && typeof global.ECO_V4.createDiceControl === 'function') {
        global.ECO_V4.createDiceControl(mDiceBtn, async () => {
          if (typeof rollHandler === 'function') await rollHandler();
        });
      }
    }

    const esc = global.ECO.escapeHtml;
    const tr = () => (global.ECO.i18n && global.ECO.i18n[getLang()]) || (global.ECO.i18n && global.ECO.i18n.pt) || {};
    const cleanSpec = (v, t) => (v && v !== 'N/A' && String(v).trim() !== '' && v !== '-') ? String(v).trim() : ((t && t.cat_spec_unavailable) || 'Indisponível');

    function syncModalHeaderLocale() {
      const t = tr();
      const titleEl = document.getElementById('ecoGmHeaderTitle');
      const closeEl = document.getElementById('ecoGmClose');
      const diceEl = document.getElementById('ecoModalDiceBtn');
      if (titleEl) {
        const baseTitle = randomMode ? (t.random_modal_title || 'Jogo Aleatório') : (t.cat_modal_details_title || 'Detalhes do Jogo & Loja');
        titleEl.textContent = (randomMode && curSource) ? `${baseTitle} · ${curSource.name}` : baseTitle;
      }
      if (closeEl) closeEl.textContent = t.modal_close || 'Fechar';
      if (diceEl) {
        const lbl = t.dice_reroll_label || 'Sortear outro jogo';
        diceEl.setAttribute('aria-label', lbl);
        diceEl.setAttribute('title', lbl);
      }
    }

    function renderMonolito() {
      const bodyEl = document.getElementById('ecoGmBody');
      if (!bodyEl || !curGame) return;
      syncModalHeaderLocale();

      const lang = getLang();
      const numLocale = lang === 'en' ? 'en-US' : lang === 'es' ? 'es-ES' : lang === 'ru' ? 'ru-RU' : 'pt-BR';
      const t = tr();
      const genreMap = t.cat_genres || {};
      const unavailLbl = t.cat_spec_unavailable || 'Indisponível';
      const rawGenres = (curSteam && curSteam.genres && curSteam.genres.length) ? curSteam.genres : (curGame.genres || ['Outros']);
      const genres = rawGenres.map(g => genreMap[g] || g);
      const syn = (curSteam && curSteam.short_description)
        ? curSteam.short_description
        : (curGame.appId
          ? (t.cat_modal_loading_syn || 'Buscando sinopse oficial na Steam...')
          : (t.cat_modal_fallback_syn || 'Release indexado no catálogo {source}.').replace('{source}', curSource ? curSource.name : 'Ecológica Verde'));
      const recCount = curSteam && curSteam.recommendations ? Number(curSteam.recommendations) : 0;
      const steamReviewsHtml = recCount > 0
        ? `<div style="font-size:13px;color:var(--text, #fafafa);font-weight:600;">${esc((t.cat_modal_reviews_pos || 'Steam App · {count} avaliações positivas').replace('{count}', recCount.toLocaleString(numLocale)))}</div>`
        : `<div style="font-size:13px;color:var(--text, #fafafa);"><strong style="font-weight:600;">${esc(t.cat_modal_steam_app_lbl || 'Steam App · ')}</strong><span style="font-weight:400;color:var(--muted, #a1a1aa);">${esc(unavailLbl)}</span></div>`;

      const shots = (curSteam && curSteam.screenshots) ? curSteam.screenshots.slice(0, 6) : [];
      const coverLbl = t.cat_modal_cover || 'Capa do Jogo';
      const galleryItems = [{ type: 'cover', src: curGame.imageUrl || 'assets/capa_padrao.jpg', label: coverLbl }]
        .concat(shots.map((s, idx) => ({ type: 'shot', src: s.full || s.thumb, thumb: s.thumb, label: (t.cat_modal_shot || 'Captura {n}').replace('{n}', String(idx + 1)) })));

      const cleanAppId = String(curGame.appId || '').trim();
      const hasAppId = Boolean(cleanAppId && /^\d+$/.test(cleanAppId));
      const activeImg = (galleryIdx !== null && galleryItems[galleryIdx]) ? galleryItems[galleryIdx] : null;
      const viewerOpen = Boolean((trailerActive && curYt && curYt.ok) || activeImg);

      const buyHref = global.ECO.getBuyUrl
        ? global.ECO.getBuyUrl(curGame.url || curGame.magnetUri)
        : (curGame.url || curGame.magnetUri || '#');
      const copyMagnet = curGame.magnetUri || curGame.url || '#';
      const igHref = (curIg && curIg.ok && curIg.url)
        ? global.ECO.appendIgAffiliate(curIg.url)
        : global.ECO.getInstantGamingUrl(curGame.name);
      const igTxt = (curIg && curIg.ok && curIg.price_formatted)
        ? curIg.price_formatted
        : (curIg === undefined ? '...' : (t.cat_modal_ig_offer || 'IG · Oferta'));
      const ytLabel = trailerActive
        ? (t.cat_modal_close_trailer || 'Fechar trailer')
        : (curYt && curYt.ok
          ? (t.cat_modal_trailer || 'Trailer')
          : (curYt === undefined ? (t.cat_modal_trailer_loading || 'Trailer...') : (t.cat_modal_search_trailer || 'Buscar Trailer ↗')));

      const sid = curGame.sourceId || (curSource && curSource.id) || 'byxatab';
      const saved = Boolean(global.ECO_V2 && global.ECO_V2.isGameSaved(curGame, sid));
      const openCatUrl = getCatalogHref(sid);
      const openCatTxt = t.random_open_catalog || 'Abrir catálogo';

      const rows = [
        { k: t.cat_catalog_lbl || 'Catálogo', v: (curSource && curSource.name) || cleanSpec(curGame.sourceName, t) },
        { k: t.cat_spec_version || 'Versão', v: cleanSpec(curGame.version, t) },
        { k: t.cat_spec_build || 'Build', v: cleanSpec(curGame.build, t) },
        { k: t.cat_spec_size || 'Tamanho', v: cleanSpec(curGame.size, t) },
        { k: t.cat_spec_posted || 'Postado em', v: cleanSpec(curGame.date, t) },
        { k: t.cat_modal_appid || 'AppID Steam', v: cleanSpec(curGame.appId, t) }
      ];
      if (curSteam && curSteam.developers && curSteam.developers.length) rows.push({ k: t.hero_studio || 'Estúdio', v: curSteam.developers.join(', ') });
      if (curSteam && curSteam.release_date) rows.push({ k: t.cat_modal_release || 'Lançamento', v: curSteam.release_date });
      if (curGame.password) rows.push({ k: t.password_label || 'Senha', v: curGame.password });
      if (curGame.official) {
        const offVal = curGame.official === 'Sim' ? (t.cat_yes || 'Sim') : curGame.official === 'Não' ? (t.cat_no || 'Não') : curGame.official;
        rows.push({ k: t.cat_official_servers || 'Servidores Oficiais', v: offVal });
      }

      const kvHtml = rows.map(r => {
        const empty = r.v === unavailLbl;
        return `<div class="eco-v4-kv-row"><span>${esc(r.k)}</span><strong class="${empty ? 'is-empty' : 'num'}">${esc(r.v)}</strong></div>`;
      }).join('');

      bodyEl.innerHTML = `
        <div class="eco-v4-top">
          <button type="button" class="eco-v4-thumb-btn ${galleryIdx === 0 ? 'is-active' : ''}" data-eco-v4img="0" title="${esc(t.cat_modal_zoom_cover || 'Ampliar capa')}">
            <img class="eco-v4-thumb" src="${esc(curGame.imageUrl || 'assets/capa_padrao.jpg')}" alt="${esc(curGame.name)}" referrerpolicy="no-referrer" onerror="ECO.handleImgError(this)">
            <span class="eco-v4-zoom-hint">${getExpandSvg()}</span>
          </button>

          <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
            <h2 class="eco-v4-title">${esc(curGame.name)}</h2>
            <div style="font-size:13px;color:var(--muted, #a1a1aa);font-weight:500;">${esc(genres.slice(0, 4).join(' · '))}</div>
            ${steamReviewsHtml}
          </div>

          <div class="eco-v4-dock">
            <a class="eco-v4-btn-primary" href="${esc(buyHref)}" target="_blank" rel="noopener">${esc(t.hero_buy_game || 'Comprar Jogo')}</a>
            <button type="button" class="eco-v4-btn-copy" id="ecoGmCopy">${esc(t.cat_modal_copy_magnet || 'Copiar Magnet Link')}</button>
            <div class="eco-v4-store-row ${hasAppId ? '' : 'is-single'}">
              <a class="eco-v4-btn-ig" href="${esc(igHref)}" target="_blank" rel="noopener" title="${esc(t.cat_ig_consult || 'Consultar na Instant-Gaming')}">
                ${makeIgSvg()}<span>${esc(igTxt)}</span>
              </a>
              ${hasAppId ? `<a class="eco-v4-btn-steam" href="https://store.steampowered.com/app/${esc(cleanAppId)}/" target="_blank" rel="noopener" title="${esc(t.cat_modal_steam_title || 'Ver página oficial na Steam')}">${getSteamSvg(16)}<span>Steam ↗</span></a>` : ''}
            </div>
            <div class="eco-v4-media-row">
              <button type="button" class="eco-v4-yt-btn ${trailerActive ? 'is-playing' : ''}" id="ecoGmYtBtn" title="${esc(t.cat_modal_yt_title || 'Assistir Trailer no YouTube')}">
                ${getYtSvg(17)}<span>${esc(ytLabel)}</span>
              </button>
              <button type="button" class="eco-v4-fav-btn ${saved ? 'is-saved' : ''}" id="ecoGmSaveBtn" title="${esc(saved ? (t.cat_modal_fav_remove || 'Remover dos Favoritos') : (t.cat_modal_fav_add || 'Salvar nos Favoritos'))}" aria-label="${esc(t.cat_modal_fav_add || 'Salvar nos Favoritos')}">
                ${getStarSvg(saved)}
              </button>
            </div>
          </div>
        </div>

        ${viewerOpen ? `
          <div class="eco-v4-drawer" id="ecoGmDrawer">
            ${trailerActive && curYt && curYt.ok ? `
              <div class="eco-v4-stage is-compact is-video">
                <iframe src="${esc(curYt.embedUrl)}" title="${esc(curYt.title || 'YouTube Trailer')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
              </div>
            ` : `
              <div class="eco-v4-stage" style="${activeImg.type === 'shot' && activeImg.thumb ? `background: var(--stage-bg, #0d0d10) url('${esc(activeImg.thumb)}') center / cover no-repeat;` : ''}">
                ${activeImg.type === 'cover' ? `<div class="eco-v4-stage-blur" style="background-image:url('${esc(activeImg.src)}')"></div>` : ''}
                <img class="eco-v4-main-img ${activeImg.type === 'cover' ? 'is-cover-contain' : ''}" src="${esc(activeImg.src)}" alt="${esc(activeImg.label)}" referrerpolicy="no-referrer" onerror="ECO.handleImgError(this)">
                ${galleryItems.length > 1 ? `
                  <div class="eco-v4-stage-nav">
                    <button type="button" class="eco-v4-stage-arrow" data-eco-v4step="-1" aria-label="${esc(t.cat_modal_prev_img || 'Imagem anterior')}">‹</button>
                    <button type="button" class="eco-v4-stage-arrow" data-eco-v4step="1" aria-label="${esc(t.cat_modal_next_img || 'Próxima imagem')}">›</button>
                  </div>
                ` : ''}
                <button type="button" class="eco-v4-close-viewer" id="ecoGmCloseViewer">${esc(t.cat_modal_close_img || 'Fechar imagem ✕')}</button>
                <span class="eco-v4-stage-count num">${String(galleryIdx + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}</span>
              </div>
            `}
          </div>
        ` : ''}

        <div class="eco-v4-cols">
          <div>
            <p class="eco-v4-syn">${esc(syn)}</p>
            ${shots.length ? `
              <div class="eco-v4-ss-row">
                ${shots.map((s, idx) => `
                  <button type="button" class="eco-v4-ss-btn ${galleryIdx === idx + 1 ? 'is-active' : ''}" data-eco-v4img="${idx + 1}" title="${esc((t.cat_modal_zoom_shot || 'Clique para ampliar captura {n}').replace('{n}', String(idx + 1)))}">
                    <img src="${esc(s.thumb)}" alt="${esc((t.cat_modal_shot || 'Captura {n}').replace('{n}', String(idx + 1)))}" referrerpolicy="no-referrer" onerror="ECO.handleImgError(this)">
                    <span class="eco-v4-zoom-hint">${getExpandSvg()}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
            <div class="eco-v4-legal" role="note">
              <strong>${esc(t.cat_modal_legal_title || 'Aviso Legal')}</strong>
              <span>${esc(t.cat_modal_legal_body || 'A Ecológica Verde atua exclusivamente como indexadora de links públicos. Nenhum arquivo é hospedado em nossos servidores.')}</span>
            </div>
          </div>

          <div class="eco-v4-cols-right">
            <div class="eco-v4-kv-list">${kvHtml}</div>
            <div class="eco-v4-cols-right-links">
              ${randomMode && curSource ? `<a class="eco-v4-donate-link" href="${esc(openCatUrl)}" target="_blank" rel="noopener">${esc(openCatTxt)} (${esc(curSource.name)}) ↗</a>` : ''}
              ${curSource && curSource.donateUrl ? `<a class="eco-v4-donate-link" href="${esc(curSource.donateUrl)}" target="_blank" rel="noopener">${esc((t.cat_modal_support_source || 'Apoiar fonte ({name}) ↗').replace('{name}', curSource.name))}</a>` : ''}
            </div>
          </div>
        </div>
      `;

      const cp = document.getElementById('ecoGmCopy');
      if (cp) cp.addEventListener('click', () => copyText(copyMagnet, t.copy_toast || 'Link magnet copiado para a área de transferência', { light }));

      const sv = document.getElementById('ecoGmSaveBtn');
      if (sv && global.ECO_V2) {
        sv.addEventListener('click', () => {
          global.ECO_V2.toggleSavedGame(curGame, sid, curGame.sourceName || (curSource && curSource.name) || (t.cat_catalog_lbl || 'Catálogo'), null, () => {
            try { window.dispatchEvent(new CustomEvent('eco:saved-changed')); } catch (_) {}
            renderMonolito();
          }, { light, lang: getLang() });
        });
      }

      const ytBtn = document.getElementById('ecoGmYtBtn');
      if (ytBtn) {
        ytBtn.addEventListener('click', async () => {
          if (trailerActive) {
            trailerActive = false;
            renderMonolito();
            return;
          }
          galleryIdx = null;
          if (!curYt && global.ECO.fetchYouTubeTrailer) {
            curYt = await global.ECO.fetchYouTubeTrailer(curGame.name);
          }
          if (curYt && curYt.ok && curYt.embedUrl) {
            trailerActive = true;
            renderMonolito();
          } else {
            const su = (curYt && curYt.search_url) || global.ECO.getYouTubeSearchUrl(curGame.name);
            window.open(su, '_blank', 'noopener');
          }
        });
      }

      bodyEl.querySelectorAll('[data-eco-v4img]').forEach(b => b.addEventListener('click', () => {
        const idx = Number(b.dataset.ecoV4img);
        trailerActive = false;
        galleryIdx = (galleryIdx === idx) ? null : idx;
        renderMonolito();
      }));

      bodyEl.querySelectorAll('[data-eco-v4step]').forEach(b => b.addEventListener('click', () => {
        const total = galleryItems.length;
        if (galleryIdx === null) galleryIdx = 0;
        galleryIdx = (galleryIdx + Number(b.dataset.ecoV4step) + total) % total;
        renderMonolito();
      }));

      const closeViewer = document.getElementById('ecoGmCloseViewer');
      if (closeViewer) {
        closeViewer.addEventListener('click', () => {
          galleryIdx = null;
          renderMonolito();
        });
      }
    }

    return {
      refreshLocale: function () {
        if (gameBg.classList.contains('open') && curGame) {
          renderMonolito();
        } else {
          syncModalHeaderLocale();
        }
      },
      openGameModal: function (game, source, extra) {
        if (extra && typeof extra.onRollRandom === 'function') {
          rollHandler = extra.onRollRandom;
        }
        const token = ++activeToken;
        curGame = game;
        curSource = source;
        curSteam = null;
        curIg = undefined;
        curYt = undefined;
        trailerActive = false;
        galleryIdx = null;

        renderMonolito();
        const cardShell = document.getElementById('ecoGmCardShell');
        if (cardShell) cardShell.scrollTop = 0;
        gameBg.classList.add('open');

        if (global.ECO.fetchInstantGamingPrice) {
          global.ECO.fetchInstantGamingPrice(game.name).then(ig => {
            if (token !== activeToken) return;
            curIg = ig;
            if (!trailerActive) renderMonolito();
          });
        }
        if (global.ECO.fetchYouTubeTrailer) {
          global.ECO.fetchYouTubeTrailer(game.name).then(yt => {
            if (token !== activeToken) return;
            curYt = yt;
            if (!trailerActive) renderMonolito();
          });
        }
        if (game.appId && /^\d+$/.test(String(game.appId).trim())) {
          global.ECO.fetchSteamDetails(game.appId).then(det => {
            if (token !== activeToken) return;
            curSteam = det;
            if (det && Array.isArray(det.genres) && det.genres.length && global.ECO_GENRES && global.ECO_GENRES.saveSteamDetailsGenres) {
              const savedNew = global.ECO_GENRES.saveSteamDetailsGenres(game.appId, det.genres);
              if (savedNew) {
                try { window.dispatchEvent(new CustomEvent('eco:genres-updated')); } catch (_) {}
              }
            }
            if (!trailerActive) renderMonolito();
          });
        }
      }
    };
  }

  function attachCatalogModals(options) {
    return createMonolitoController({
      light: Boolean(options && options.light),
      v4: Boolean(options && options.v4),
      getLang: (options && options.getLang) || (() => 'pt'),
      randomMode: false
    });
  }

  global.ECO_UI = {
    copyText,
    showToast,
    attachPrincipalModals,
    attachCatalogModals
  };
})(typeof window !== 'undefined' ? window : globalThis);
