/* Genre classifier for all 8 real CSV catalogs with separated Corrida, Esportes, Terror, Sobrevivência (Req #7) */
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

  // Real Steam AppID -> primary/secondary genres map
  const APPID_GENRES = {
    '3768760': ['Ação', 'Aventura'],                 // 007 First Light
    '1675830': ['Aventura', 'Indie'],                // 1000xRESIST
    '793460': ['Estratégia', 'Simulação'],           // 112 Operator
    '251570': ['Sobrevivência', 'Terror', 'RPG'],    // 7 Days to Die
    '1245620': ['Ação', 'RPG'],                      // Elden Ring
    '1091500': ['RPG', 'Ação'],                      // Cyberpunk 2077
    '1086940': ['RPG', 'Estratégia'],                // Baldur's Gate 3
    '1669000': ['Estratégia', 'RPG'],                // Age of Wonders 4
    '367520': ['Indie', 'Aventura'],                 // Hollow Knight
    '805550': ['Corrida', 'Simulação'],              // Assetto Corsa Competizione
    '1601580': ['Estratégia', 'Sobrevivência'],      // Frostpunk 2
    '814380': ['Ação', 'Aventura'],                  // Sekiro
    '1363080': ['Estratégia', 'Simulação'],          // Manor Lords
    '632470': ['RPG', 'Indie'],                      // Disco Elysium
    '1145350': ['Indie', 'Ação'],                    // Hades II
    '227300': ['Simulação', 'Corrida'],              // Euro Truck Simulator 2
    '1182900': ['Aventura', 'Ação'],                 // A Plague Tale: Requiem
    '3017860': ['Ação'],                             // DOOM: The Dark Ages
    '1295660': ['Estratégia', 'Simulação'],          // Civilization VII
    '2494780': ['Corrida', 'Indie'],                 // #DRIVE Rally
    '1921480': ['Ação', 'Indie'],                    // #BLUD
    '12520': ['Simulação', 'Corrida'],               // 18 Wheels of Steel
    '1086010': ['Ação', 'Indie'],                    // 198X
    '646270': ['Estratégia', 'Sobrevivência'],       // 60 Parsecs!
    '368360': ['Estratégia', 'Sobrevivência'],       // 60 Seconds!
    '1012880': ['Estratégia', 'Sobrevivência'],      // 60 Seconds! Reatomized
    '2202120': ['Estratégia', 'Ação'],               // 63 Days
    '749250': ['Indie', 'Aventura'],                 // 7th Sector
    '668550': ['Indie', 'Ação'],                     // 8Doors
    '1015140': ['Ação', 'Sobrevivência'],            // 10 Miles to Safety
    '464340': ['Aventura'],                          // Syberia 3
    '485980': ['Estratégia'],                        // Syrian Warfare
    '246760': ['Estratégia', 'RPG'],                 // Legends of Eisenwald
    '813780': ['Estratégia'],                        // Age of Empires II DE
    '271590': ['Ação', 'Aventura'],                  // GTA V
    '1174180': ['Ação', 'Aventura'],                 // Red Dead Redemption 2
    '292030': ['RPG', 'Ação'],                       // Witcher 3
    '489830': ['RPG', 'Aventura'],                   // Skyrim SE
    '377160': ['RPG', 'Ação'],                       // Fallout 4
    '1151640': ['RPG', 'Ação'],                      // Horizon Zero Dawn
    '1593500': ['Ação', 'Aventura'],                 // God of War
    '2322010': ['Ação', 'Aventura'],                 // God of War Ragnarok
    '1817070': ['Ação', 'Aventura'],                 // Spider-Man Remastered
    '2050650': ['Terror', 'Sobrevivência', 'Ação'],  // Resident Evil 4
    '2124490': ['Terror', 'Aventura'],               // Silent Hill 2
    '2379780': ['Indie', 'Estratégia'],              // Balatro
    '413150': ['Indie', 'Simulação'],                // Stardew Valley
    '1551360': ['Corrida'],                          // Forza Horizon 5
    '1623730': ['Sobrevivência', 'Aventura', 'RPG']  // Palworld
  };

  const RULES = [
    { genre: 'Corrida', re: /\b(race|racing|rally|drift|forza|need for speed|f1\s*\d+|motogp|wrc|assetto|grid|dirt|gran turismo|ride\s*\d|mx vs|snowrunner|mudrunner|spintires|carx|trackmania|burnout|flatout|wreckfest|dakar|f1|kart|racing|speedway|need\s*for\s*speed|motorsport|le mans)\b/i },
    { genre: 'Esportes', re: /\b(fifa|fc\s*2\d|efootball|pes\s*\d+|nba|nfl|nhl|mlb|skate|bmx|tony hawk|nascar|golf|tennis|wwe|ufc|football|soccer|basket|basketball|baseball|hockey|boxing|wrestling|cricket|rugby|volleyball|sport|sports|esportes|olympic|descenders|steep|riders republic|рхл)\b/i },
    { genre: 'Terror', re: /\b(resident evil|silent hill|outlast|amnesia|layers of fear|dead space|alan wake|fatal frame|phasmophobia|tormented souls|alone in the dark|soma|scorn|madison|visage|mortuary|backrooms|hellraiser|horror|nightmare|terror|haunted|asylum|ghost|little nightmares|fear|scary|slasher|dark pictures|directive 8020|кошмары|страх)\b/i },
    { genre: 'Sobrevivência', re: /\b(subnautica|green hell|the forest|sons of the forest|dying light|days gone|state of decay|dayz|dont starve|don't starve|project zomboid|valheim|raft|frostpunk|long dark|stalker|s\.t\.a\.l\.k\.e\.r|7 days to die|dead island|dead by daylight|zombie|zombies|undead|survival|survive|sobrevivência|plague|stranded|ferocious|palworld|enshrouded|conan exiles|rust|grounded)\b/i },
    { genre: 'Estratégia', re: /\b(age of empires|age of wonders|age of mythology|civilization|total war|hearts of iron|crusader kings|europa universalis|stellaris|victoria|company of heroes|command & conquer|red alert|starcraft|warcraft|xcom|jagged alliance|phoenix point|cities:\s*skylines|manor lords|anno\s*\d+|tropico|banished|rimworld|dwarf fortress|factorio|satisfactory|dyson sphere|into the breach|slay the spire|darkest dungeon|wildfrost|desperados|shadow tactics|commandos|stronghold|men of war|wargame|warno|syrian warfare|heroes of might|disciples|strategy|tactics|tactical|commander|tycoon|operator|king's bounty|empire|conquest|kingdoms|warfare|battalion|legion|chess|tower defense|deckbuilder|roguelike|cards|dominions|sudden strike|blitzkrieg|homeworld|sins of a solar|endless space|endless legend|panzer|gothic armada|warhammer 40|frostpunk|60 parsecs|60 seconds|63 days)\b/i },
    { genre: 'RPG', re: /\b(elden ring|dark souls|demon's souls|bloodborne|sekiro|lies of p|lords of the fallen|nioh|cyberpunk|witcher|skyrim|oblivion|morrowind|elder scrolls|fallout|starfield|baldur's gate|divinity|pillars of eternity|pathfinder|rogue trader|wasteland|disco elysium|persona|shin megami|metaphor|final fantasy|dragon quest|tales of|ys\s*[ivx\d]|octopath|chrono|xenoblade|yakuza|like a dragon|kingdom come|mount & blade|dragon's dogma|monster hunter|diablo|grim dawn|titan quest|last epoch|path of exile|torchlight|dragon age|mass effect|kotor|neverwinter|gothic|risen|elex|greedfall|vampyr|outer worlds|avowed|undertale|deltarune|sea of stars|chained echoes|rpg|dungeon|dungeons|wizard|mage|sorcerer|paladin|spell|arcane|fantasy|soulslike|souls|jrpg|arpg|alchemy|chronicles|eisenwald|dawnwalker|кольцо)\b/i },
    { genre: 'Simulação', re: /\b(simulator|simulador|simulation|euro truck|american truck|flight simulator|microsoft flight|farming simulator|car mechanic|pc building|house flipper|powerwash|train sim|bus simulator|truck|aviation|farming|construction|police|gas station|supermarket|cooking|hunting|fishing|planet zoo|planet coaster|rollercoaster|jurassic world|kerbal|prison architect|two point|hospital|the sims|sims\s*\d|18 wheels|msfs|x-plane|dcs|il-2|tycoon|management|manager|builder|craft|mechanic|cockpit|airline|airport|port royale|railway|shipyard|foundry)\b/i },
    { genre: 'Aventura', re: /\b(uncharted|tomb raider|last of us|plague tale|hellblade|god of war|horizon|death stranding|heavy rain|detroit|beyond|life is strange|walking dead|wolf among us|tales from|syberia|monkey island|broken sword|grim fandango|myst|deponia|sherlock holmes|agatha christie|hercule poirot|outer wilds|firewatch|kentucky route|pentiment|citizen sleeper|1000xresist|ori and|stray|kena|journey|abzu|gris|neva|spiritfarer|sable|it takes two|a way out|portal|talos|witness|antichamber|blue prince|adventure|quest|odyssey|expedition|mystery|detective|noir|island|chronicle|tale|tales|story|memories|dream|dreams|secret|secrets|lost|forgotten|crimson desert|сибирь)\b/i },
    { genre: 'Indie', re: /\b(hollow knight|hades|celeste|cuphead|dead cells|katana zero|hotline miami|enter the gungeon|binding of isaac|risk of rain|vampire survivors|brotato|balatro|stardew|terraria|core keeper|graveyard keeper|moonlighter|cult of the lamb|tunic|death's door|shovel knight|blasphemous|guacamelee|axiom verge|ender lilies|nine sols|limbo|inside|cocoon|pizza tower|neon white|ultrakill|dusk|amid evil|signalis|crow country|crosscode|dave the diver|dredge|eastward|omori|lisa|inscryption|pony island|stanley parable|superliminal|pixel|retro|roguelite|metroidvania|platformer|indie|cozy|arcade|puzzle|198x|7th sector|8doors|#blud)\b/i },
    { genre: 'Ação', re: /\b(call of duty|modern warfare|battlefield|counter-strike|halo|doom|quake|wolfenstein|half-life|titanfall|crysis|far cry|farcry|grand theft auto|gta|red dead|mafia|max payne|hitman|splinter cell|metal gear|devil may cry|bayonetta|ninja gaiden|spider-man|batman|arkham|middle-earth|shadow of mordor|assassin's creed|watch dogs|saints row|sleeping dogs|just cause|mad max|ghost of tsushima|rise of the ronin|sifu|armored core|ace combat|space marine|helldivers|payday|killing floor|remnant|robocop|terminator|sniper|ghost recon|rainbow six|ready or not|borderlands|bioshock|dishonored|prey|deathloop|control|star wars|jedi|battlefront|007|james bond|mortal kombat|street fighter|tekken|guilty gear|soulcalibur|dragon ball|naruto|one piece|sonic|mega man|castlevania|warriors|musou|samurai|ninja|shooter|combat|strike|assault|force|battle|Arena|Warrior|Blade|Sword|Gun|Bullet|Mech|Robo|Rage|Fury|Kill|Slayer|Shadow|phantom blade|gears of war)\b/i }
  ];

  function normalizeSteamGenre(steamLabel) {
    const s = (steamLabel || '').toLowerCase();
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
    return out.length ? out : [steamLabel];
  }

  function classifyGameGenres(game) {
    const appId = (game.appId || '').trim();
    if (appId && APPID_GENRES[appId]) {
      return APPID_GENRES[appId];
    }

    if (appId && typeof localStorage !== 'undefined') {
      try {
        const cached = localStorage.getItem('steam_app_' + appId);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed && parsed.data && parsed.data.genres && parsed.data.genres.length) {
            const set = new Set();
            parsed.data.genres.forEach(gl => normalizeSteamGenre(gl).forEach(x => set.add(x)));
            if (set.size) return Array.from(set);
          }
        }
      } catch (e) {}
    }

    const name = game.name || '';
    const matched = [];
    for (const rule of RULES) {
      if (rule.re.test(name)) matched.push(rule.genre);
    }
    if (matched.length > 0) return matched;

    if (/\[Setup GOG\]|\bGOG\b/i.test(name)) return ['Aventura'];
    if (/Multiplayer|Co-?op|Online/i.test(name)) return ['Ação'];
    return ['Outros'];
  }

  global.ECO_GENRES = {
    ORDER: GENRE_ORDER,
    classify: classifyGameGenres,
    normalizeSteamGenre: normalizeSteamGenre
  };
})(typeof window !== 'undefined' ? window : globalThis);
