/* Wave 2 Shared Kit: Optimistic UI (Saved Games/Sources + Instant Copy), Skeletons, Empty States, Smooth Transitions */
(function (global) {
  const GAMES_KEY = 'eco_v2_saved_games';
  const SOURCES_KEY = 'eco_v2_saved_sources';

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

  /* Optimistic bookmark toggle for catalog cards with rollback guard */
  function toggleSavedGame(game, srcId, srcName, btnEl, onChange, theme) {
    const key = gameKey(game, srcId);
    const map = getSavedGamesMap();
    const wasSaved = Boolean(map[key]);
    const nextSaved = !wasSaved;

    // 1. Optimistic immediate UI update before persistence check
    if (btnEl) {
      btnEl.dataset.saved = nextSaved ? 'true' : 'false';
      btnEl.setAttribute('aria-pressed', nextSaved ? 'true' : 'false');
      btnEl.classList.toggle('is-saved', nextSaved);
      btnEl.textContent = nextSaved ? 'Salvo ★' : 'Salvar';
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
      // Rollback UI cleanly on storage failure
      if (btnEl) {
        btnEl.dataset.saved = wasSaved ? 'true' : 'false';
        btnEl.setAttribute('aria-pressed', wasSaved ? 'true' : 'false');
        btnEl.classList.toggle('is-saved', wasSaved);
        btnEl.textContent = wasSaved ? 'Salvo ★' : 'Salvar';
      }
      if (global.ECO_UI) global.ECO_UI.showToast('Não foi possível salvar no armazenamento local', theme);
      return wasSaved;
    }

    if (typeof onChange === 'function') onChange(Object.keys(map).length, nextSaved);
    if (global.ECO_UI) {
      global.ECO_UI.showToast(
        nextSaved ? `${game.name} salvo nos favoritos` : `${game.name} removido dos favoritos`,
        theme
      );
    }
    return nextSaved;
  }

  /* Optimistic pinned source toggle on Principal pages */
  function getSavedSourcesMap() {
    return readMap(SOURCES_KEY);
  }

  function isSourcePinned(srcId) {
    return Boolean(getSavedSourcesMap()[srcId]);
  }

  function getPinnedSourceCount() {
    return Object.keys(getSavedSourcesMap()).length;
  }

  function togglePinSource(src, btnEl, onChange, theme) {
    const map = getSavedSourcesMap();
    const wasPinned = Boolean(map[src.id]);
    const nextPinned = !wasPinned;

    if (btnEl) {
      btnEl.dataset.pinned = nextPinned ? 'true' : 'false';
      btnEl.setAttribute('aria-pressed', nextPinned ? 'true' : 'false');
      btnEl.classList.toggle('is-pinned', nextPinned);
      btnEl.textContent = nextPinned ? 'Fixado ★' : 'Fixar';
    }

    if (nextPinned) {
      map[src.id] = { id: src.id, name: src.name, savedAt: Date.now() };
    } else {
      delete map[src.id];
    }

    const ok = writeMap(SOURCES_KEY, map);
    if (!ok) {
      if (btnEl) {
        btnEl.dataset.pinned = wasPinned ? 'true' : 'false';
        btnEl.classList.toggle('is-pinned', wasPinned);
        btnEl.textContent = wasPinned ? 'Fixado ★' : 'Fixar';
      }
      return wasPinned;
    }

    if (typeof onChange === 'function') onChange(Object.keys(map).length, nextPinned);
    if (global.ECO_UI) {
      global.ECO_UI.showToast(
        nextPinned ? `${src.name} fixado no topo` : `${src.name} desfixado`,
        theme
      );
    }
    return nextPinned;
  }

  /* Optimistic Copy with immediate button state transition + clipboard sync */
  function optimisticCopy(btnEl, text, toastMsg, theme) {
    if (btnEl) {
      if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent.trim();
      btnEl.textContent = 'Copiado ✓';
      btnEl.classList.add('is-copied');
      clearTimeout(btnEl._copyTm);
      btnEl._copyTm = setTimeout(() => {
        btnEl.textContent = btnEl.dataset.origLabel || 'Copiar Magnet';
        btnEl.classList.remove('is-copied');
      }, 1900);
    }
    if (global.ECO_UI) {
      global.ECO_UI.copyText(text, toastMsg || 'Magnet link copiado', theme);
    }
  }

  /* Smooth cross-page navigation transitions (graceful fallback when CSS View Transition isn't triggered inside iframe) */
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

  /* Reusable Skeleton HTML builders matching exact card & row geometry */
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

  function renderCatalogRowSkeletons(count, rowClass) {
    const n = count || 8;
    const cls = rowClass || 'game-row';
    return Array.from({ length: n }).map(() => `
      <div class="${cls} eco-sk-row" aria-hidden="true" style="align-items:center;">
        <div class="eco-sk" style="width:136px;aspect-ratio:460/215;border-radius:6px;flex-shrink:0;"></div>
        <div style="flex:1;display:flex;flex-direction:column;gap:8px;">
          <div class="eco-sk eco-sk-title" style="width:52%;"></div>
          <div class="eco-sk eco-sk-line" style="width:36%;"></div>
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0;">
          <div class="eco-sk eco-sk-btn" style="width:110px;"></div>
          <div class="eco-sk eco-sk-btn" style="width:82px;"></div>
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

  /* Bespoke Empty State HTML builder */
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
    getSavedSourcesMap,
    isSourcePinned,
    getPinnedSourceCount,
    togglePinSource,
    optimisticCopy,
    initPageTransitions,
    renderCatalogCardSkeletons,
    renderCatalogSkeletons: renderCatalogCardSkeletons,
    renderCatalogRowSkeletons,
    renderPrincipalSkeletons,
    renderEmptyState
  };
})(typeof window !== 'undefined' ? window : globalThis);
