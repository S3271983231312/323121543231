(function (global) {
  const GAMES_KEY = 'eco_v2_saved_games';

  function readMap(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function writeMap(key, map) {
    try {
      localStorage.setItem(key, JSON.stringify(map));
      return true;
    } catch {
      return false;
    }
  }

  function gameKey(game, srcId) {
    const cleanName = String(game.name || '').trim().toLowerCase();
    return `${srcId || 'src'}::${game.appId || ''}::${cleanName}`;
  }

  function getSavedGamesMap() {
    return readMap(GAMES_KEY);
  }

  function getSavedGamesList() {
    const map = getSavedGamesMap();
    return Object.values(map).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  }

  function isGameSaved(game, srcId) {
    const map = getSavedGamesMap();
    return Boolean(map[gameKey(game, srcId)]);
  }

  function toggleSavedGame(game, srcId, srcName, btnEl, onChange, theme) {
    const lang = (theme && theme.lang) || 'pt';
    const t = (global.ECO.i18n && global.ECO.i18n[lang]) || (global.ECO.i18n && global.ECO.i18n.pt) || {};
    const lblSave = t.cat_save_btn || 'Salvar';
    const lblSaved = t.cat_saved_btn_full || 'Salvo ★';
    const key = gameKey(game, srcId);
    const map = getSavedGamesMap();
    const wasSaved = Boolean(map[key]);
    const nextSaved = !wasSaved;

    if (btnEl) {
      btnEl.dataset.saved = nextSaved ? 'true' : 'false';
      btnEl.setAttribute('aria-pressed', nextSaved ? 'true' : 'false');
      btnEl.classList.toggle('is-saved', nextSaved);
      const compactStar = btnEl.classList.contains('eco-opt-btn');
      btnEl.textContent = compactStar ? (nextSaved ? '★' : lblSave) : (nextSaved ? lblSaved : lblSave);
    }

    if (nextSaved) {
      map[key] = {
        key,
        name: game.name,
        version: game.version,
        build: game.build,
        size: game.size,
        date: game.date,
        appId: game.appId,
        imageUrl: game.imageUrl,
        url: game.url,
        magnetUri: game.magnetUri,
        password: game.password,
        official: game.official,
        genres: game.genres,
        primaryGenre: game.primaryGenre,
        sourceId: srcId,
        sourceName: srcName || srcId,
        savedAt: Date.now()
      };
    } else {
      delete map[key];
    }

    const ok = writeMap(GAMES_KEY, map);
    if (!ok) {
      if (btnEl) {
        btnEl.dataset.saved = wasSaved ? 'true' : 'false';
        btnEl.setAttribute('aria-pressed', wasSaved ? 'true' : 'false');
        btnEl.classList.toggle('is-saved', wasSaved);
        const compactStar = btnEl.classList.contains('eco-opt-btn');
        btnEl.textContent = compactStar ? (wasSaved ? '★' : lblSave) : (wasSaved ? lblSaved : lblSave);
      }
      if (global.ECO_UI) global.ECO_UI.showToast(t.cat_save_err_toast || 'Não foi possível salvar no armazenamento local', theme);
      return wasSaved;
    }

    if (typeof onChange === 'function') onChange(Object.keys(map).length, nextSaved);
    if (global.ECO_UI) {
      const msgTpl = nextSaved ? (t.cat_saved_toast || '{name} salvo nos favoritos') : (t.cat_removed_toast || '{name} removido dos favoritos');
      global.ECO_UI.showToast(msgTpl.replace('{name}', game.name), theme);
    }
    return nextSaved;
  }

  function initPageTransitions() {
    document.body.classList.add('eco-v2-body');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    window.addEventListener('pageshow', () => {
      document.body.classList.remove('eco-leaving');
    });

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('magnet:') || href.startsWith('mailto:')) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      if (/^https?:\/\//i.test(href)) return;

      e.preventDefault();
      document.body.classList.add('eco-leaving');
      setTimeout(() => {
        window.location.href = link.href;
      }, 135);
    });
  }

  function renderCatalogCardSkeletons(count, cardClass) {
    const n = count || 8;
    const cls = cardClass || 'game-card';
    return Array.from({ length: n }).map(() => `
      <div class="${cls} eco-sk-card" aria-hidden="true">
        <div class="eco-sk eco-sk-cover"></div>
        <div style="padding:16px;display:flex;flex-direction:column;gap:10px;flex:1;">
          <div class="eco-sk eco-sk-title" style="width:86%;"></div>
          <div class="eco-sk eco-sk-title" style="width:54%;"></div>
          <div class="eco-sk eco-sk-line" style="width:72%;margin-top:4px;"></div>
          <div style="display:flex;gap:8px;margin-top:auto;padding-top:10px;">
            <div class="eco-sk eco-sk-btn" style="flex:1;"></div>
            <div class="eco-sk eco-sk-btn" style="width:86px;"></div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderPrincipalSkeletons(count, cardClass) {
    const n = count || 4;
    const cls = cardClass || 'src-card';
    return Array.from({ length: n }).map(() => `
      <div class="${cls} eco-sk-card" aria-hidden="true" style="min-height:232px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div class="eco-sk eco-sk-title" style="width:42%;"></div>
          <div class="eco-sk eco-sk-line" style="width:22%;"></div>
        </div>
        <div class="eco-sk eco-sk-line" style="width:94%;"></div>
        <div class="eco-sk eco-sk-line" style="width:76%;"></div>
        <div class="eco-sk eco-sk-line" style="width:62%;"></div>
        <div style="display:flex;gap:8px;margin-top:auto;padding-top:12px;">
          <div class="eco-sk eco-sk-btn" style="width:132px;"></div>
          <div class="eco-sk eco-sk-btn" style="width:92px;"></div>
        </div>
      </div>
    `).join('');
  }

  function renderEmptyState(opts) {
    const title = (opts && opts.title) || 'Nenhum resultado encontrado';
    const desc = (opts && opts.desc) || 'Ajuste os termos de pesquisa ou restaure os filtros para exibir os itens disponíveis.';
    const clearId = (opts && opts.clearId) || 'emptyResetBtn';
    const clearLabel = (opts && opts.clearLabel) || 'Limpar filtros';
    const extraHtml = (opts && opts.extraHtml) || '';

    return `
      <div class="eco-empty-state" role="status">
        <div class="eco-empty-icon" aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
            <path d="M8.5 11h5"></path>
          </svg>
        </div>
        <h3 class="eco-empty-title">${global.ECO.escapeHtml(title)}</h3>
        <p class="eco-empty-desc">${global.ECO.escapeHtml(desc)}</p>
        <div class="eco-empty-actions">
          <button type="button" class="eco-empty-primary" id="${global.ECO.escapeHtml(clearId)}">${global.ECO.escapeHtml(clearLabel)}</button>
          ${extraHtml}
        </div>
      </div>
    `;
  }

  global.ECO_V2 = {
    getSavedGamesMap,
    getSavedGamesList,
    isGameSaved,
    toggleSavedGame,
    initPageTransitions,
    renderCatalogCardSkeletons,
    renderPrincipalSkeletons,
    renderEmptyState
  };
})(typeof window !== 'undefined' ? window : globalThis);
