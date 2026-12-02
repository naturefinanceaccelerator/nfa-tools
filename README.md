<p align="center">
  <img src="assets/img/logo-nfa-ink.png" alt="Nature Finance Accelerator" width="220">
</p>

<h1 align="center">NFA toolbox</h1>

<p align="center">
  <b>Maps and tools for nature projects – what NFA has built so far for measuring nature in Switzerland.</b>
</p>

<p align="center">
  <a href="https://naturefinanceaccelerator.github.io/nfa-tools/"><b>Open the toolbox&nbsp;→</b></a>
</p>

[![NFA toolbox](docs/toolbox.jpg)](https://naturefinanceaccelerator.github.io/nfa-tools/)

## What you see

One page, one card per map or tool. Each card states the type, how far the work is, plus whether it is open.
Filter by type or by access. Entries marked "not public" are under development: they are named, without a link.

## Entries (2 December 2026)

| | Entry | Type | Status |
|---|---|---|---|
| <img src="assets/thumbs/oecm-map.jpg" width="170" alt=""> | **[Swiss OECM Map](https://naturefinanceaccelerator.github.io/nfa-oecm-map/)**<br>Every area in Switzerland that counts, or could count, towards 30x30. | Map | Draft · open |
| <img src="assets/thumbs/biodiversity-score-tool.jpg" width="170" alt=""> | **[Swiss Biodiversity Score Tool](https://naturefinanceaccelerator.github.io/nfa-gbs-ch/)**<br>KML in, biodiversity footprint per polygon out (MSA.ha). | Tool | Draft · open |
| <img src="assets/thumbs/evidence-tree.jpg" width="170" alt=""> | **[Evidence tree](https://naturefinanceaccelerator.github.io/nfa-evidence-tree/)**<br>Species evidence from airborne eDNA plus bioacoustics as a tree of life. | Display | Example data · open |
| <img src="assets/thumbs/project-register.jpg" width="170" alt=""> | **NFA Project Register**<br>One record per NFA project: who, what is measured, where the data are held. | Register | Under development · not public |
| <img src="assets/thumbs/mellingen.jpg" width="170" alt=""> | **Mellingen – Biodiversity corridor (NFA-001)**<br>Project record of the first NFA pilot in the Reuss valley. | Project record | Under development · not public |
| <img src="assets/thumbs/data-explorer.jpg" width="170" alt=""> | **NFA Data Explorer**<br>Screening map for candidate sites. | Map | Under development · not public |
| <img src="assets/thumbs/unit-area-tool.jpg" width="170" alt=""> | **NFA Unit Area Tool**<br>KML in, natural area of the polygon in hectares out. | Tool | Under development · not public |
| <img src="assets/thumbs/golf-switzerland.jpg" width="170" alt=""> | **Swiss Golf Courses**<br>Every golf course in Switzerland as a polygon, with course features. | Map | Under development · not public |
| <img src="assets/thumbs/golf-graubuenden.jpg" width="170" alt=""> | **Graubünden Golf Courses**<br>The golf courses of the canton of Graubünden as polygons. | Map | Under development · not public |

## How to update

Everything on the page comes from one file: `tools.js`.

| Task | How |
|---|---|
| Add an entry | Copy one block in `tools.js`, change the values, save. Counts plus filters update themselves. |
| Add a picture | Screenshot of the tool, 1200 x 750 px, jpg, into `assets/thumbs/`. Put the path in `thumb`. |
| Entry under development | Set `access: "Not public"`. The card shows the name, without any link. |
| Change the order | Move the block in `tools.js`. Entry numbers follow the order. |
| Take an entry off | Delete its block. |
| Preview on your PC | Double-click `index.html`. No install, no server. |
| Send to GitHub | Double-click `sync-github.bat`. It saves your changes, fetches changes made on GitHub, uploads. The page updates in about two minutes. |

## What is in here

| Path | Content |
|---|---|
| `index.html` | The page. |
| `tools.js` | The list of entries. The only file to edit for everyday changes. |
| `assets/thumbs/` | One picture per entry. |
| `assets/css/toolbox.css` | Styles. Colours in `:root` at the top, same tokens as the NFA Project Register. |
| `assets/fonts/`, `assets/img/` | Geist font, NFA logo, favicon. |
| `docs/` | Pictures for this README. |
| `sync-github.bat` | Two-way sync with GitHub, by double-click. |

## Publishing

GitHub Pages serves the `main` branch, folder `/ (root)`: every push republishes the page.
`robots.txt` plus the `noindex` line in `index.html` keep search engines out. Remove both once the page may be found.

This repository is public. Put nothing into `tools.js` or `assets/thumbs/` that is not meant for everyone.

## Contact

NFA Foundation (Nature Finance Accelerator) · matthias.haeni@nfa.ch

## Licences

- Code (HTML, CSS, JavaScript): Apache License 2.0, see `LICENSE`. It grants no rights to the NFA name or logo.
- Geist font: SIL Open Font License, see `assets/fonts`.
