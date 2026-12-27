/* Pre-indexed Steam Store Genre Map + Dynamic Cache + Regex Fallback (10 Separated Genres) */
(function (global) {
  const GENRE_ORDER = [
    'Ação',
    'RPG',
    'Aventura',
    'Estratégia',
    'Simulação',
    'Indie',
    'Corrida',
    'Esportes',
    'Terror',
    'Sobrevivência',
    'Outros'
  ];

  const CODE_TO_GENRE = [
    'Ação',
    'RPG',
    'Aventura',
    'Estratégia',
    'Simulação',
    'Indie',
    'Corrida',
    'Esportes',
    'Terror',
    'Sobrevivência'
  ];

  const APPID_GENRES = {
    '3768760': ['Ação', 'Aventura'],
    '1675830': ['Aventura', 'Indie'],
    '793460': ['Estratégia', 'Simulação'],
    '251570': ['Sobrevivência', 'Terror', 'RPG'],
    '1245620': ['Ação', 'RPG'],
    '1091500': ['RPG', 'Ação'],
    '1086940': ['RPG', 'Estratégia'],
    '3764200': ['Terror', 'Ação', 'Aventura'],
    '3669870': ['Ação', 'Aventura'],
    '4115450': ['Ação', 'RPG'],
    '3321460': ['Aventura', 'RPG', 'Ação'],
    '3751260': ['RPG', 'Ação']
  };

  const RULES = [
    { genre: 'Corrida', re: /\b(race|racing|rally|drift|forza|need for speed|f1\s*\d+|motogp|wrc|assetto|grid|dirt|gran turismo|ride\s*\d|mx vs|snowrunner|mudrunner|spintires|carx|trackmania|burnout|flatout|wreckfest|dakar|kart|speedway|motorsport|le mans|hot wheels|burnout|ridge racer|wipeout|test drive|project cars)\b/i },
    { genre: 'Esportes', re: /\b(fifa|fc\s*2\d|efootball|pes\s*\d+|nba|nfl|nhl|mlb|skate|tony hawk|nascar|golf|tennis|wwe|ufc|football|soccer|basketball|baseball|hockey|boxing|wrestling|cricket|rugby|volleyball|sport|sports|esportes|olympic|descenders|steep|riders republic|snooker|billiards|bowling)\b/i },
    { genre: 'Terror', re: /\b(resident evil|silent hill|outlast|amnesia|layers of fear|dead space|alan wake|fatal frame|phasmophobia|tormented souls|alone in the dark|soma|scorn|madison|visage|mortuary|backrooms|hellraiser|horror|nightmare|terror|haunted|asylum|little nightmares|fear|scary|slasher|dark pictures|directive 8020|bendy|five nights|poppy playtime|slender|blair witch|clock tower|fatal frame|corpse party)\b/i },
    { genre: 'Sobrevivência', re: /\b(subnautica|green hell|the forest|sons of the forest|dying light|days gone|state of decay|dayz|dont starve|don't starve|project zomboid|valheim|raft|frostpunk|long dark|stalker|s\.t\.a\.l\.k\.e\.r|7 days to die|dead island|dead by daylight|zombie|zombies|undead|survival|survive|sobrevivência|stranded|palworld|enshrouded|conan exiles|rust|grounded|stray blade|barotrauma)\b/i },
    { genre: 'Estratégia', re: /\b(age of empires|age of wonders|age of mythology|civilization|total war|hearts of iron|crusader kings|europa universalis|stellaris|victoria|company of heroes|command & conquer|red alert|starcraft|warcraft|xcom|jagged alliance|phoenix point|cities:\s*skylines|manor lords|anno\s*\d+|tropico|banished|rimworld|dwarf fortress|factorio|satisfactory|dyson sphere|into the breach|slay the spire|darkest dungeon|wildfrost|desperados|shadow tactics|commandos|stronghold|men of war|wargame|warno|syrian warfare|heroes of might|disciples|strategy|tactics|tactical|commander|tycoon|operator|king's bounty|empire|conquest|kingdoms|warfare|battalion|legion|chess|tower defense|deckbuilder|roguelike|cards|dominions|sudden strike|blitzkrieg|homeworld|endless space|endless legend|panzer|warhammer 40|cossacks|blitzkrieg|settlers|spellforce|majesty|port royale|patrician|railroad|anno)\b/i },
    { genre: 'RPG', re: /\b(elden ring|dark souls|demon's souls|bloodborne|sekiro|lies of p|lords of the fallen|nioh|cyberpunk|witcher|skyrim|oblivion|morrowind|elder scrolls|fallout|starfield|baldur's gate|divinity|pillars of eternity|pathfinder|rogue trader|wasteland|disco elysium|persona|shin megami|metaphor|final fantasy|dragon quest|tales of|ys\s*[ivx\d]|octopath|chrono|xenoblade|yakuza|like a dragon|kingdom come|mount & blade|dragon's dogma|monster hunter|diablo|grim dawn|titan quest|last epoch|path of exile|torchlight|dragon age|mass effect|kotor|neverwinter|gothic|risen|elex|greedfall|vampyr|outer worlds|avowed|undertale|deltarune|sea of stars|chained echoes|rpg|dungeon|wizard|mage|sorcerer|paladin|arcane|fantasy|soulslike|jrpg|arpg|dawnwalker|icewind dale|planescape|arcanum|sacred|two worlds|fable|atelier|trails of|ys\b|rune factory)\b/i },
    { genre: 'Simulação', re: /\b(simulator|simulador|simulation|euro truck|american truck|flight simulator|microsoft flight|farming simulator|car mechanic|pc building|house flipper|powerwash|train sim|bus simulator|aviation|planet zoo|planet coaster|rollercoaster|jurassic world|kerbal|prison architect|two point|the sims|sims\s*\d|18 wheels|msfs|x-plane|dcs|il-2|tycoon|management|manager|mechanic|cockpit|airline|railroad|shipyard|foundry|trainz|harvest moon|story of seasons|pinball|tabletop)\b/i },
    { genre: 'Aventura', re: /\b(uncharted|tomb raider|last of us|plague tale|hellblade|god of war|horizon|death stranding|heavy rain|detroit|beyond|life is strange|walking dead|wolf among us|tales from|syberia|monkey island|broken sword|grim fandango|myst|deponia|sherlock holmes|agatha christie|hercule poirot|outer wilds|firewatch|pentiment|citizen sleeper|1000xresist|ori and|stray|kena|journey|abzu|gris|neva|spiritfarer|sable|it takes two|a way out|portal|talos|witness|antichamber|blue prince|adventure|quest|odyssey|expedition|mystery|detective|noir|island|chronicle|tale|tales|story|memories|dream|dreams|secret|forgotten|crimson desert|sam & max|day of the tentacle|full throttle|riven|longest journey|dreamfall|gabriel knight|king's quest|space quest|lego )\b/i },
    { genre: 'Indie', re: /\b(hollow knight|hades|celeste|cuphead|dead cells|katana zero|hotline miami|enter the gungeon|binding of isaac|risk of rain|vampire survivors|brotato|balatro|stardew|terraria|core keeper|graveyard keeper|moonlighter|cult of the lamb|tunic|death's door|shovel knight|blasphemous|guacamelee|axiom verge|ender lilies|ender magnolia|nine sols|limbo|inside|cocoon|pizza tower|neon white|ultrakill|dusk|amid evil|signalis|crow country|crosscode|dave the diver|dredge|eastward|omori|lisa|inscryption|pony island|stanley parable|superliminal|pixel|retro|roguelite|metroidvania|platformer|indie|cozy|arcade|puzzle|198x|7th sector|8doors|hat in time|cave story|spelunky|fez|braid|bastion|transistor|pyre|slime rancher|submerged|abzu)\b/i },
    { genre: 'Ação', re: /\b(call of duty|modern warfare|battlefield|counter-strike|halo|doom|quake|wolfenstein|half-life|titanfall|crysis|far cry|farcry|grand theft auto|gta|red dead|mafia|max payne|hitman|splinter cell|metal gear|devil may cry|bayonetta|ninja gaiden|spider-man|batman|arkham|middle-earth|shadow of mordor|assassin's creed|watch dogs|saints row|sleeping dogs|just cause|mad max|ghost of tsushima|rise of the ronin|sifu|armored core|ace combat|space marine|helldivers|payday|killing floor|remnant|robocop|terminator|sniper|ghost recon|rainbow six|ready or not|borderlands|bioshock|dishonored|prey|deathloop|control|star wars|jedi|battlefront|007|james bond|mortal kombat|street fighter|tekken|guilty gear|soulcalibur|dragon ball|naruto|one piece|sonic|mega man|castlevania|warriors|musou|samurai|ninja|shooter|combat|strike|assault|battle|blade|sword|gun|mech|robocop|rage|slayer|shadow|phantom blade|gears of war|turok|duke nukem|serious sam|painkiller|postal|manhunt|prototype|infamous|just cause|dead rising|saints row|mercenaries|army men|bloodrayne|Legacy of Kain|tomb raider)\b/i }
  ];

  let _dynMapCache = null;

  function readDynMap() {
    if (_dynMapCache) return _dynMapCache;
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('eco_dyn_genres_v1') : null;
      _dynMapCache = raw ? JSON.parse(raw) : {};
    } catch (_) {
      _dynMapCache = {};
    }
    return _dynMapCache;
  }

  function decodeCodeString(codeStr) {
    if (!codeStr) return [];
    const out = [];
    for (let i = 0; i < codeStr.length; i++) {
      const idx = parseInt(codeStr[i], 10);
      const label = CODE_TO_GENRE[idx];
      if (label && !out.includes(label)) out.push(label);
    }
    return out;
  }

  function normalizeSteamGenre(steamLabel) {
    const s = String(steamLabel || '').toLowerCase();
    const out = [];
    if (s.includes('ação') || s.includes('action')) out.push('Ação');
    if (s.includes('rpg')) out.push('RPG');
    if (s.includes('aventura') || s.includes('adventure')) out.push('Aventura');
    if (s.includes('estrat') || s.includes('strategy')) out.push('Estratégia');
    if (s.includes('simula')) out.push('Simulação');
    if (s.includes('indie')) out.push('Indie');
    if (s.includes('corrida') || s.includes('racing')) out.push('Corrida');
    if (s.includes('esport') || s.includes('sport')) out.push('Esportes');
    if (s.includes('terror') || s.includes('horror')) out.push('Terror');
    if (s.includes('sobreviv') || s.includes('survival')) out.push('Sobrevivência');
    return out;
  }

  function encodeSteamGenreList(steamLabels) {
    const codes = [];
    (steamLabels || []).forEach(lbl => {
      normalizeSteamGenre(lbl).forEach(norm => {
        const idx = CODE_TO_GENRE.indexOf(norm);
        if (idx !== -1 && !codes.includes(String(idx))) codes.push(String(idx));
      });
    });
    return codes.join('');
  }

  function saveDynamicBatch(batchObj) {
    if (!batchObj || typeof batchObj !== 'object') return false;
    const dyn = readDynMap();
    let changed = false;
    Object.entries(batchObj).forEach(([appId, codes]) => {
      const cleanId = String(appId || '').trim();
      const val = Array.isArray(codes) ? encodeSteamGenreList(codes) : String(codes || '');
      if (cleanId && val && dyn[cleanId] !== val) {
        dyn[cleanId] = val;
        changed = true;
      }
    });
    if (changed && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('eco_dyn_genres_v1', JSON.stringify(dyn));
      } catch (_) {}
    }
    return changed;
  }

  function saveSteamDetailsGenres(appId, steamGenres) {
    const cleanId = String(appId || '').trim();
    if (!/^\d+$/.test(cleanId) || !Array.isArray(steamGenres) || !steamGenres.length) return false;
    const codes = encodeSteamGenreList(steamGenres);
    if (!codes) return false;
    return saveDynamicBatch({ [cleanId]: codes });
  }

  function hasKnownSteamMapping(appId) {
    const clean = String(appId || '').trim();
    if (!/^\d+$/.test(clean)) return false;
    if (APPID_GENRES[clean]) return true;
    if (global.ECO_STEAM_GENRE_DB && global.ECO_STEAM_GENRE_DB[clean]) return true;
    const dyn = readDynMap();
    return Boolean(dyn[clean]);
  }

  function normTitleKey(raw) {
    return String(raw || '')
      .toLowerCase()
      .replace(/\[[^\]]*\]|\([^)]*\)/g, ' ')
      .replace(/\+\s*(all\s*)?dlcs?.*/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function classifyGameGenres(game) {
    const appId = String((game && game.appId) || '').trim();

    if (appId && APPID_GENRES[appId]) {
      return APPID_GENRES[appId];
    }

    // 1. Pre-indexed Steam Store database across all CSVs
    if (appId && global.ECO_STEAM_GENRE_DB && global.ECO_STEAM_GENRE_DB[appId]) {
      const decoded = decodeCodeString(global.ECO_STEAM_GENRE_DB[appId]);
      if (decoded.length) return decoded;
    }

    // 1b. Cross-catalog Steam title match for CSV rows without AppID
    if (global.ECO_STEAM_TITLE_GENRE_DB) {
      const tKey = normTitleKey(game && game.name);
      if (tKey && global.ECO_STEAM_TITLE_GENRE_DB[tKey]) {
        const decodedTitle = decodeCodeString(global.ECO_STEAM_TITLE_GENRE_DB[tKey]);
        if (decodedTitle.length) return decodedTitle;
      }
    }

    // 2. Dynamic Steam batch cache saved in localStorage
    if (appId) {
      const dyn = readDynMap();
      if (dyn[appId]) {
        const decodedDyn = decodeCodeString(dyn[appId]);
        if (decodedDyn.length) return decodedDyn;
      }
    }

    // 3. Individual card Steam details cache (supports both v2 and legacy keys)
    if (appId && typeof localStorage !== 'undefined') {
      for (const prefix of ['steam_app_v2_', 'steam_app_']) {
        try {
          const cached = localStorage.getItem(prefix + appId);
          if (cached) {
            const parsed = JSON.parse(cached);
            const rawGenres = parsed && parsed.data && parsed.data.genres;
            if (Array.isArray(rawGenres) && rawGenres.length) {
              const set = new Set();
              rawGenres.forEach(gl => normalizeSteamGenre(gl).forEach(x => set.add(x)));
              if (set.size) return Array.from(set);
            }
          }
        } catch (_) {}
      }
    }

    // 4. Expanded title regex heuristics for games without AppID
    const name = (game && game.name) || '';
    const matched = [];
    for (const rule of RULES) {
      if (rule.re.test(name)) matched.push(rule.genre);
    }
    if (matched.length > 0) return matched;

    if (/\[Setup GOG\]|\bGOG\b/i.test(name)) return ['Aventura'];
    if (/Multiplayer|Co-?op|Online/i.test(name)) return ['Ação'];
    return ['Outros'];
  }

  function reclassifyGames(games) {
    const counts = {};
    (games || []).forEach(g => {
      const genres = classifyGameGenres(g);
      g.genres = genres;
      g.primaryGenre = genres[0] || 'Outros';
      genres.forEach(gn => { counts[gn] = (counts[gn] || 0) + 1; });
    });
    return counts;
  }

  global.ECO_GENRES = {
    ORDER: GENRE_ORDER,
    classify: classifyGameGenres,
    normalizeSteamGenre,
    saveDynamicBatch,
    saveSteamDetailsGenres,
    hasKnownSteamMapping,
    reclassifyGames
  };
})(typeof window !== 'undefined' ? window : globalThis);
