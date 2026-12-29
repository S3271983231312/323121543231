const CONFIG = {
    sourceUrls: {
        'byxatab': 'https://34a58c88.byxatab.pages.dev',
        'dodi': 'https://891a43fd.dodi.pages.dev',
        'ecologica': 'https://21ef3ac5.ecologica2verde.pages.dev',
        'fitgirl': 'https://db4b12e8.ecofitgirl.pages.dev',
        'gog': 'https://a73ccef4.freepcgoggames.pages.dev',
        'onlinefix': 'https://3c90cb5e.onlinefixme.pages.dev',
        'insaneramzes': 'https://cdf0ef90.insaneramzes.pages.dev',
        'igruha': 'https://55bebdf5.igruha.pages.dev'
    },
    apiHubUrl: 'https://ecologica2verde.pages.dev',
    csvFiles: {
        'byxatab': 'ByXATAB.csv.gz',
        'dodi': 'DODI Repack.csv.gz',
        'ecologica': 'Ecológica Verde.csv.gz',
        'fitgirl': 'FitGirl Repack.csv.gz',
        'gog': 'Free PC GOG Games.csv.gz',
        'onlinefix': 'OnlineFixMe.csv.gz',
        'insaneramzes': 'InsaneRamzes.csv.gz',
        'igruha': 'Igruha.csv.gz'
    }
};

window.CONFIG = CONFIG;

(function initPrincipalSite() {
    if (typeof window.ECO === 'undefined') return;

    if (window.ECO_V2 && typeof window.ECO_V2.initPageTransitions === 'function') {
        ECO_V2.initPageTransitions();
    }

    const storedLang = ECO.readStoredLang ? ECO.readStoredLang() : 'pt';
    const storedTheme = ECO.readStoredTheme ? ECO.readStoredTheme() : 'default';

    const st = {
        lang: storedLang,
        theme: storedTheme,
        tab: 'catalogos',
        type: 'all',
        sort: 'name',
        q: ''
    };

    const ui = ECO_UI.attachPrincipalModals({
        light: false,
        getLang: () => st.lang,
        getCatalogHref: (id) => ECO.getCatalogHref(id)
    });

    ECO_V3.wireHeaderSearch(
        document.getElementById('headerSearchInput'),
        document.getElementById('headerSearchBtn'),
        ui.openGlobalSearch
    );

    if (typeof ECO_V4 !== 'undefined' && typeof ECO_V4.createDiceControl === 'function') {
        ECO_V4.createDiceControl(document.getElementById('ecoRandomDiceBtn'), () => ui.rollRandomGame());
    }

    const socialsMount = document.getElementById('socialsMount');
    if (socialsMount) {
        socialsMount.innerHTML = ECO_V4.renderSocialLinks();
    }

    let heroCtrl = null;

    function switchTab(tab) {
        st.tab = tab;
        document.querySelectorAll('#sideNav .v4-side-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
        document.querySelectorAll('.v4-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab}`));
        ECO_V4.syncSideIndicator(document.getElementById('sideNav'));
    }

    function syncTypeButtons() {
        document.querySelectorAll('#typeSeg button, #rightTypeList [data-type]').forEach(x => {
            x.classList.toggle('active', x.dataset.type === st.type);
        });
    }

    function syncSortButtons() {
        document.querySelectorAll('#sortList [data-sort]').forEach(x => {
            x.classList.toggle('active', x.dataset.sort === st.sort);
        });
    }

    function render(withSk) {
        const box = document.getElementById('srcGrid');
        if (!box) return;
        if (withSk) {
            box.innerHTML = ECO_V2.renderPrincipalSkeletons(4, 'src-card');
            setTimeout(() => paint(), 120);
            return;
        }
        paint();

        function paint() {
            const t = ECO.i18n[st.lang] || ECO.i18n.pt;
            const list = ECO.sources
                .filter(s => (st.type === 'all' || s.types.includes(st.type)) &&
                    (!st.q || s.name.toLowerCase().includes(st.q.toLowerCase()) || s.description.toLowerCase().includes(st.q.toLowerCase())))
                .sort((a, b) => st.sort === 'name'
                    ? a.name.localeCompare(b.name)
                    : st.sort === 'games'
                        ? b.gameCount - a.gameCount
                        : b.stars - a.stars);

            if (!list.length) {
                box.innerHTML = ECO_V2.renderEmptyState({
                    title: t.no_results || 'Nenhum catálogo encontrado',
                    desc: t.no_results_tip || 'Tente ajustar os filtros ou a pesquisa.',
                    clearId: 'kMainClr',
                    clearLabel: t.reset_filters || 'Limpar Filtros'
                });
                const clr = document.getElementById('kMainClr');
                if (clr) clr.addEventListener('click', resetAll);
                return;
            }

            box.innerHTML = list.map((s, idx) => ECO_V4.renderEditorialSourceCard(s, idx, {
                lang: st.lang,
                getCatalogHref: (id) => ECO.getCatalogHref(id)
            })).join('');
            ECO_V4.attachFxMotion(box);
        }
    }

    function resetAll() {
        st.type = 'all';
        st.sort = 'name';
        st.q = '';
        const filterInput = document.getElementById('srcFilterInput');
        if (filterInput) filterInput.value = '';
        syncTypeButtons();
        syncSortButtons();
        render(false);
    }

    function applyTypeLabels(t) {
        const typeKeys = {
            all: t.type_all,
            repacks: t.type_repacks,
            gog: t.type_gog,
            online: t.type_online,
            folder: t.type_folder
        };
        document.querySelectorAll('#typeSeg button[data-type]').forEach(btn => {
            if (typeKeys[btn.dataset.type]) btn.textContent = typeKeys[btn.dataset.type];
        });
        document.querySelectorAll('#rightTypeList [data-type] .f-txt').forEach(span => {
            const key = span.closest('[data-type]').dataset.type;
            if (typeKeys[key]) span.textContent = typeKeys[key];
        });
    }

    function applySortLabels(t) {
        const sortKeys = {
            recommended: t.sort_recommended,
            games: t.sort_games,
            name: t.sort_name
        };
        document.querySelectorAll('#sortList [data-sort] .f-txt').forEach(span => {
            const key = span.closest('[data-sort]').dataset.sort;
            if (sortKeys[key]) span.textContent = sortKeys[key];
        });
    }

    function updateBarStats(t) {
        const total = ECO.totalGamesAllCatalogs || ECO.sources.reduce((s, x) => s + x.gameCount, 0);
        const barStats = document.getElementById('barStats');
        if (barStats) {
            const totalLbl = t.total_games_suffix || 'Total de Jogos';
            const catsLbl = t.catalogs_indexed_suffix || 'Catálogos Indexados';
            barStats.innerHTML = `<strong id="totalGamesStat">${total.toLocaleString('pt-BR')}</strong> ${ECO.escapeHtml(totalLbl)} · <strong>${ECO.sources.length}</strong> ${ECO.escapeHtml(catsLbl)}`;
        }
    }

    function applyLang() {
        const t = ECO.i18n[st.lang] || ECO.i18n.pt;
        document.documentElement.lang = st.lang === 'pt' ? 'pt-BR' : st.lang;

        const setText = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.textContent = val; };
        const setHtml = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.innerHTML = val; };

        setText('navTitle', t.nav_catalogs_title || 'Navegação');
        setText('navCatalogs', t.nav_catalogs);
        setText('navGuides', t.nav_guides);
        setText('navUtils', t.nav_utilities);
        setText('navDmca', t.nav_dmca_short || 'DMCA');
        setText('aboutTitle', t.about_title);
        setHtml('aboutText', t.about_text);
        setText('nonprofitText', t.nonprofit);

        const hsIn = document.getElementById('headerSearchInput');
        if (hsIn) hsIn.placeholder = t.header_search_placeholder || 'Pesquisar jogo... (Ex: Grand Theft Auto VI)';
        const hsBtn = document.getElementById('headerSearchBtn');
        if (hsBtn) hsBtn.title = t.header_search_title || 'Pesquisar nos catálogos';
        const diceBtn = document.getElementById('ecoRandomDiceBtn');
        if (diceBtn) {
            const dl = t.dice_random_title || 'Jogo Aleatório';
            diceBtn.setAttribute('aria-label', dl);
            diceBtn.setAttribute('title', dl);
        }

        setText('filterSearchLabel', t.filter_search_label || 'Pesquisar catálogo');
        const sfIn = document.getElementById('srcFilterInput');
        if (sfIn) sfIn.placeholder = t.search_placeholder || 'Pesquisar catálogo...';
        setText('filterSortLabel', t.filter_sort_by || 'Ordenar por');
        setText('filterTypeLabel', t.filter_content_type || 'Tipo de Conteúdo');
        setText('resetFiltersBtn', t.reset_filters || 'Limpar Filtros');

        applyTypeLabels(t);
        applySortLabels(t);
        updateBarStats(t);

        setText('guidesTitle', t.guides_title);
        setText('utilsTitle', t.utilities_title);
        setText('dmcaTitle', t.dmca_title);
        setText('dmcaText', t.dmca_text_1);
        setText('dmcaNoticeTitle', t.dmca_notice_title);
        setText('dmcaNoticeText', t.dmca_notice_text);

        const dmcaPointsEl = document.getElementById('dmcaPoints');
        if (dmcaPointsEl && Array.isArray(t.dmca_points)) {
            dmcaPointsEl.innerHTML = t.dmca_points.map(p =>
                `<li><strong>${ECO.escapeHtml(p.title)}:</strong> ${ECO.escapeHtml(p.text)}</li>`
            ).join('');
        }

        const guidesGrid = document.getElementById('guidesGrid');
        if (guidesGrid) {
            guidesGrid.innerHTML = ECO.guides.map(g => {
                const tr = (t.guides_translations && t.guides_translations[g.id]) || {};
                return `<a class="info-card" href="${ECO.escapeHtml(g.url)}" target="_blank" rel="noopener"><div><strong>${ECO.escapeHtml(tr.title || g.title)}</strong><small>${ECO.escapeHtml(tr.description || g.description)}</small></div><span style="color:var(--text, #ffffff);">↗</span></a>`;
            }).join('');
        }

        const utilsGrid = document.getElementById('utilsGrid');
        if (utilsGrid) {
            utilsGrid.innerHTML = ECO.utilities.map(u => {
                const tr = (t.utilities_translations && t.utilities_translations[u.id]) || {};
                return `<a class="info-card" href="${ECO.escapeHtml(u.url)}" target="_blank" rel="noopener"><div><strong>${ECO.escapeHtml(tr.title || u.title)}</strong><small>${ECO.escapeHtml(tr.description || u.description)}</small></div><span style="color:var(--text, #ffffff);">↗</span></a>`;
            }).join('');
        }

        if (heroCtrl && typeof heroCtrl.refreshLang === 'function') {
            heroCtrl.refreshLang();
        }
        if (ui && typeof ui.refreshLocale === 'function') {
            ui.refreshLocale();
        }
        render(false);
    }

    document.querySelectorAll('#sideNav .v4-side-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    document.querySelectorAll('[data-go-tab]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        switchTab(a.dataset.goTab);
    }));
    document.querySelectorAll('#typeSeg button, #rightTypeList [data-type]').forEach(b => b.addEventListener('click', () => {
        st.type = b.dataset.type;
        syncTypeButtons();
        render(true);
    }));
    document.querySelectorAll('#sortList [data-sort]').forEach(b => b.addEventListener('click', () => {
        st.sort = b.dataset.sort;
        syncSortButtons();
        render(true);
    }));

    const filterInput = document.getElementById('srcFilterInput');
    if (filterInput) {
        filterInput.addEventListener('input', e => {
            st.q = e.target.value;
            render(false);
        });
    }

    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    let themeCtrl = null;
    if (typeof ECO_V4.initThemeControl === 'function') {
        themeCtrl = ECO_V4.initThemeControl(document.getElementById('themeControl'), st.theme, st.lang, nextTheme => {
            st.theme = ECO.saveStoredTheme ? ECO.saveStoredTheme(nextTheme) : nextTheme;
            render(false);
            if (heroCtrl && typeof heroCtrl.refreshLang === 'function') heroCtrl.refreshLang();
            if (ui && typeof ui.refreshLocale === 'function') ui.refreshLocale();
        });
    }

    const langCtrl = ECO_V4.initLangPill(document.getElementById('langPill'), st.lang, l => {
        st.lang = ECO.saveStoredLang ? ECO.saveStoredLang(l) : l;
        if (themeCtrl && typeof themeCtrl.setLang === 'function') themeCtrl.setLang(st.lang);
        applyLang();
    });

    heroCtrl = ECO_V4.mountHeroSpotlight(document.getElementById('heroSpotlightMount'), {
        getLang: () => st.lang,
        getCatalogHref: (id) => ECO.getCatalogHref(id)
    });

    applyLang();
    ECO_V4.syncSideIndicator(document.getElementById('sideNav'));
    window.addEventListener('resize', () => ECO_V4.syncSideIndicator(document.getElementById('sideNav')));

    function syncPrefsFromStorage() {
        const nextTheme = ECO.readStoredTheme ? ECO.readStoredTheme() : 'default';
        const nextLang = ECO.readStoredLang ? ECO.readStoredLang() : 'pt';
        let themeChanged = false;
        if (nextTheme !== st.theme) {
            st.theme = ECO.applyTheme ? ECO.applyTheme(nextTheme, true) : nextTheme;
            if (themeCtrl && typeof themeCtrl.setTheme === 'function') themeCtrl.setTheme(st.theme);
            themeChanged = true;
        }
        if (nextLang !== st.lang) {
            st.lang = nextLang;
            if (langCtrl && typeof langCtrl.setLang === 'function') langCtrl.setLang(st.lang);
            if (themeCtrl && typeof themeCtrl.setLang === 'function') themeCtrl.setLang(st.lang);
            applyLang();
            return;
        }
        if (themeChanged) {
            render(false);
            if (heroCtrl && typeof heroCtrl.refreshLang === 'function') heroCtrl.refreshLang();
            if (ui && typeof ui.refreshLocale === 'function') ui.refreshLocale();
        }
    }

    window.addEventListener('storage', e => {
        if (!e || e.key === 'eco_theme' || e.key === 'eco_lang' || e.key === null) syncPrefsFromStorage();
    });
    window.addEventListener('pageshow', e => {
        if (e && e.persisted) syncPrefsFromStorage();
    });

    ECO.refreshGameCounts().then(data => {
        if (data) {
            updateBarStats(ECO.i18n[st.lang] || ECO.i18n.pt);
            render(false);
        }
    });
    if (ECO.prefetchAllCatalogs) ECO.prefetchAllCatalogs();
})();
