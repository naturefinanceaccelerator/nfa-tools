/* NFA toolbox – the list behind the page.
   To add an entry: copy one block, change the values, save. The page builds itself from this list.

   type:    "Map" | "Tool" | "Display" | "Register" | "Project record"
   status:  "Live" | "Draft" | "Example data" | "Under development"
   access:  "Open" | "Not public"   (a "Not public" entry is named on the page, without any link)
   thumb:   picture in assets/thumbs/, 1200 x 750 px (jpg). Leave "" for an entry without a picture.
   url, repo: shown for "Open" entries only. Keep them for your own reference, or leave "".
*/
window.NFA_TOOLS = [
  {
    title: "Swiss OECM Map",
    type: "Map",
    status: "Draft",
    access: "Open",
    text: "Every area in Switzerland that counts, or could count, towards 30x30: protected areas, OECM (other effective area-based conservation measures), candidates. Click any point for its status plus nature state.",
    scope: "Switzerland",
    updated: "2026-11-17",
    thumb: "assets/thumbs/oecm-map.jpg",
    url: "https://naturefinanceaccelerator.github.io/nfa-oecm-map/",
    repo: "https://github.com/naturefinanceaccelerator/nfa-oecm-map"
  },
  {
    title: "Swiss Biodiversity Score Tool",
    type: "Tool",
    status: "Draft",
    access: "Open",
    text: "Upload parcels as KML, get the biodiversity footprint per polygon as mean species abundance (MSA.ha), GLOBIO4 land-use module. Not the official Global Biodiversity Score of CDC Biodiversité. Files stay in the browser.",
    scope: "Switzerland",
    updated: "2026-11-29",
    thumb: "assets/thumbs/biodiversity-score-tool.jpg",
    url: "https://naturefinanceaccelerator.github.io/nfa-gbs-ch/",
    repo: "https://github.com/naturefinanceaccelerator/nfa-gbs-ch"
  },
  {
    title: "Evidence tree",
    type: "Display",
    status: "Example data",
    access: "Open",
    text: "Species evidence from airborne eDNA plus bioacoustics as a tree of life: project area against reference area, baseline against 2028. Layout test, every value invented.",
    scope: "Mellingen",
    updated: "2026-11-25",
    thumb: "assets/thumbs/evidence-tree.jpg",
    url: "https://naturefinanceaccelerator.github.io/nfa-evidence-tree/",
    repo: "https://github.com/naturefinanceaccelerator/nfa-evidence-tree"
  },
  {
    title: "NFA Project Register",
    type: "Register",
    status: "Under development",
    access: "Not public",
    text: "One record per NFA project: who is behind it, what is measured, where the data are held, how the basket of core metrics changes over time. First entry: Mellingen (NFA-001).",
    scope: "All NFA projects",
    updated: "2026-11-17",
    thumb: "assets/thumbs/project-register.jpg",
    url: "https://naturefinanceaccelerator.github.io/nfa-register/",
    repo: "https://github.com/naturefinanceaccelerator/nfa-register"
  },
  {
    title: "Mellingen – Biodiversity corridor (NFA-001)",
    type: "Project record",
    status: "Under development",
    access: "Not public",
    text: "Project record of the first NFA pilot: a corridor in the Reuss valley with two sites. Project file, boundaries, photos, sounds; the register builds its Mellingen page from it.",
    scope: "Mellingen",
    updated: "2026-11-17",
    thumb: "assets/thumbs/mellingen.jpg",
    url: "https://naturefinanceaccelerator.github.io/nfa-register/project.html?id=mellingen",
    repo: "https://github.com/naturefinanceaccelerator/nfa-001-mellingen"
  },
  {
    title: "NFA Data Explorer",
    type: "Map",
    status: "Under development",
    access: "Not public",
    text: "Screening map for candidate sites: Swiss nature data layers on one map as a first look before a project starts.",
    scope: "Switzerland",
    updated: "",
    thumb: "assets/thumbs/data-explorer.jpg",
    url: "https://demo.datascientist.ch/map/",
    repo: ""
  },
  {
    title: "NFA Unit Area Tool",
    type: "Tool",
    status: "Under development",
    access: "Not public",
    text: "Upload a project polygon as KML, get its natural area in hectares: the polygon area without roads, railway tracks, buildings, other built surfaces. Area only, no statement on ecological quality.",
    scope: "Switzerland",
    updated: "",
    thumb: "assets/thumbs/unit-area-tool.jpg",
    url: "",
    repo: ""
  },
  {
    title: "Swiss Golf Courses",
    type: "Map",
    status: "Under development",
    access: "Not public",
    text: "Every golf course in Switzerland as a polygon over aerial imagery, with course features, holes, altitude. Outlines from OpenStreetMap plus swisstopo.",
    scope: "Switzerland",
    updated: "",
    thumb: "assets/thumbs/golf-switzerland.jpg",
    url: "",
    repo: ""
  },
  {
    title: "Graubünden Golf Courses",
    type: "Map",
    status: "Under development",
    access: "Not public",
    text: "The golf courses of the canton of Graubünden as polygons over aerial imagery, with course features, holes, altitude.",
    scope: "Graubünden",
    updated: "",
    thumb: "assets/thumbs/golf-graubuenden.jpg",
    url: "",
    repo: ""
  }
];
