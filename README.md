<div align="center">

# Ecológica Verde

**Indexador de Links Públicos · Hub Principal & Ecossistema de Catálogos**

[![Domain](https://img.shields.io/badge/Live-ecologica2verde.online-18181c?style=for-the-badge&logo=githubpages&logoColor=white)](https://ecologica2verde.online/)
[![Edge APIs](https://img.shields.io/badge/Cloudflare%20Pages-Edge%20Functions-18181c?style=for-the-badge&logo=cloudflare&logoColor=f38020)](https://ecologica2verde.pages.dev/)
[![i18n](https://img.shields.io/badge/Idiomas-PT%20%7C%20EN%20%7C%20ES%20%7C%20RU-18181c?style=for-the-badge)](#principais-funcionalidades)
[![License](https://img.shields.io/badge/Projeto-Sem%20Fins%20Lucrativos-18181c?style=for-the-badge)](#aviso-legal--dmca)

<br>

<img src="assets/preview.png" alt="Ecológica Verde — Interface Grafite Fosco Editorial" width="100%" />

</div>

---

## Visão Geral

O **Ecológica Verde** é uma plataforma web estática desacoplada, sem fins lucrativos, projetada para indexar, organizar e pesquisar catálogos públicos externos a partir de uma única interface de baixa latência (**Grafite Fosco · Dual-Rail Clássico**).

A arquitetura separa o **Hub Principal** (hospedado no **GitHub Pages** em [`ecologica2verde.online`](https://ecologica2verde.online/)) de **8 Catálogos Satélites independentes** executados no **Cloudflare Pages**, que também expõem **Pages Functions** com cache na Edge para metadados da Steam, preços em BRL da Instant-Gaming e trailers oficiais.

---

## Principais Funcionalidades

- **Busca Global em Tempo Real (`Ctrl`/`/`)**: Consulta e descompressão simultânea dos 8 arquivos `.csv.gz` direto no navegador via Web Streams (`DecompressionStream`) com fallback em `pako.min.js`, agrupando resultados recolhíveis por catálogo e exibindo preços ao vivo em BRL.
- **Banner Hero Editorial (5 Destaques Fixos)**: Vitrine com controles por teclado/setas/indicadores em ponto, consumo dinâmico de sinopse, gênero e estúdio via Steam Store API e botão Instant-Gaming com preço atualizado em reais.
- **Filtros & Ledger Placa Técnica**: Ordenação por recomendação, quantidade de jogos e ordem alfabética; filtros por tipo de release (`Repacks`, `GOG Games`, `Multiplayer Online`, `Game Folder`); e cards padronizados com prós, contras, status, acervo e índice.
- **Internacionalização Completa (`PT`, `EN`, `ES`, `RU`)**: Alternância instantânea sem recarregamento em todo o DOM (hero, filtros, cards, Guias, Utilitários, DMCA e Busca Global) com persistência em `localStorage`.
- **Contagem Automatizada via CI**: GitHub Actions atualiza `games-count.json` periodicamente a partir dos `.csv.gz` ativos nos catálogos Cloudflare Pages.

---

## Catálogos Indexados

Cada catálogo possui pipeline próprio de ingestão CSV, proteção **Cloudflare Turnstile**, rate limiting progressivo apoiado em **Workers KV** e endpoints serverless em `/api/*`:

| Catálogo | Tipos de Conteúdo | Schema & Datas CSV | Recursos Principais |
| :--- | :--- | :--- | :--- |
| **ByXATAB** | `Repacks` · `Game Folder` · `GOG Games` | 8 colunas · `MM-DD-YYYY` | Versão, Build, Tamanho, Data, AppID e Capa |
| **DODI Repacks** | `Repacks` | 6 colunas · `MM-DD-YYYY` | Releases compactos, Tamanho, AppID e Capa |
| **Ecológica Verde** | `Game Folder` · `Repacks` | 7 colunas · `DD de MMMM de YYYY` | Curadoria manual comunitária sem scraping |
| **FitGirl Repacks** | `Repacks` | 7 colunas · `YYYY-MM-DD` | Alta compressão, Versão, Tamanho e AppID |
| **Free PC GOG Games** | `GOG Games` | 7 colunas · `MM-DD-YYYY` | Builds DRM-free com extras preservados |
| **Igruha Torrents** | `Game Folder` · `Repacks` · `GOG Games` | 8 colunas · `DD-MM-YYYY` | Maior acervo indexado com atualizações frequentes |
| **InsaneRamZes** | `Game Folder` | 8 colunas · `YYYY-MM-DD` | Releases diretos sem instalador (`RuTracker`/`CS.RIN`) |
| **OnlineFixMe** | `Multiplayer Online` | 10 colunas · `MM-DD-YYYY` | Filtro lateral por **Servidores Oficiais** (`Sim`/`Não`) + Senha |

> Os endereços de deploy dinâmico (`.pages.dev`) ficam centralizados em `CONFIG.sourceUrls` no arquivo [`script.js`](script.js), permitindo atualização automatizada sem quebra de layout.

---

## Tech Stack & Arquitetura

```text
GitHub Pages (ecologica2verde.online)
  ├── UI / Motor Client-Side .... HTML5, CSS3 Grid/Custom Properties, Vanilla ES6+
  ├── Descompressão CSV ......... DecompressionStream API (gzip) + vendor/pako.min.js
  ├── Classificação de Gêneros .. shared/genre-map.js (Steam genres + heurística AppID)
  └── Automação CI .............. GitHub Actions (.github/workflows/update-games.yml) + Node.js

Cloudflare Pages Edge (ecologica2verde.pages.dev & satélites)
  ├── Segurança & Anti-Abuso .... Cloudflare Turnstile + _middleware.js + Workers KV (RATE_LIMIT_KV)
  ├── /api/steam-details ........ Metadados, sinopse, avaliações e screenshots Steam (cache Edge 6h)
  ├── /api/ig & /api/ig-batch ... Consulta unitária e em lote (até 12 jogos) de preços BRL Instant-Gaming
  ├── /api/yt ................... Busca ranqueada e validação oEmbed de trailers oficiais no YouTube
  └── /api/catalog-version ...... Validação de SHA via GitHub API para cache-busting do .csv.gz
```

### Stack Utilizada

- **Frontend**: HTML5, CSS3 (Grid Layout, CSS Custom Properties, animações GPU, scrollbars customizados), Vanilla JavaScript ES6+
- **Tipografia**: `DM Sans` & `Inter` (Google Fonts)
- **Processamento de Dados**: `DecompressionStream`, `pako.min.js`, parser CSV híbrido (detecção por cabeçalho + fallback por posição de coluna)
- **Edge Computing**: Cloudflare Pages Functions (ES Modules), Cache API (`caches.default`), Cloudflare Turnstile, Workers KV
- **Automação**: GitHub Actions, Node.js (`update-games-count.js`), scripts Python para deploy CSV e sincronização de subdomínios `.pages.dev`

---

## Estrutura do Repositório

```text
_SITE - PRINCIPAL/
├── .github/
│   └── workflows/
│       └── update-games.yml     # Cron (2h) para recalcular contagem dos catálogos
├── assets/
│   ├── banner/                  # Banners principais em WebP / JPG / AVIF
│   ├── logos/                   # Logotipos sem borda do projeto
│   ├── capa_padrao.jpg          # Fallback local de capa
│   ├── favicon.png
│   └── preview.png              # Preview do Hub Principal usado neste README
├── languages/
│   ├── pt.js                    # Português (PT-BR)
│   ├── en.js                    # Inglês
│   ├── es.js                    # Espanhol
│   └── ru.js                    # Russo
├── shared/
│   ├── genre-map.js             # Taxonomia e normalização de gêneros Steam
│   ├── core.js                  # Motor de fetch, parser CSV, API hub e estado global
│   ├── app-ui.js                # Modais acessíveis (Busca Global, Detalhes, Toasts)
│   ├── v2-kit.css / v2-kit.js   # Skeletons, estados vazios, favoritos e transições
│   ├── v3-motion.css / v3-kit.js# Primitivas de busca e controles interativos
│   └── v4-motion.css / v4-kit.js# Hero Bento Editorial, cards e hidratação de preços
├── vendor/
│   └── pako.min.js              # Descompressão gzip client-side em fallback
├── index.html                   # Shell Dual-Rail Clássico
├── script.js                    # CONFIG.sourceUrls, apiHubUrl e controlador principal
├── sources.json                 # Metadados estáticos de referência
├── games-count.json             # Snapshot atualizado de jogos indexados por catálogo
├── update-games-count.js        # Coletor Node.js para o GitHub Actions
├── CNAME                        # Domínio personalizado (ecologica2verde.online)
├── LICENSE.txt
└── README.md
```

---

## Execução Local

Por utilizar `fetch()` para carregar `games-count.json` e módulos estáticos, sirva a pasta por HTTP local em vez de abrir via `file://`:

```bash
# Opção 1: Python
python -m http.server 8080

# Opção 2: Node.js
npx serve .
```

Para testar o script de atualização de contagem localmente (requer Node.js e pacote `pako`):

```bash
npm install pako
node update-games-count.js
```

---

## Aviso Legal & DMCA

> **Este projeto atua exclusivamente como indexador de links públicos.** Nenhum arquivo executável, pacote compactado ou conteúdo protegido por direitos autorais é hospedado ou distribuído por nossos servidores. Todo material referenciado reside em serviços e repositórios de terceiros totalmente autônomos.

- Encorajamos fortemente o apoio aos desenvolvedores através da aquisição oficial dos jogos.
- Solicitações válidas de remoção de links sob o **Digital Millennium Copyright Act (DMCA)** podem ser enviadas pelos canais oficiais listados na barra lateral do site.

---

<div align="center">
  <sub>© 2024–2027 Ecológica Verde · Projeto sem fins lucrativos</sub>
</div>
