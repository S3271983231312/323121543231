<div align="center">

# Ecológica Verde

**Indexador de Links Públicos · Hub Principal**

[![Website](https://img.shields.io/badge/Site-ecologica2verde.online-18181c?style=for-the-badge&logo=githubpages&logoColor=white)](https://ecologica2verde.online/)
[![i18n](https://img.shields.io/badge/Idiomas-PT%20%7C%20EN%20%7C%20ES%20%7C%20RU-18181c?style=for-the-badge)](#principais-funcionalidades)
[![License](https://img.shields.io/badge/Projeto-Sem%20Fins%20Lucrativos-18181c?style=for-the-badge)](#aviso-legal--dmca)

<br>

<img src="assets/preview.png" alt="Ecológica Verde — Interface Grafite Fosco Editorial" width="100%" />

</div>

---

## Visão Geral

O **Ecológica Verde** é uma aplicação web estática e sem fins lucrativos focada em organizar e facilitar o acesso a links e catálogos públicos externos a partir de uma interface unificada, rápida e responsiva (**Grafite Fosco · Dual-Rail Clássico**).

---

## Principais Funcionalidades

- **Pesquisa Unificada**: Busca rápida entre os catálogos indexados com exibição organizada por origem.
- **Vitrine em Destaque**: Carrossel editorial com informações complementares de lançamentos e navegação por teclado ou controles visuais.
- **Filtros & Organização**: Ordenação dinâmica, filtragem por categoria de conteúdo (`Repacks`, `GOG Games`, `Multiplayer Online`, `Game Folder`), além de seções dedicadas para **Guias**, **Utilitários** e **DMCA**.
- **Internacionalização (`PT`, `EN`, `ES`, `RU`)**: Alternância imediata de idioma na interface com persistência da preferência do usuário.
- **Design Responsivo**: Layout adaptado para desktop e dispositivos móveis com estados de carregamento, estados vazios e animações leves.

---

## Catálogos Indexados

| Catálogo | Tipos de Conteúdo | Perfil |
| :--- | :--- | :--- |
| **ByXATAB** | `Repacks` · `Game Folder` · `GOG Games` | Catálogo amplo com foco em releases sem instalador e repacks leves |
| **DODI Repacks** | `Repacks` | Repacks compactados com foco em instalação estável |
| **Ecológica Verde** | `Game Folder` · `Repacks` | Seleção comunitária curada manualmente |
| **FitGirl Repacks** | `Repacks` | Repacks de alta compressão com verificação de integridade |
| **Free PC GOG Games** | `GOG Games` | Lançamentos DRM-free com conteúdos extras preservados |
| **Igruha Torrents** | `Game Folder` · `Repacks` · `GOG Games` | Grande acervo com atualizações frequentes |
| **InsaneRamZes** | `Game Folder` | Releases diretos sem instalador |
| **OnlineFixMe** | `Multiplayer Online` | Releases voltados para recursos online e cooperativos |

---

## Stack Utilizada

- **Frontend**: HTML5, CSS3 (Grid Layout, Flexbox, Custom Properties), JavaScript ES6+
- **Tipografia**: Google Fonts (`DM Sans` & `Inter`)
- **UI & Experiência**: Skeletons de carregamento, modais acessíveis, suporte a múltiplos idiomas e transições suaves
- **Hospedagem Estática**: GitHub Pages

---

## Estrutura do Projeto

```text
_SITE - PRINCIPAL/
├── assets/          # Recursos visuais, ícones e mídia da interface
├── languages/       # Dicionários de tradução (PT, EN, ES, RU)
├── shared/          # Módulos compartilhados de interface, tema e utilitários
├── vendor/          # Dependências client-side de suporte
├── index.html       # Estrutura principal da aplicação
├── script.js        # Controlador principal da interface
└── README.md        # Documentação do projeto
```

---

## Execução Local

Como a página utiliza módulos e requisições locais de interface, sirva os arquivos via servidor HTTP local:

```bash
# Exemplo com Python
python -m http.server 8080

# Exemplo com Node.js
npx serve .
```

---

## Aviso Legal & DMCA

> **Este projeto atua exclusivamente como indexador de links públicos.** Nenhum arquivo executável, pacote compactado ou conteúdo protegido por direitos autorais é hospedado ou distribuído por nossos servidores. Todo o material referenciado pertence a terceiros totalmente autônomos.

- Encorajamos o apoio aos desenvolvedores através da aquisição oficial dos jogos.
- Solicitações válidas sob o **Digital Millennium Copyright Act (DMCA)** podem ser encaminhadas pelos canais oficiais informados no site.

---

<div align="center">
  <sub>© 2024–2027 Ecológica Verde · Projeto sem fins lucrativos</sub>
</div>
