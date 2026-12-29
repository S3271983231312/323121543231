(function (global) {
  const DEFAULT_API_HUB = 'https://ecologica2verde.pages.dev';

  const DEFAULT_SOURCE_URLS = {
    byxatab: 'https://34a58c88.byxatab.pages.dev',
    dodi: 'https://891a43fd.dodi.pages.dev',
    ecologica: 'https://21ef3ac5.ecologica2verde.pages.dev',
    fitgirl: 'https://db4b12e8.ecofitgirl.pages.dev',
    gog: 'https://a73ccef4.freepcgoggames.pages.dev',
    onlinefix: 'https://3c90cb5e.onlinefixme.pages.dev',
    insaneramzes: 'https://cdf0ef90.insaneramzes.pages.dev',
    igruha: 'https://55bebdf5.igruha.pages.dev'
  };

  const SOURCES = [
    {
      id: 'byxatab',
      name: 'ByXATAB',
      type: 'repacks',
      types: ['repacks', 'folder', 'gog'],
      status: 'trusted',
      stars: 5,
      gameCount: 3768,
      csvFile: 'ByXATAB.csv.gz',
      dateFormat: 'MM-DD-YYYY',
      filename: 'ByXATAB.csv.gz',
      catalogColumns: { name: 0, version: 1, build: 2, size: 3, url: 4, date: 5, appId: 6, imageUrl: 7 },
      donateUrl: 'https://byxatab.com/donate.html',
      safetyLink: 'https://www.urlvoid.com/scan/byxatab.com/',
      description: 'Site russo conhecido por lançamentos de Repacks e Game Folders, lançamentos de qualidade e instalação rápida. Excelente conteúdo focalizado em Russo e Inglês.',
      csvColumns: ['Nome', 'Version', 'Build', 'Tamanho do Arquivo', 'URL', 'Data da Postagem', 'AppID', 'URL Image'],
      pros: [
        'Releases em [Game folder], sem instalador',
        'Repacks com compressão baixa/moderada',
        'Catálogo extenso de jogos'
      ],
      cons: [
        'Jogos dublados as vezes só com legendas PT-BR',
        'Configuração do idioma pode ser complicada',
        'Foco no idioma Russo e Inglês'
      ]
    },
    {
      id: 'dodi',
      name: 'DODI Repacks',
      type: 'repacks',
      types: ['repacks'],
      status: 'trusted',
      stars: 4,
      gameCount: 2393,
      csvFile: 'DODI Repack.csv.gz',
      dateFormat: 'MM-DD-YYYY',
      filename: 'DODI Repack.csv.gz',
      catalogColumns: { name: 0, version: -1, build: -1, size: 1, url: 2, date: 3, appId: 4, imageUrl: 5 },
      donateUrl: 'https://dodi-repacks.site/donate/',
      safetyLink: 'https://www.urlvoid.com/scan/dodi-repacks.site/',
      description: 'Repacks de jogos de alta qualidade com foco em compressão e confiabilidade. Conhecido por Repacks de instalação rápida e segura, com um launcher com design peculiar.',
      csvColumns: ['Nome', 'Tamanho do Arquivo', 'URL', 'Data de Postagem', 'AppID', 'URL Image'],
      pros: [
        'Uso moderado da CPU durante instalação',
        'Repacks com compressão moderada',
        'Suporte a vários idiomas dos jogos'
      ],
      cons: [
        'Falhas na instalação por arquivos corrompidos',
        'Catálogo menor em comparação ao da FitGirl',
        'Design do launcher desastroso'
      ]
    },
    {
      id: 'ecologica',
      name: 'Ecológica Verde',
      type: 'repacks',
      types: ['folder', 'repacks'],
      status: 'verified',
      stars: 4,
      gameCount: 3642,
      csvFile: 'Ecológica Verde.csv.gz',
      dateFormat: 'DD de MMMM de YYYY',
      filename: 'Ecológica Verde.csv.gz',
      catalogColumns: { name: 0, version: 1, build: 2, size: -1, url: 3, date: 4, appId: 5, imageUrl: 6 },
      donateUrl: null,
      safetyLink: 'https://www.urlvoid.com/scan/ecologica2verde.pages.dev/',
      description: 'Jogos curados diretamente pela equipe da Ecológica Verde com foco em qualidade, compatibilidade e segurança. Fontes verificadas e organizadas manualmente, sem nenhuma utilização de Web Scraping.',
      csvColumns: ['Nome', 'Version', 'Build', 'URL', 'Data da Postagem', 'AppID', 'URL Image'],
      pros: [
        'Jogos incluídos pela Comunidade',
        'Curadoria manual (sem web scraping)',
        'Fontes verificadas e seguras para usar'
      ],
      cons: [
        'Alguns jogos com pouquíssimos seeders',
        'Atualizações menos frequentes',
        'Depende de fontes externas'
      ]
    },
    {
      id: 'fitgirl',
      name: 'FitGirl Repacks',
      type: 'repacks',
      types: ['repacks'],
      status: 'trusted',
      stars: 5,
      gameCount: 7221,
      csvFile: 'FitGirl Repack.csv.gz',
      dateFormat: 'YYYY-MM-DD',
      filename: 'FitGirl Repack.csv.gz',
      catalogColumns: { name: 0, version: 1, build: -1, size: 2, url: 3, date: 4, appId: 5, imageUrl: 6 },
      donateUrl: 'https://fitgirl-repacks.site/donations/',
      safetyLink: 'https://www.urlvoid.com/scan/fitgirl-repacks.site/',
      description: 'Famoso repacker especializado em arquivos altamente comprimidos e instalações limpas. Conhecido mundialmente pela qualidade dos seus repacks.',
      csvColumns: ['Nome', 'Version', 'Tamanho do Arquivo', 'URL', 'Data de Postagem', 'AppID', 'URL Image'],
      pros: [
        'THE Repacker: referência entre os repackers',
        'Verifica integridade dos arquivos instalados',
        'Compressão dos arquivos alta'
      ],
      cons: [
        'Falhas na instalação por arquivos corrompidos',
        'Alta utilização da CPU durante instalação',
        'Instalação pode ser lenta'
      ]
    },
    {
      id: 'gog',
      name: 'Free PC GOG Games',
      type: 'gog',
      types: ['gog'],
      status: 'trusted',
      stars: 5,
      gameCount: 5626,
      csvFile: 'Free PC GOG Games.csv.gz',
      dateFormat: 'MM-DD-YYYY',
      filename: 'Free PC GOG Games.csv.gz',
      catalogColumns: { name: 0, version: 1, build: -1, size: 2, url: 3, date: 4, appId: 5, imageUrl: 6 },
      donateUrl: 'https://freegogpcgames.com/contact/',
      safetyLink: 'https://www.urlvoid.com/scan/freegogpcgames.com/',
      description: 'Especializado em lançamentos DRM-free da loja GOG com conteúdos extras preservados.',
      csvColumns: ['Nome', 'Version', 'Tamanho do Arquivo', 'URL', 'Data da Postagem', 'AppID', 'URL Image'],
      pros: [
        'Jogos sem DRM, arquivos limpos',
        'Conteúdo bônus preservado',
        'Instalação simples'
      ],
      cons: [
        'Configuração do idioma pode ser complicada',
        'Instalação dos jogos podem demorar',
        'Catálogo limitado a jogos da GOG'
      ]
    },
    {
      id: 'onlinefix',
      name: 'OnlineFixMe',
      type: 'online',
      types: ['online'],
      status: 'trusted',
      stars: 5,
      gameCount: 1956,
      csvFile: 'OnlineFixMe.csv.gz',
      dateFormat: 'MM-DD-YYYY',
      filename: 'OnlineFixMe.csv.gz',
      catalogColumns: { name: 0, version: 1, build: 2, servers: 3, size: 4, password: 5, url: 6, date: 7, appId: 8, imageUrl: 9 },
      hasServersFilter: true,
      donateUrl: 'https://www.donationalerts.com/r/online_fix_me',
      safetyLink: 'https://www.urlvoid.com/scan/online-fix.me/',
      description: 'Especializado em modificações para suporte a jogos com funcionalidade online / multiplayer. Senha padrão dos arquivos: online-fix.me.',
      csvColumns: ['Nome', 'Version', 'Build', 'Funciona em Servidores Oficiais', 'Tamanho do Arquivo', 'Senha', 'URL', 'Data de Postagem', 'AppID', 'URL Image'],
      pros: [
        'Pode-se jogar em servidores oficiais',
        'Atualizações são frequentes',
        'Suporte a multiplayer online'
      ],
      cons: [
        'Alguns jogos perdem suporte permanentemente',
        'Necessário Steam ou da Epic Games aberto',
        'Foco do idioma em Russo'
      ]
    },
    {
      id: 'insaneramzes',
      name: 'InsaneRamZes',
      type: 'folder',
      types: ['folder'],
      status: 'verified',
      stars: 4,
      gameCount: 589,
      csvFile: 'InsaneRamzes.csv.gz',
      dateFormat: 'YYYY-MM-DD',
      filename: 'InsaneRamzes.csv.gz',
      catalogColumns: { name: 0, version: 1, build: 2, size: 3, url: 4, date: 5, appId: 6, imageUrl: 7 },
      donateUrl: 'https://rutracker.me/forum/viewtopic.php?t=6452965',
      safetyLink: 'https://www.urlvoid.com/scan/rutracker.me/',
      description: 'Releases em Game Folder do conhecido releaser do CS.RIN.RU e RuTracker. Instalação simples e direta.',
      csvColumns: ['Nome', 'Version', 'Build', 'Tamanho do Arquivo', 'URL', 'Data de Postagem', 'AppID', 'URL Image'],
      pros: [
        'Releases em [Game folder], sem instalador',
        'Releaser conhecido do CS.RIN.RU e do RuTracker',
        'Instalação simples'
      ],
      cons: [
        'Catálogo pequeno de jogos',
        'Velocidade de download pode ser lenta',
        'Jogos dublados as vezes só com legendas PT-BR'
      ]
    },
    {
      id: 'igruha',
      name: 'Igruha Torrents',
      type: 'repacks',
      types: ['folder', 'repacks', 'gog'],
      status: 'verified',
      stars: 4,
      gameCount: 18491,
      csvFile: 'Igruha.csv.gz',
      dateFormat: 'DD-MM-YYYY',
      filename: 'Igruha.csv.gz',
      catalogColumns: { name: 0, version: 1, build: 2, size: 3, url: 4, date: 5, appId: 6, imageUrl: 7 },
      donateUrl: 'https://itorrents-igruha.org/vip-user.html',
      safetyLink: 'https://www.urlvoid.com/scan/itorrents-igruha.org/',
      description: 'Catálogo russo com grande variedade de jogos e atualizações constantes. Repacks com instalação rápida e foco em releases RU/EN.',
      csvColumns: ['Nome', 'Version', 'Build', 'Tamanho do Arquivo', 'URL', 'Data da Postagem', 'AppID', 'URL Image'],
      pros: [
        'Repacks com velocidade de instalação rápida',
        'Maior catálogo com variações de jogos',
        'Catálogo com atualizações constantes'
      ],
      cons: [
        'Utiliza alguns releases dos sites do IGGGames/Skidrow',
        'Releases antigos pode não conter Seeders',
        'Maioria dos Releases em RU/EN'
      ]
    }
  ];

  const GUIDES = [
    { id: 'all-guides', url: 'https://rentry.co/ECOLOGICA-VERDE-GUIAS', category: 'Geral', title: 'TODOS GUIAS DA ECOLÓGICA VERDE', description: 'Acesso completo a todos os guias públicos disponíveis pela Ecológica Verde.' },
    { id: 'adobe-guide', url: 'https://rentry.co/adobe-creative-cloud-ecologica-verde', category: 'Software', title: 'GUIA: Adobe Creative Cloud', description: 'Guia completo para instalação e ativação dos aplicativos da Adobe Creative Cloud.' },
    { id: 'adobe-ptbr-guide', url: 'https://rentry.co/ADOBE-ECOLOGICA-VERDE', category: 'Software', title: 'GUIA: Adobe Creative Cloud (PT/BR)', description: 'Guia completo para instalação e ativação dos aplicativos da Adobe Creative Cloud totalmente em PT/BR.' },
    { id: 'microsoft-guide', url: 'https://rentry.co/ATIVADOR-MICROSOFT-OFFICE-E-WINDOWS-ECOLOGICA-VERDE', category: 'Sistema', title: 'GUIA: Pacote Microsoft Office e Ativador do Windows', description: 'Guia completo para instalação e ativação do Pacote Microsoft Office e Windows.' },
    { id: 'sites-warning', url: 'https://rentry.co/sites-problematicos-ecologica-verde', category: 'Segurança', title: 'SITES: Fontes Externas não recomendadas', description: 'Lista de sites problemáticos (adware, vírus, trojan) e de fontes não recomendadas.' },
    { id: 'elden-guide', url: 'https://rentry.co/elden-ring-nightreign-ecologica-verde', category: 'Co-op Mod', title: 'GUIA: ELDEN RING NIGHTREIGN', description: 'Guia completo para instalação e configuração do mod (Seamless Co-op) do ELDEN RING NIGHTREIGN.' },
    { id: 'smt-guide', url: 'https://rentry.co/SHIN-MEGAMI-TENSEI-V-VENGEANCE-ECOLOGICA-VERDE', category: 'Configuração', title: 'GUIA: Shin Megami Tensei V: Vengeance', description: 'Guia completo para instalação e configuração do Shin Megami Tensei V: Vengeance da Steam.' }
  ];

  const UTILITIES = [
    { id: 'fmhy', url: 'https://fmhy.net/', kind: 'Diretório', title: 'FMHY: Freemediaheckyeah', description: 'Freemediaheckyeah: A maior coleção de coisas grátis na internet!' },
    { id: 'piracy-megathread', url: 'https://www.reddit.com/r/Piracy/wiki/megathread/', kind: 'Comunidade', title: 'r/Piracy Megathread', description: 'Maior thread de conteúdo gratuito do Reddit.' },
    { id: 'annas-archive', url: 'https://annas-archive.gd/', kind: 'Biblioteca', title: "Anna's Archive", description: 'A maior biblioteca verdadeiramente aberta da história da humanidade.' },
    { id: 'adguard-vpn', url: 'https://chromewebstore.google.com/detail/adguard-vpn-proxy-gratuit/hhdobjgopfphlmjbmnpglhfcgppchgje', kind: 'Privacidade', title: 'AdGuard VPN', description: 'VPN gratuita e proxy para navegação segura.' },
    { id: 'cobalt-tools', url: 'https://cobalt.tools/', kind: 'Mídia', title: 'Cobalt Tools', description: 'Ferramentas para download de mídia de várias plataformas.' },
    { id: 'rentry', url: 'https://rentry.co/', kind: 'Texto', title: 'Rentry', description: 'Serviço de pastebin simples e rápido para compartilhamento de texto.' },
    { id: 'spotify-pc', url: 'https://github.com/SpotX-Official/SpotX', kind: 'Áudio', title: 'Spotify-PC', description: 'Cliente modificado do Spotify para Windows sem anúncios.' },
    { id: 'temp-email', url: 'https://adguard.com/pt_br/adguard-temp-mail/overview.html', kind: 'Privacidade', title: 'E-mail Temporário', description: 'Serviço de e-mail temporário para registros e verificações.' },
    { id: 'ublock', url: 'https://ublockorigin.com/', kind: 'Bloqueador', title: 'uBlock Origin', description: 'Extensão de navegador para bloquear anúncios e rastreadores.' }
  ];

  const SOCIALS = [
    { id: 'twitter', label: 'X / Twitter', url: 'https://x.com/oficialecoverde' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/ecologicaverde/' },
    { id: 'discord', label: 'Discord', url: 'https://discord.com/invite/ZPbzpcPwFf' }
  ];

  function buildI18nMap() {
    const normalizeLangObj = (raw, fallback) => {
      const obj = Object.assign({}, fallback || {}, raw || {});
      obj.cat_genres = Object.assign({}, (fallback && fallback.cat_genres) || {}, (raw && raw.cat_genres) || {});
      obj.dmca_points = [1, 2, 3, 4, 5, 6].map(n => ({
        title: obj[`dmca_point_${n}_title`] || (fallback && fallback.dmca_points && fallback.dmca_points[n - 1] && fallback.dmca_points[n - 1].title) || `${n}.`,
        text: obj[`dmca_point_${n}_text`] || (fallback && fallback.dmca_points && fallback.dmca_points[n - 1] && fallback.dmca_points[n - 1].text) || ''
      }));
      return obj;
    };

    const rawPt = typeof LANGUAGE_PT !== 'undefined' ? LANGUAGE_PT : {};
    const pt = normalizeLangObj(rawPt, {
      tagline: 'Indexador de Links Públicos',
      nav_catalogs_title: 'Navegação',
      nav_catalogs: 'Catálogos',
      nav_guides: 'Guias',
      nav_utilities: 'Utilitários',
      nav_dmca_short: 'DMCA',
      nav_dmca: 'DMCA & Direitos Autorais',
      about_title: 'Sobre o Projeto',
      about_text: '<strong>Ecológica Verde</strong> é um projeto sem fins lucrativos que atua como indexador de links públicos. Não hospedamos nenhum conteúdo - apenas organizamos e catalogamos os links disponíveis publicamente.',
      nonprofit: 'Projeto sem fins lucrativos',
      header_search_placeholder: 'Pesquisar jogo... (Ex: Grand Theft Auto VI)',
      header_search_title: 'Pesquisar nos catálogos',
      dmca_title: 'DMCA & Direitos Autorais',
      dmca_text_1: 'O projeto Ecológica Verde atua exclusivamente como um indexador de links públicos. É fundamental compreender nossa posição e responsabilidades:',
      dmca_notice_title: 'Aviso Importante',
      dmca_notice_text: 'Este projeto é mantido sem fins lucrativos e tem como objetivo facilitar o acesso a informações já disponíveis publicamente.',
      dmca_points: []
    });

    return {
      pt,
      en: normalizeLangObj(typeof LANGUAGE_EN !== 'undefined' ? LANGUAGE_EN : {}, pt),
      es: normalizeLangObj(typeof LANGUAGE_ES !== 'undefined' ? LANGUAGE_ES : {}, pt),
      ru: normalizeLangObj(typeof LANGUAGE_RU !== 'undefined' ? LANGUAGE_RU : {}, pt)
    };
  }

  function getProsConsDict(lang) {
    if (lang === 'en' && typeof PROS_CONS_EN !== 'undefined') return PROS_CONS_EN;
    if (lang === 'es' && typeof PROS_CONS_ES !== 'undefined') return PROS_CONS_ES;
    if (lang === 'ru' && typeof PROS_CONS_RU !== 'undefined') return PROS_CONS_RU;
    return null;
  }

  function stripSimpleBold(str) {
    return String(str || '').replace(/<\/?b>/gi, '');
  }

  function translateProCon(lang, text) {
    if (lang === 'pt') return text;
    const dict = getProsConsDict(lang);
    if (!dict) return text;
    return dict[text] || dict[stripSimpleBold(text)] || text;
  }

  function getSourceBaseUrl(id) {
    const cfg = (global.CONFIG && global.CONFIG.sourceUrls) || DEFAULT_SOURCE_URLS;
    const raw = cfg[id] || DEFAULT_SOURCE_URLS[id] || '';
    return String(raw).replace(/\/+$/, '');
  }

  const VALID_LANGS = ['pt', 'en', 'es', 'ru'];
  const VALID_THEMES = ['default', 'green', 'pro'];
  let _hashConsumed = false;

  function consumeHashPrefs() {
    if (_hashConsumed) return;
    _hashConsumed = true;
    try {
      const h = String((global.location && global.location.hash) || '');
      if (!h) return;
      const ml = h.match(/(?:^|[#&])lang=(pt|en|es|ru)\b/i);
      const mt = h.match(/(?:^|[#&])theme=(default|green|pro)\b/i);
      if (ml) localStorage.setItem('eco_lang', ml[1].toLowerCase());
      if (mt) localStorage.setItem('eco_theme', mt[1].toLowerCase());
      if ((ml || mt) && global.history && typeof global.history.replaceState === 'function') {
        const clean = (global.location.pathname || '') + (global.location.search || '');
        global.history.replaceState(null, '', clean);
      }
    } catch (_) {}
  }

  function readStoredLang() {
    consumeHashPrefs();
    try {
      const v = localStorage.getItem('eco_lang');
      return VALID_LANGS.includes(v) ? v : 'pt';
    } catch (_) {
      return 'pt';
    }
  }

  function saveStoredLang(lang) {
    const next = VALID_LANGS.includes(lang) ? lang : 'pt';
    try {
      localStorage.setItem('eco_lang', next);
    } catch (_) {}
    return next;
  }

  function readStoredTheme() {
    consumeHashPrefs();
    try {
      const v = localStorage.getItem('eco_theme');
      return VALID_THEMES.includes(v) ? v : 'default';
    } catch (_) {
      return 'default';
    }
  }

  function applyTheme(themeId, instant) {
    const next = VALID_THEMES.includes(themeId) ? themeId : 'default';
    try {
      const root = typeof document !== 'undefined' ? document.documentElement : null;
      if (root) {
        if (instant && root.classList) root.classList.add('eco-theme-switching');
        if (next === 'default') root.removeAttribute('data-eco-theme');
        else root.setAttribute('data-eco-theme', next);
        if (instant && root.classList) {
          void root.offsetHeight;
          const clear = () => root.classList.remove('eco-theme-switching');
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => requestAnimationFrame(clear));
          else clear();
        }
      }
    } catch (_) {}
    return next;
  }

  function saveStoredTheme(themeId) {
    const next = applyTheme(themeId, true);
    try {
      localStorage.setItem('eco_theme', next);
    } catch (_) {}
    return next;
  }

  function withLangHash(url, lang, theme) {
    if (!url || url === '#') return url;
    const parts = [];
    try {
      if (localStorage.getItem('eco_lang')) {
        parts.push(`lang=${VALID_LANGS.includes(lang) ? lang : 'pt'}`);
      }
      const storedTheme = localStorage.getItem('eco_theme');
      const useTheme = VALID_THEMES.includes(theme) ? theme : storedTheme;
      if (storedTheme && VALID_THEMES.includes(useTheme)) {
        parts.push(`theme=${useTheme}`);
      }
    } catch (_) {
      return url;
    }
    if (!parts.length) return url;
    return `${String(url).split('#')[0]}#${parts.join('&')}`;
  }

  function getCatalogHref(id) {
    const raw = (global.CATALOG_CONFIG && id === global.CATALOG_CONFIG.id)
      ? '#'
      : (getSourceBaseUrl(id) || '#');
    return withLangHash(raw, readStoredLang(), readStoredTheme());
  }

  function getApiBase() {
    if (global.CATALOG_CONFIG) return '';
    if (global.location && /^(localhost|127\.0\.0\.1)$/i.test(global.location.hostname)) {
      return '';
    }
    if (global.CONFIG && global.CONFIG.apiHubUrl) {
      return String(global.CONFIG.apiHubUrl).replace(/\/+$/, '');
    }
    if (global.location && global.location.hostname && global.location.hostname.endsWith('.pages.dev')) {
      return '';
    }
    return DEFAULT_API_HUB;
  }

  const _csvCache = new Map();
  const _steamCache = new Map();
  const _igCache = new Map();
  const _igInflight = new Map();
  const _ytCache = new Map();
  const _ytInflight = new Map();

  let _batchQueue = [];
  let _batchTimer = null;

  function decodeHtmlEntities(str) {
    if (!str) return '';
    const s = String(str).replace(/<[^>]+>/g, '');
    if (typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.innerHTML = s;
      return ta.value;
    }
    return s;
  }

  function parseCSVLine(line) {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        out.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  }

  function cleanField(val) {
    if (!val) return '';
    let str = String(val).replace(/^\uFEFF/, '').trim();
    if ((str.startsWith('"') && str.endsWith('"')) || (str.startsWith("'") && str.endsWith("'"))) {
      str = str.slice(1, -1).trim();
    }
    return str;
  }

  function detectColumnsHybrid(firstLine, source) {
    const fallback = (source && source.catalogColumns)
      ? Object.assign({ name: -1, version: -1, build: -1, size: -1, url: -1, date: -1, appId: -1, imageUrl: -1, password: -1, servers: -1 }, source.catalogColumns)
      : { name: 0, version: -1, build: -1, size: -1, url: 1, date: -1, appId: -1, imageUrl: -1, password: -1, servers: -1 };

    if (!firstLine) return { map: fallback, hasHeader: false };
    const headers = parseCSVLine(firstLine);
    const map = { name: -1, version: -1, build: -1, size: -1, url: -1, date: -1, appId: -1, imageUrl: -1, password: -1, servers: -1 };
    let matchedCols = 0;

    headers.forEach((h, idx) => {
      const c = cleanField(h).toLowerCase();
      if (c === 'nome' || c === 'name' || c === 'jogo' || c === 'game') { map.name = idx; matchedCols++; }
      else if (c === 'version' || c === 'versão' || c === 'versao') { map.version = idx; matchedCols++; }
      else if (c === 'build') { map.build = idx; matchedCols++; }
      else if (c.includes('funciona') || c.includes('servidores') || c.includes('servers') || c.includes('official')) { map.servers = idx; matchedCols++; }
      else if (c.includes('tamanho') || c.includes('size')) { map.size = idx; matchedCols++; }
      else if (c === 'senha' || c === 'password') { map.password = idx; matchedCols++; }
      else if (c === 'url' || c === 'link' || c === 'magnet') { map.url = idx; matchedCols++; }
      else if (c.includes('data') || c.includes('date') || c.includes('postagem')) { map.date = idx; matchedCols++; }
      else if (c === 'appid' || c === 'app_id') { map.appId = idx; matchedCols++; }
      else if (c === 'url image' || c === 'url_image' || c.includes('image') || c.includes('imagem') || c.includes('capa')) { map.imageUrl = idx; matchedCols++; }
    });

    if (matchedCols < 2) {
      return { map: fallback, hasHeader: false };
    }
    if (map.name === -1) map.name = fallback.name >= 0 ? fallback.name : 0;
    if (map.url === -1 && fallback.url >= 0) map.url = fallback.url;
    return { map, hasHeader: true };
  }

  function parseSizeGb(sizeStr) {
    if (!sizeStr || sizeStr === 'N/A') return 0;
    const m = String(sizeStr).trim().toUpperCase().match(/(\d+(?:[.,]\d+)?)\s*(TB|GB|MB|KB|B)/i);
    if (!m) return 0;
    const v = parseFloat(m[1].replace(',', '.'));
    const u = m[2].toUpperCase();
    if (u === 'TB') return v * 1024;
    if (u === 'GB') return v;
    if (u === 'MB') return v / 1024;
    if (u === 'KB') return v / (1024 * 1024);
    return v / (1024 * 1024 * 1024);
  }

  const PT_MONTHS = {
    janeiro: 0, fevereiro: 1, 'março': 2, marco: 2, abril: 3, maio: 4, junho: 5,
    julho: 6, agosto: 7, setembro: 8, outubro: 9, novembro: 10, dezembro: 11
  };

  function parseDateObj(dateStr, format) {
    if (!dateStr || dateStr === 'N/A') return new Date(0);
    const trimmed = String(dateStr).trim();
    const dateOnly = trimmed.split(' ')[0];
    if (format === 'MM-DD-YYYY') {
      const m = dateOnly.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
      if (m) {
        const a = +m[1], b = +m[2], y = +m[3];
        if (a > 12 && b <= 12) return new Date(y, b - 1, a);
        return new Date(y, a - 1, b);
      }
    }
    if (format === 'DD-MM-YYYY') {
      const m = dateOnly.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
      if (m) {
        const d = +m[1], mo = +m[2], y = +m[3];
        if (mo > 12 && d <= 12) return new Date(y, d - 1, mo);
        return new Date(y, mo - 1, d);
      }
    }
    if (format === 'YYYY-MM-DD') {
      const m = dateOnly.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
      if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    }
    if (format === 'DD de MMMM de YYYY') {
      const m = trimmed.match(/^(\d{1,2})\s+de\s+([a-zçãõáéíóúâêîôû]+)\s+de\s+(\d{4})/i);
      if (m && PT_MONTHS[m[2].toLowerCase()] !== undefined) {
        return new Date(+m[3], PT_MONTHS[m[2].toLowerCase()], +m[1]);
      }
    }
    const fallback = new Date(trimmed);
    return !isNaN(fallback.getTime()) && fallback.getFullYear() > 1998 ? fallback : new Date(0);
  }

  function formatDateStr(dateStr, format) {
    if (!dateStr || dateStr === 'N/A') return 'N/A';
    const d = parseDateObj(dateStr, format);
    if (!d.getTime() || d.getFullYear() < 1999) return dateStr;
    return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
  }

  function formatSizeTotal(gb, lang) {
    const t = I18N && I18N[lang || 'pt'];
    const unavail = (t && t.cat_spec_unavailable) || 'Indisponível';
    if (!gb || gb <= 0) return unavail;
    const loc = lang === 'en' ? 'en-US' : lang === 'es' ? 'es-ES' : lang === 'ru' ? 'ru-RU' : 'pt-BR';
    if (gb >= 1024) return (gb / 1024).toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TB';
    return gb.toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' GB';
  }

  async function gunzipBuffer(arrayBuffer) {
    if (typeof DecompressionStream !== 'undefined') {
      try {
        const ds = new DecompressionStream('gzip');
        const stream = new Response(arrayBuffer).body.pipeThrough(ds);
        const decompressed = await new Response(stream).arrayBuffer();
        return new TextDecoder('utf-8').decode(decompressed);
      } catch (_) {}
    }
    if (global.pako && typeof global.pako.ungzip === 'function') {
      return global.pako.ungzip(new Uint8Array(arrayBuffer), { to: 'string' });
    }
    return new TextDecoder('utf-8').decode(arrayBuffer);
  }

  function normalizeOfficialStatus(val) {
    const low = cleanField(val).toLowerCase();
    if (!low) return '';
    if (low === 'sim' || low === 'yes' || low === 'true' || low === '1' || low.startsWith('sim')) return 'Sim';
    if (low === 'não' || low === 'nao' || low === 'no' || low === 'false' || low === '0' || low.startsWith('não') || low.startsWith('nao')) return 'Não';
    return cleanField(val);
  }

  function parseCsvText(csvText, source) {
    const lines = String(csvText || '').split(/\r?\n/);
    if (!lines.length) return { source, games: [], genreCounts: {}, totalGames: 0, totalSizeGb: 0, totalSizeFormatted: 'Indisponível', lastUpdate: 'N/A' };

    const { map, hasHeader } = detectColumnsHybrid(cleanField(lines[0]), source);
    const startIdx = hasHeader ? 1 : 0;
    const games = [];
    const genreCounts = {};
    let totalSizeGb = 0;
    let maxTs = 0;

    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i];
      if (!line || !line.trim()) continue;
      const cols = parseCSVLine(line);
      if (cols.length < 3) continue;

      const name = map.name >= 0 ? cleanField(cols[map.name]) : '';
      if (!name) continue;

      const version = map.version >= 0 ? (cleanField(cols[map.version]) || 'N/A') : 'N/A';
      const build = map.build >= 0 ? (cleanField(cols[map.build]) || 'N/A') : 'N/A';
      const size = map.size >= 0 ? (cleanField(cols[map.size]) || 'N/A') : 'N/A';
      const rawUrl = map.url >= 0 ? (cleanField(cols[map.url]) || '#') : '#';
      const rawDate = map.date >= 0 ? (cleanField(cols[map.date]) || 'N/A') : 'N/A';
      const appId = map.appId >= 0 ? cleanField(cols[map.appId]) : '';
      let imageUrl = map.imageUrl >= 0 ? cleanField(cols[map.imageUrl]) : '';
      if (!imageUrl || imageUrl === 'capa_padrao.jpg') imageUrl = 'assets/capa_padrao.jpg';

      const password = map.password >= 0 ? cleanField(cols[map.password]) : (source.id === 'onlinefix' ? 'online-fix.me' : '');
      const officialRaw = map.servers >= 0 ? cleanField(cols[map.servers]) : '';
      const official = normalizeOfficialStatus(officialRaw);

      const sizeValue = parseSizeGb(size);
      totalSizeGb += sizeValue;
      const dateObj = parseDateObj(rawDate, source.dateFormat);
      const dateTimestamp = dateObj.getTime();
      if (dateTimestamp > maxTs && dateObj.getFullYear() > 1998 && dateObj.getFullYear() <= 2027) maxTs = dateTimestamp;

      const genres = global.ECO_GENRES ? global.ECO_GENRES.classify({ name, appId }) : ['Outros'];
      const primaryGenre = genres[0] || 'Outros';
      genres.forEach(g => { genreCounts[g] = (genreCounts[g] || 0) + 1; });

      const magnetIdx = rawUrl.indexOf('#magnet:');
      const magnetUri = magnetIdx !== -1 ? rawUrl.slice(magnetIdx + 1) : rawUrl;

      games.push({
        idx: games.length,
        name,
        version,
        build,
        size,
        sizeValue,
        dateRaw: rawDate,
        date: formatDateStr(rawDate, source.dateFormat),
        dateTimestamp,
        appId,
        imageUrl,
        url: rawUrl,
        magnetUri,
        password,
        official,
        genres,
        primaryGenre
      });
    }

    const lastUpdate = maxTs ? formatDateStr(new Date(maxTs).toISOString().slice(0, 10), 'YYYY-MM-DD') : 'N/A';
    return {
      source,
      games,
      genreCounts,
      totalGames: games.length,
      totalSizeGb,
      totalSizeFormatted: formatSizeTotal(totalSizeGb),
      lastUpdate
    };
  }

  function resolveCatalogCsvUrl(source, versionSha) {
    const csvFilesCfg = (global.CONFIG && global.CONFIG.csvFiles) || {};
    const filename = csvFilesCfg[source.id] || source.csvFile;
    const encoded = filename.includes('/')
      ? filename.split('/').map(encodeURIComponent).join('/')
      : encodeURIComponent(filename);

    if ((global.CATALOG_CONFIG && global.CATALOG_CONFIG.id === source.id) || filename.includes('/')) {
      const localPath = (global.CATALOG_CONFIG && global.CATALOG_CONFIG.csvFile) || encoded;
      return versionSha ? `${localPath}?v=${String(versionSha).slice(0, 8)}` : localPath;
    }

    const base = getSourceBaseUrl(source.id);
    if (!base || base.includes('catalogo.html')) return encoded;
    return versionSha ? `${base}/${encoded}?v=${String(versionSha).slice(0, 8)}` : `${base}/${encoded}`;
  }

  const _csvInflight = new Map();
  let _prefetchStarted = false;

  async function loadCatalog(catId, versionSha, onProgress) {
    const id = (catId || (global.CATALOG_CONFIG && global.CATALOG_CONFIG.id) || 'byxatab').toLowerCase();
    if (_csvCache.has(id)) {
      if (typeof onProgress === 'function') onProgress({ phase: 'done', pct: 100 });
      return _csvCache.get(id);
    }

    if (_csvInflight.has(id)) {
      const data = await _csvInflight.get(id);
      if (typeof onProgress === 'function') onProgress({ phase: 'done', pct: 100 });
      return data;
    }

    const source = SOURCES.find(s => s.id === id) || SOURCES[0];
    const fetchUrl = resolveCatalogCsvUrl(source, versionSha);
    if (typeof onProgress === 'function') onProgress({ phase: 'download', pct: 14 });

    const reqPromise = (async () => {
      const resp = await fetch(fetchUrl);
      if (!resp.ok) throw new Error('Falha ao ler ' + fetchUrl + ' (HTTP ' + resp.status + ')');

      let buf;
      const totalBytes = Number(resp.headers.get('content-length') || 0);
      if (resp.body && typeof resp.body.getReader === 'function' && typeof onProgress === 'function') {
        const reader = resp.body.getReader();
        const chunks = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.byteLength;
            const pct = totalBytes > 0
              ? Math.min(54, 16 + Math.round((received / totalBytes) * 38))
              : Math.min(52, 16 + Math.round(received / 25000));
            onProgress({ phase: 'download', pct, loaded: received, total: totalBytes });
          }
        }
        const merged = new Uint8Array(received);
        let offset = 0;
        for (const ch of chunks) {
          merged.set(ch, offset);
          offset += ch.byteLength;
        }
        buf = merged.buffer;
      } else {
        buf = await resp.arrayBuffer();
        if (typeof onProgress === 'function') onProgress({ phase: 'download', pct: 54 });
      }

      if (typeof onProgress === 'function') onProgress({ phase: 'decompress', pct: 64 });
      const csvText = await gunzipBuffer(buf);
      if (typeof onProgress === 'function') onProgress({ phase: 'parse', pct: 78 });
      const parsed = parseCsvText(csvText, source);
      _csvCache.set(source.id, parsed);
      if (typeof onProgress === 'function') onProgress({ phase: 'done', pct: 86 });
      return parsed;
    })().finally(() => {
      _csvInflight.delete(id);
    });

    _csvInflight.set(id, reqPromise);
    return reqPromise;
  }

  function prefetchAllCatalogs() {
    if (global.CATALOG_CONFIG || _prefetchStarted) return;
    try {
      const conn = global.navigator && (global.navigator.connection || global.navigator.mozConnection || global.navigator.webkitConnection);
      if (conn && conn.saveData) return;
    } catch (_) {}
    _prefetchStarted = true;

    const runQueue = async () => {
      const queue = SOURCES.map(s => s.id).filter(id => !_csvCache.has(id));
      const workers = [0, 1].map(async () => {
        while (queue.length) {
          const nextId = queue.shift();
          if (!nextId || _csvCache.has(nextId)) continue;
          try {
            await loadCatalog(nextId);
          } catch (_) {}
        }
      });
      await Promise.all(workers);
    };

    const schedule = () => {
      if (typeof global.requestIdleCallback === 'function') {
        global.requestIdleCallback(() => { runQueue(); }, { timeout: 1400 });
      } else {
        setTimeout(runQueue, 450);
      }
    };
    setTimeout(schedule, 320);
  }

  async function searchAllCatalogs(query, onProgress) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    const results = await Promise.all(SOURCES.map(async src => {
      try {
        const data = await loadCatalog(src.id);
        if (onProgress) onProgress(src.id);
        const matches = [];
        const seen = new Set();
        for (const g of data.games) {
          if (g.name.toLowerCase().includes(q)) {
            if (!seen.has(g.name)) {
              seen.add(g.name);
              matches.push(g);
            }
          }
        }
        return { source: src, matches };
      } catch (_) {
        return { source: src, matches: [] };
      }
    }));
    return results.filter(r => r.matches.length > 0);
  }

  async function refreshGameCounts() {
    if (global.CATALOG_CONFIG) return;
    try {
      const resp = await fetch(`games-count.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return null;
      const data = await resp.json();
      if (!data) return null;
      SOURCES.forEach(s => {
        if (typeof data[s.id] === 'number' && data[s.id] > 0) {
          s.gameCount = data[s.id];
        }
      });
      global.ECO.totalGamesAllCatalogs = typeof data.totalGames === 'number' && data.totalGames > 0
        ? data.totalGames
        : SOURCES.reduce((sum, x) => sum + x.gameCount, 0);
      return data;
    } catch (_) {
      return null;
    }
  }

  function normalizeSteamPayload(raw) {
    const d = (raw && raw.details) ? raw.details : raw;
    if (!d || (!d.name && !d.short_description && !d.header_image)) return null;
    return {
      name: decodeHtmlEntities(d.name || ''),
      short_description: decodeHtmlEntities(d.short_description || ''),
      header_image: d.header_image || '',
      screenshots: Array.isArray(d.screenshots) ? d.screenshots : [],
      genres: Array.isArray(d.genres) ? d.genres : [],
      developers: Array.isArray(d.developers) ? d.developers : [],
      publishers: Array.isArray(d.publishers) ? d.publishers : [],
      release_date: d.release_date || '',
      metacritic: d.metacritic || null,
      recommendations: d.recommendations || null,
      price_formatted: d.price_formatted || '',
      price_initial: d.price_initial || '',
      discount_percent: d.discount_percent || 0
    };
  }

  async function fetchSteamDetails(appId) {
    const clean = String(appId || '').trim();
    if (!/^\d+$/.test(clean)) return null;
    if (_steamCache.has(clean)) return _steamCache.get(clean);

    try {
      const cached = localStorage.getItem('steam_app_v2_' + clean);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < 7 * 24 * 60 * 60 * 1000) {
          _steamCache.set(clean, parsed.data);
          return parsed.data;
        }
      }
    } catch (_) {}

    const base = getApiBase();
    const endpoints = [`${base}/api/steam-details?appid=${clean}`];
    if (base) endpoints.push(`/api/steam-details?appid=${clean}`);

    for (const url of endpoints) {
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
        const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
        if (tm) clearTimeout(tm);
        if (res.ok) {
          const json = await res.json();
          if (json && (json.success || json.ok)) {
            const details = normalizeSteamPayload(json);
            if (details) {
              _steamCache.set(clean, details);
              try {
                localStorage.setItem('steam_app_v2_' + clean, JSON.stringify({ data: details, timestamp: Date.now() }));
              } catch (_) {}
              return details;
            }
          }
        }
      } catch (_) {}
    }

    return null;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function handleImgError(img) {
    if (!img) return;
    img.onerror = null;
    img.src = 'assets/capa_padrao.jpg';
  }

  function getQueryParam(name, fallback) {
    try {
      const params = new URLSearchParams(global.location.search);
      return params.get(name) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function getGenreBreakdown(games) {
    const counts = {};
    games.forEach(g => {
      (g.genres || ['Outros']).forEach(gn => {
        counts[gn] = (counts[gn] || 0) + 1;
      });
    });
    const order = global.ECO_GENRES ? global.ECO_GENRES.ORDER : Object.keys(counts);
    const list = [{ name: 'Todos', count: games.length }];
    order.forEach(name => {
      if (counts[name]) list.push({ name, count: counts[name] });
    });
    Object.keys(counts).forEach(name => {
      if (!order.includes(name) && counts[name]) list.push({ name, count: counts[name] });
    });
    return list;
  }

  function normalizeHomoglyphs(str) {
    const map = {
      'а': 'a', 'А': 'A', 'в': 'b', 'В': 'B', 'е': 'e', 'Е': 'E',
      'к': 'k', 'К': 'K', 'м': 'm', 'М': 'M', 'н': 'h', 'Н': 'H',
      'о': 'o', 'О': 'O', 'р': 'p', 'Р': 'P', 'с': 'c', 'С': 'C',
      'т': 't', 'Т': 'T', 'у': 'y', 'У': 'Y', 'х': 'x', 'Х': 'X'
    };
    return String(str || '').replace(/[аАвВеЕкКмМнНоОрРсСтТуУхХ]/g, ch => map[ch] || ch);
  }

  function cleanGameTitle(raw) {
    if (!raw) return '';
    let t = normalizeHomoglyphs(raw);
    t = t.replace(/\[[^\]]*\]/g, ' ');
    t = t.replace(/\((GOG|Repack|Setup|Portable|FitGirl|DODI|ByXATAB|OnlineFix|Online-Fix|SteamRip|HotFix|MULTi\d+|Rus|Eng|\+?Unrated|20\d{2}|build\s*\d+)[^)]*\)/gi, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    t = t.replace(/\+\s*(\d+\s*)?(DLCs?|All DLCs?|Bonus(\s+OSTs?)?|OSTs?|MULTi\d+|Windows\s*\d*\s*Fix|Fix|Update).*$/i, ' ');
    t = t.replace(/\/\s*v?\d+(?:\.\d+)+(?:[a-z0-9._-]*)?.*$/i, ' ');
    t = t.replace(/\/\s*(patches|патчи|только|hotfix|dlc|update).*$/i, ' ');
    t = t.replace(/\s+-\s+(patches|патчи|только|hotfix|dlc|update|campaign only|multilanguage).*$/i, ' ');
    t = t.replace(/[-–—]\s*(Campaign Only|Dilogy HotFix|HotFix)\s*$/i, ' ');
    t = t.replace(/\bv\d+(?:\.\d+)+(?:_[a-z]+)?(?:_)?\b.*$/i, ' ');
    t = t.replace(/\s+(?:\+\s*)?(?:ver\.?|version|build|rev\.?|update)\s*[:.]?\s*v?\d+(?:[.\-_]\d+)*[a-z0-9._\-]*$/i, ' ');
    t = t.replace(/\s+b\d{5,8}$/i, ' ');
    t = t.replace(/\s+(?:\+\s*)?v?\d+\.\d+\.\d+(?:\.\d+)*(?:[a-z]\d*)?(?:-[a-z0-9._]+)?(?:\s+hotfix|\s+fix)?$/i, ' ');
    t = t.replace(/\s+(?:\+\s*)?v?[2-9]\.\d+[a-z]\d*(?:-[a-z0-9._]+)?$/i, ' ');
    if (!/\bghost\s+1\.0\b/i.test(t)) {
      t = t.replace(/\s+(?:\+\s*)?v?1\.\d+(?:[a-z]\d*)?(?:-[a-z0-9._]+)?(?:\s+hotfix|\s+fix)?$/i, ' ');
    }
    t = t.replace(/\s+(?:HotFix|RePack|Repack)$/i, ' ');
    t = t.replace(/(?:_gog|_steam|_portable|_repack|_)+$/i, ' ');
    t = t.replace(/\)\s*$/g, '');
    return t.replace(/\s+/g, ' ').replace(/[:\-–—,\s]+$/g, '').trim();
  }

  function appendIgAffiliate(url) {
    if (!url) return 'https://www.instant-gaming.com/pt/?igr=gamer-80b395a';
    if (/[?&]igr=/i.test(url)) return url;
    return url + (url.includes('?') ? '&' : '?') + 'igr=gamer-80b395a';
  }

  function getInstantGamingUrl(name) {
    const clean = cleanGameTitle(name) || String(name || '').trim();
    return appendIgAffiliate(`https://www.instant-gaming.com/pt/pesquisar/?query=${encodeURIComponent(clean)}`);
  }

  function storeIgResult(cacheKey, json) {
    if (json && json.ok && json.price_formatted) {
      if (json.url) json.url = appendIgAffiliate(json.url);
      if (json.search_url) json.search_url = appendIgAffiliate(json.search_url);
      _igCache.set(cacheKey, json);
      try {
        localStorage.setItem('ig_price_v2_' + cacheKey, JSON.stringify({ ts: Date.now(), data: json }));
      } catch (_) {}
      return json;
    }
    _igCache.set(cacheKey, null);
    return null;
  }

  function readCachedIg(cacheKey) {
    if (_igCache.has(cacheKey)) return { hit: true, val: _igCache.get(cacheKey) };
    try {
      const stored = localStorage.getItem('ig_price_v2_' + cacheKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Date.now() - parsed.ts < 6 * 60 * 60 * 1000) {
          if (parsed.data && parsed.data.url) parsed.data.url = appendIgAffiliate(parsed.data.url);
          _igCache.set(cacheKey, parsed.data);
          return { hit: true, val: parsed.data };
        }
      }
    } catch (_) {}
    return { hit: false, val: null };
  }

  async function flushIgBatchQueue() {
    const items = _batchQueue;
    _batchQueue = [];
    _batchTimer = null;
    if (!items.length) return;

    const base = getApiBase();
    const byQuery = new Map();
    items.forEach(item => {
      if (!byQuery.has(item.clean)) byQuery.set(item.clean, []);
      byQuery.get(item.clean).push(item);
    });

    const queries = Array.from(byQuery.keys());
    const chunks = [];
    for (let i = 0; i < queries.length; i += 12) {
      chunks.push(queries.slice(i, i + 12));
    }

    await Promise.all(chunks.map(async chunk => {
      let resolved = false;
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctrl ? setTimeout(() => ctrl.abort(), 9000) : null;
        const res = await fetch(`${base}/api/ig-batch`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ queries: chunk }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (res.ok) {
          const json = await res.json();
          if (json && json.ok && json.results) {
            resolved = true;
            chunk.forEach(cq => {
              const out = storeIgResult(cq.toLowerCase(), json.results[cq]);
              (byQuery.get(cq) || []).forEach(w => w.resolve(out));
            });
          }
        }
      } catch (_) {}

      if (!resolved) {
        await Promise.all(chunk.map(async cq => {
          let out = null;
          try {
            const r = await fetch(`${base}/api/ig?q=${encodeURIComponent(cq)}`);
            if (r.ok) {
              out = storeIgResult(cq.toLowerCase(), await r.json());
            }
          } catch (_) {}
          (byQuery.get(cq) || []).forEach(w => w.resolve(out));
        }));
      }
    }));
  }

  function fetchInstantGamingPrice(rawName) {
    const clean = cleanGameTitle(rawName);
    if (!clean || clean.length < 2) return Promise.resolve(null);
    const cacheKey = clean.toLowerCase();

    const cached = readCachedIg(cacheKey);
    if (cached.hit) return Promise.resolve(cached.val);
    if (_igInflight.has(cacheKey)) return _igInflight.get(cacheKey);

    const promise = new Promise(resolve => {
      _batchQueue.push({ clean, cacheKey, resolve });
      if (_batchQueue.length >= 12) {
        if (_batchTimer) clearTimeout(_batchTimer);
        flushIgBatchQueue();
      } else if (!_batchTimer) {
        _batchTimer = setTimeout(flushIgBatchQueue, 35);
      }
    }).finally(() => {
      _igInflight.delete(cacheKey);
    });

    _igInflight.set(cacheKey, promise);
    return promise;
  }

  function getYouTubeSearchUrl(name) {
    const clean = cleanGameTitle(name) || String(name || '').trim();
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${clean} official trailer`)}`;
  }

  async function fetchYouTubeTrailer(rawName) {
    const clean = cleanGameTitle(rawName);
    if (!clean || clean.length < 2) return null;
    const cacheKey = clean.toLowerCase();
    if (_ytCache.has(cacheKey)) return _ytCache.get(cacheKey);
    if (_ytInflight.has(cacheKey)) return _ytInflight.get(cacheKey);

    try {
      const stored = localStorage.getItem('yt_trailer_v1_' + cacheKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Date.now() - parsed.ts < 6 * 60 * 60 * 1000) {
          _ytCache.set(cacheKey, parsed.data);
          return parsed.data;
        }
      }
    } catch (_) {}

    const base = getApiBase();
    const reqPromise = (async () => {
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctrl ? setTimeout(() => ctrl.abort(), 9000) : null;
        const res = await fetch(`${base}/api/yt?q=${encodeURIComponent(clean)}`, ctrl ? { signal: ctrl.signal } : undefined);
        if (tm) clearTimeout(tm);
        if (res.ok) {
          const json = await res.json();
          if (json) {
            _ytCache.set(cacheKey, json);
            try {
              if (json.ok) localStorage.setItem('yt_trailer_v1_' + cacheKey, JSON.stringify({ ts: Date.now(), data: json }));
            } catch (_) {}
            return json;
          }
        }
      } catch (_) {}
      return { ok: false, search_url: getYouTubeSearchUrl(clean) };
    })().finally(() => {
      _ytInflight.delete(cacheKey);
    });

    _ytInflight.set(cacheKey, reqPromise);
    return reqPromise;
  }

  function getBuyUrl(rawUrl) {
    const raw = String(rawUrl || '').trim();
    if (!raw || raw === '#') return '#';
    if (/^https?:\/\/regirako\.github\.io\/Magnet2URL\/#magnet:/i.test(raw)) return raw;
    if (/^magnet:/i.test(raw)) return `https://regirako.github.io/Magnet2URL/#${raw}`;
    return raw;
  }

  function getSteamUrl(game) {
    if (game && game.appId && /^\d+$/.test(String(game.appId).trim())) {
      return `https://store.steampowered.com/app/${String(game.appId).trim()}/`;
    }
    const clean = cleanGameTitle((game && game.name) || '') || 'PC Game';
    return `https://store.steampowered.com/search/?term=${encodeURIComponent(clean)}`;
  }

  const FIXED_BANNER_GAMES = [
    { appId: '3764200', cleanName: 'Resident Evil Requiem', matchTerm: 'resident evil requiem', imageUrl: 'assets/banner/resident-evil-requiem.webp', objectPos: '10% 34%', primaryGenre: 'Terror', genres: ['Terror', 'Ação', 'Sobrevivência'], preferredSources: ['ecologica', 'byxatab', 'igruha', 'fitgirl', 'dodi'] },
    { appId: '3669870', cleanName: 'Control Resonant', matchTerm: 'control resonant', imageUrl: 'assets/banner/control-resonant.jpg', objectPos: '16% 28%', primaryGenre: 'Ação', genres: ['Ação', 'Aventura', 'Ficção'], preferredSources: ['ecologica', 'byxatab', 'igruha', 'fitgirl', 'dodi', 'gog'] },
    { appId: '4115450', cleanName: 'Phantom Blade Zero', matchTerm: 'phantom blade zero', imageUrl: 'assets/banner/phantom-blade-zero.avif', primaryGenre: 'Ação', genres: ['Ação', 'RPG', 'Aventura'], preferredSources: ['ecologica', 'fitgirl', 'dodi', 'byxatab', 'igruha'] },
    { appId: '3321460', cleanName: 'Crimson Desert', matchTerm: 'crimson desert', imageUrl: 'assets/banner/crimson-desert.jpg', primaryGenre: 'Aventura', genres: ['Aventura', 'Ação', 'RPG'], preferredSources: ['ecologica', 'byxatab', 'igruha', 'dodi', 'insaneramzes'] },
    { appId: '3751260', cleanName: 'The Blood of Dawnwalker', matchTerm: 'blood of dawnwalker', imageUrl: 'assets/banner/blood-of-dawnwalker.avif', primaryGenre: 'RPG', genres: ['RPG', 'Ação', 'Fantasia'], preferredSources: ['ecologica', 'byxatab', 'gog', 'igruha', 'dodi'] }
  ];

  function mapSpotlightEntry(spec, ecoCat) {
    let matched = null;
    let matchedSource = SOURCES.find(s => s.id === spec.preferredSources[0]) || SOURCES[0];

    if (ecoCat && ecoCat.games) {
      matched = ecoCat.games.find(g => {
        const clean = cleanGameTitle(g.name).toLowerCase();
        return (String(g.appId || '').trim() === spec.appId && !/nightreign/i.test(g.name)) ||
          clean === spec.matchTerm ||
          (clean.includes(spec.matchTerm) && !/nightreign/i.test(clean));
      });
      if (matched) matchedSource = ecoCat.source;
    }

    const fallbackUrl = getCatalogHref(matchedSource.id) || getSourceBaseUrl(matchedSource.id) || '#';
    return {
      appId: spec.appId,
      cleanName: spec.cleanName,
      name: (matched && matched.name) || spec.cleanName,
      primaryGenre: spec.primaryGenre,
      genres: spec.genres || [spec.primaryGenre],
      imageUrl: spec.imageUrl,
      objectPos: spec.objectPos || '',
      magnetUri: (matched && (matched.magnetUri || matched.url)) || fallbackUrl,
      url: (matched && (matched.url || matched.magnetUri)) || fallbackUrl,
      version: (matched && matched.version) || 'Release',
      size: (matched && matched.size) || 'N/A',
      sourceId: matchedSource.id,
      sourceName: matchedSource.name,
      hasLiveMagnet: Boolean(matched && (matched.url || matched.magnetUri)),
      instantGamingUrl: getInstantGamingUrl(spec.cleanName),
      steamUrl: getSteamUrl({ appId: spec.appId, name: spec.cleanName })
    };
  }

  function getSpotlightGamesSync() {
    const cachedEco = _csvCache.get('ecologica') || null;
    return FIXED_BANNER_GAMES.map(spec => mapSpotlightEntry(spec, cachedEco));
  }

  async function pickSpotlightGames() {
    let ecoCat = null;
    try {
      ecoCat = await loadCatalog('ecologica');
    } catch (_) {}
    return FIXED_BANNER_GAMES.map(spec => mapSpotlightEntry(spec, ecoCat));
  }

  async function pickRandomGame(excludeKey) {
    const poolSources = SOURCES.slice();
    for (let i = poolSources.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = poolSources[i];
      poolSources[i] = poolSources[j];
      poolSources[j] = tmp;
    }

    const cachedReady = poolSources.filter(s => _csvCache.has(s.id) && _csvCache.get(s.id).games && _csvCache.get(s.id).games.length);
    const orderedSources = cachedReady.length
      ? cachedReady.concat(poolSources.filter(s => !cachedReady.includes(s)))
      : poolSources;

    for (const src of orderedSources) {
      try {
        const data = await loadCatalog(src.id);
        const list = (data && data.games) || [];
        if (!list.length) continue;

        let chosen = list[Math.floor(Math.random() * list.length)];
        if (excludeKey && list.length > 1) {
          for (let tries = 0; tries < 5; tries++) {
            const candidate = list[Math.floor(Math.random() * list.length)];
            const key = `${src.id}::${candidate.idx}::${candidate.name}`;
            if (key !== excludeKey) {
              chosen = candidate;
              break;
            }
          }
        }
        return {
          game: Object.assign({}, chosen, { sourceId: src.id, sourceName: src.name }),
          source: src
        };
      } catch (_) {}
    }
    return null;
  }

  const I18N = buildI18nMap();
  applyTheme(readStoredTheme());

  global.ECO = {
    sources: SOURCES,
    guides: GUIDES,
    utilities: UTILITIES,
    socials: SOCIALS,
    i18n: I18N,
    totalGamesAllCatalogs: SOURCES.reduce((s, x) => s + x.gameCount, 0),
    getSourceBaseUrl,
    getCatalogHref,
    readStoredLang,
    saveStoredLang,
    readStoredTheme,
    saveStoredTheme,
    applyTheme,
    withLangHash,
    getApiBase,
    refreshGameCounts,
    loadCatalog,
    prefetchAllCatalogs,
    formatSizeTotal,
    searchAllCatalogs,
    fetchSteamDetails,
    fetchInstantGamingPrice,
    fetchYouTubeTrailer,
    getYouTubeSearchUrl,
    parseCsvText,
    getGenreBreakdown,
    cleanGameTitle,
    appendIgAffiliate,
    getInstantGamingUrl,
    getBuyUrl,
    getSteamUrl,
    getSpotlightGamesSync,
    pickSpotlightGames,
    pickRandomGame,
    translateProCon,
    escapeHtml,
    handleImgError,
    getQueryParam
  };
})(typeof window !== 'undefined' ? window : globalThis);
