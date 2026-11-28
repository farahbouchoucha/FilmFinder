/* =========================================================
   1) SETTINGS
   OMDb key (required): https://www.omdbapi.com/apikey.aspx
   TMDB key (optional, free): https://www.themoviedb.org/settings/api
   Without TMDB: no home rows, no embedded trailer, no similar films.
========================================================= */
const OMDB_KEY = "YOUR_OMDB_KEY";
const TMDB_KEY = "YOUR_TMDB_KEY";

const OMDB = "https://www.omdbapi.com/";
const TMDB = "https://api.themoviedb.org/3";
const IMG  = "https://image.tmdb.org/t/p/w342";
const TMDB_LANG = { en: "en-US", fr: "fr-FR", ar: "ar-SA" };
const COUNTRIES = ["TN","DZ","MA","EG","SA","AE","FR","BE","CA","GB","US","DE","ES","IT","TR","KR"];
const regionName = (c) => { try { return new Intl.DisplayNames([lang], { type: "region" }).of(c); } catch { return c; } };
const hasTmdb = () => TMDB_KEY !== "YOUR_TMDB_KEY";

const SURPRISE = ["Inception","The Godfather","Spirited Away","Parasite","Interstellar","The Dark Knight",
  "Pulp Fiction","Forrest Gump","The Matrix","Gladiator","Amelie","Coco","Whiplash","Breaking Bad",
  "The Lion King","Titanic","Casablanca","Life Is Beautiful","Cinema Paradiso","City of God","Joker",
  "Dune","Arrival","WALL-E","The Prestige","Fight Club","Chernobyl","Black Mirror"];

/* =========================================================
   2) TRANSLATIONS (English / Français / العربية)
========================================================= */
const I18N = {
  en: { title:"Find any film or series.", subtitle:"Type a title. Results appear as you type; one click opens the full story.",
    ph:"Try “Interstellar” or “Breaking Bad”", all:"All", movies:"Movies", series:"Series", home:"Home", favs:"Favorites",
    watch:"Watchlist", stats:"Stats", surprise:"Surprise me", popular:"Popular now", topRated:"Top rated",
    startTitle:"Search for a title", startText:"Type a movie or series name above to get started.",
    tmdbHint:"Add a free TMDB key in script.js to see popular films here.", results:"{n} results for “{q}”",
    sortRel:"Relevance", sortYD:"Newest first", sortYA:"Oldest first", sortT:"Title A–Z", anyDec:"All decades",
    share:"Copy link", copied:"Link copied!", noRes:"No results found", noResT:"Nothing matches “{q}”. Check the spelling or try another title.",
    err:"Can’t load results", retry:"Try again", keyTitle:"Add your API key", keyText:"Open script.js and paste your free OMDb key in OMDB_KEY.",
    favEmpty:"No favorites yet", favEmptyT:"Tap the heart on a film to save it here.",
    watchEmpty:"Your watchlist is empty", watchEmptyT:"Open a film and tap “Want to watch”.", seenTab:"Seen", seenEmpty:"No seen films yet", seenEmptyT:"Open a film and tap “Seen” after you watch it.",
    favBtn:"Favorite", want:"Want to watch", seen:"Seen", trailer:"Watch trailer", imdb:"View on IMDb", plot:"Plot",
    cast:"Cast", director:"Director", awards:"Awards", similar:"You may also like", myRating:"My rating",
    notePh:"Write a short note about this film…", watchedN:"You have watched {n} films", byGenre:"By genre",
    byDecade:"By decade", noStats:"No stats yet", noStatsT:"Mark films as “Seen” to build your stats.", films:"films",
    loadErr:"Can’t load details", where:"Where to watch", stream:"Stream", rent:"Rent", buy:"Buy", country:"Country",
    noProv:"No streaming info for this country. Try another country or search below.", searchOn:"Search on",
    provCredit:"Streaming data by JustWatch", needTmdb:"Add a free TMDB key in script.js to see streaming platforms here." },
  fr: { title:"Trouvez n’importe quel film ou série.", subtitle:"Tapez un titre. Les résultats s’affichent en direct ; un clic ouvre toute l’histoire.",
    ph:"Essayez « Interstellar » ou « Breaking Bad »", all:"Tout", movies:"Films", series:"Séries", home:"Accueil", favs:"Favoris",
    watch:"À voir", stats:"Stats", surprise:"Surprends-moi", popular:"Populaires", topRated:"Les mieux notés",
    startTitle:"Cherchez un titre", startText:"Tapez le nom d’un film ou d’une série ci-dessus pour commencer.",
    tmdbHint:"Ajoutez une clé TMDB gratuite dans script.js pour voir les films populaires ici.", results:"{n} résultats pour « {q} »",
    sortRel:"Pertinence", sortYD:"Plus récents", sortYA:"Plus anciens", sortT:"Titre A–Z", anyDec:"Toutes les décennies",
    share:"Copier le lien", copied:"Lien copié !", noRes:"Aucun résultat", noResT:"Rien ne correspond à « {q} ». Vérifiez l’orthographe ou essayez un autre titre.",
    err:"Impossible de charger les résultats", retry:"Réessayer", keyTitle:"Ajoutez votre clé API", keyText:"Ouvrez script.js et collez votre clé OMDb gratuite dans OMDB_KEY.",
    favEmpty:"Aucun favori pour l’instant", favEmptyT:"Touchez le cœur d’un film pour l’enregistrer ici.",
    watchEmpty:"Votre liste est vide", watchEmptyT:"Ouvrez un film et touchez « À voir ».", seenTab:"Vus", seenEmpty:"Aucun film vu pour l’instant", seenEmptyT:"Ouvrez un film et touchez « Vu » après l’avoir regardé.",
    favBtn:"Favori", want:"À voir", seen:"Vu", trailer:"Voir la bande-annonce", imdb:"Voir sur IMDb", plot:"Synopsis",
    cast:"Distribution", director:"Réalisateur", awards:"Récompenses", similar:"Vous aimerez aussi", myRating:"Ma note",
    notePh:"Écrivez une courte note sur ce film…", watchedN:"Vous avez vu {n} films", byGenre:"Par genre",
    byDecade:"Par décennie", noStats:"Pas encore de stats", noStatsT:"Marquez des films comme « Vu » pour créer vos stats.", films:"films",
    loadErr:"Impossible de charger les détails", where:"Où regarder", stream:"Streaming", rent:"Location", buy:"Achat", country:"Pays",
    noProv:"Aucune info de streaming pour ce pays. Essayez un autre pays ou cherchez ci-dessous.", searchOn:"Chercher sur",
    provCredit:"Données de streaming : JustWatch", needTmdb:"Ajoutez une clé TMDB gratuite dans script.js pour voir les plateformes ici." },
  ar: { title:"ابحث عن أي فيلم أو مسلسل.", subtitle:"اكتب العنوان وستظهر النتائج أثناء الكتابة، وبنقرة واحدة تفتح القصة كاملة.",
    ph:"جرّب «Interstellar» أو «Breaking Bad»", all:"الكل", movies:"أفلام", series:"مسلسلات", home:"الرئيسية", favs:"المفضلة",
    watch:"قائمة المشاهدة", stats:"إحصائيات", surprise:"فاجئني", popular:"الأكثر رواجاً", topRated:"الأعلى تقييماً",
    startTitle:"ابحث عن عنوان", startText:"اكتب اسم فيلم أو مسلسل في الأعلى للبدء.",
    tmdbHint:"أضف مفتاح TMDB المجاني في script.js لعرض الأفلام الرائجة هنا.", results:"{n} نتيجة عن «{q}»",
    sortRel:"الأكثر صلة", sortYD:"الأحدث أولاً", sortYA:"الأقدم أولاً", sortT:"العنوان أ–ي", anyDec:"كل العقود",
    share:"نسخ الرابط", copied:"تم نسخ الرابط!", noRes:"لا توجد نتائج", noResT:"لا شيء يطابق «{q}». تحقق من الإملاء أو جرّب عنواناً آخر.",
    err:"تعذّر تحميل النتائج", retry:"أعد المحاولة", keyTitle:"أضف مفتاح API", keyText:"افتح script.js والصق مفتاح OMDb المجاني في OMDB_KEY.",
    favEmpty:"لا توجد مفضلات بعد", favEmptyT:"اضغط على القلب في أي فيلم ليظهر هنا.",
    watchEmpty:"قائمة المشاهدة فارغة", watchEmptyT:"افتح فيلماً واضغط «أريد مشاهدته».", seenTab:"شاهدتها", seenEmpty:"لا توجد أفلام شاهدتها بعد", seenEmptyT:"افتح فيلماً واضغط «شاهدته» بعد مشاهدته.",
    favBtn:"المفضلة", want:"أريد مشاهدته", seen:"شاهدته", trailer:"شاهد التريلر", imdb:"عرض على IMDb", plot:"القصة",
    cast:"الممثلون", director:"المخرج", awards:"الجوائز", similar:"قد يعجبك أيضاً", myRating:"تقييمي",
    notePh:"اكتب ملاحظة قصيرة عن هذا الفيلم…", watchedN:"لقد شاهدت {n} فيلماً", byGenre:"حسب النوع",
    byDecade:"حسب العقد", noStats:"لا توجد إحصائيات بعد", noStatsT:"علّم أفلاماً بـ«شاهدته» لتظهر إحصائياتك.", films:"أفلام",
    loadErr:"تعذّر تحميل التفاصيل", where:"أين تشاهده", stream:"بث", rent:"إيجار", buy:"شراء", country:"البلد",
    noProv:"لا توجد معلومات بث لهذا البلد. جرّب بلداً آخر أو ابحث بالأسفل.", searchOn:"ابحث في",
    provCredit:"بيانات البث من JustWatch", needTmdb:"أضف مفتاح TMDB المجاني في script.js لعرض منصات المشاهدة هنا." }
};

/* =========================================================
   3) HELPERS + STATE
========================================================= */
const $  = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const esc = (s = "") => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const debounce = (fn, ms) => { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); }; };

let lang  = store.get("reel_lang", "en");
const t = (k, v = {}) => {
  let s = (I18N[lang] || I18N.en)[k] ?? I18N.en[k] ?? k;
  for (const x in v) s = s.replace(`{${x}}`, v[x]);
  return s;
};

const input = $("#searchInput"), clearBtn = $("#clearBtn"), grid = $("#grid"), stateBox = $("#state"),
      info = $("#resultInfo"), typeFilter = $("#typeFilter"), modalBody = $("#modalBody"),
      homeView = $("#homeView"), statsView = $("#statsView"), toolbar = $("#toolbar"),
      sortSel = $("#sortSel"), decSel = $("#decSel"), shareBtn = $("#shareBtn"),
      histBox = $("#history"), sentinel = $("#sentinel");
const modal = new bootstrap.Modal("#movieModal");

let lib  = store.get("reel_lib", {});     // favorites, watchlist, stars, notes
let hist = store.get("reel_hist", []);    // last 5 searches
let view = "home", query = "", type = "", page = 1, total = 0, items = [];
let sort = "", decade = "", loading = false, failed = false, controller = null, cur = null;
let charts = [];
let country = store.get("reel_country", "TN");
const homeCache = {}, tmdbIds = {};

/* ---------- library (favorites / watchlist / notes) ---------- */
function patch(m, changes) {
  const id = m.imdbID;
  const e = lib[id] || (lib[id] = { imdbID: id, Title: m.Title, Year: m.Year, Poster: m.Poster, Type: m.Type });
  if (m.Genre) e.Genre = m.Genre;
  Object.assign(e, changes);
  if (!e.fav && !e.status && !e.stars && !e.note) delete lib[id];
  store.set("reel_lib", lib);
  updateCounts();
}
function updateCounts() {
  const v = Object.values(lib);
  $("#cFav").textContent   = v.filter(e => e.fav).length;
  $("#cWatch").textContent = v.filter(e => e.status === "want").length;
  $("#cSeen").textContent  = v.filter(e => e.status === "seen").length;
}

/* ---------- API calls ---------- */
async function omdb(params, signal) {
  const res = await fetch(`${OMDB}?apikey=${OMDB_KEY}&${new URLSearchParams(params)}`, { signal });
  let d; try { d = await res.json(); } catch { throw new Error("Unreadable answer from server."); }
  if (!res.ok && d.Error) throw new Error(d.Error);
  if (!res.ok) throw new Error(`Server error (${res.status})`);
  return d;
}
async function tmdb(path, params = {}) {
  const u = new URL(TMDB + path);
  u.searchParams.set("api_key", TMDB_KEY);
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await fetch(u);
  if (!r.ok) throw new Error("TMDB " + r.status);
  return r.json();
}
async function tmdbId(imdbID) {
  if (imdbID in tmdbIds) return tmdbIds[imdbID];
  const f = await tmdb(`/find/${imdbID}`, { external_source: "imdb_id" });
  const mv = f.movie_results?.[0], tv = f.tv_results?.[0];
  return (tmdbIds[imdbID] = mv ? { kind: "movie", id: mv.id } : tv ? { kind: "tv", id: tv.id } : null);
}
const tmItem = (x, kind) => ({
  Title: x.title || x.name, Year: (x.release_date || x.first_air_date || "").slice(0, 4),
  Poster: x.poster_path ? IMG + x.poster_path : "N/A", Type: kind === "tv" ? "series" : "movie", tm: `${kind}:${x.id}`
});

/* =========================================================
   4) RENDERING
========================================================= */
const hasPoster = (p) => p && p !== "N/A";
const posterHTML = (p, title) => hasPoster(p)
  ? `<img src="${esc(p)}" alt="${esc(title)}" loading="lazy">`
  : `<div class="no-poster"><i class="bi bi-image fs-1"></i></div>`;

function cardHTML(m, rail) {
  const id = m.imdbID, e = lib[id] || {};
  const st = e.status === "seen" ? "check-circle-fill" : e.status === "want" ? "bookmark-fill" : "";
  const attrs = id ? `data-id="${esc(id)}"` : `data-tm="${esc(m.tm || "")}" data-t="${esc(m.Title)}"`;
  return `<div class="${rail ? "rail-item" : "col"}"><div class="mc">
    <button class="movie-card" ${attrs} aria-label="${esc(m.Title)}">
      <div class="poster">${posterHTML(m.Poster, m.Title)}<span class="type-tag">${esc(m.Type)}</span>
        ${st ? `<span class="st"><i class="bi bi-${st}"></i></span>` : ""}</div>
      <h3>${esc(m.Title)}</h3><small>${esc(m.Year)}</small>
    </button>
    ${id ? `<button class="heart ${e.fav ? "on" : ""}" data-fav="${esc(id)}" aria-label="${esc(t("favBtn"))}">
      <i class="bi bi-heart${e.fav ? "-fill" : ""}"></i></button>` : ""}
  </div></div>`;
}

const stateHTML = (icon, title, text, extra = "") =>
  `<div class="state"><i class="bi ${icon}"></i><h2>${title}</h2><p>${text}</p>${extra}</div>`;
const setState = (...a) => { stateBox.innerHTML = stateHTML(...a); };

function showSkeletons(n = 10) {
  grid.insertAdjacentHTML("beforeend", Array.from({ length: n }, () =>
    `<div class="col sk"><div class="poster skeleton"></div><div class="skeleton mt-3 rounded" style="height:14px;width:80%"></div></div>`).join(""));
}
const clearSkeletons = () => $$(".sk").forEach(e => e.remove());

/* Grid with sort + decade filter (used by search, favorites, watchlist) */
function renderGrid(list) {
  let l = [...list];
  const yr = (m) => parseInt(m.Year) || 0;
  if (decade) l = l.filter(m => Math.floor(yr(m) / 10) * 10 === +decade);
  if (sort === "yd") l.sort((a, b) => yr(b) - yr(a));
  if (sort === "ya") l.sort((a, b) => yr(a) - yr(b));
  if (sort === "t")  l.sort((a, b) => a.Title.localeCompare(b.Title));
  grid.innerHTML = l.map(m => cardHTML(m)).join("");
  info.textContent = view === "search" && query.trim()
    ? t("results", { n: total.toLocaleString(), q: query.trim() })
    : (l.length ? `${l.length} ${t("films")}` : "");
}

function renderLib(kind) {   // kind: "fav" | "want" | "seen"  (each one has its own page)
  const list = Object.values(lib).filter(e => kind === "fav" ? e.fav : e.status === kind);
  stateBox.innerHTML = "";
  if (!list.length) {
    grid.innerHTML = ""; info.textContent = "";
    const m = { fav:  ["bi-heart", "favEmpty", "favEmptyT"],
                want: ["bi-bookmark", "watchEmpty", "watchEmptyT"],
                seen: ["bi-check-circle", "seenEmpty", "seenEmptyT"] }[kind];
    setState(m[0], t(m[1]), t(m[2]));
    return;
  }
  renderGrid(list);
}

const renderView = () => {
  if (view === "favs") renderLib("fav");
  else if (view === "watch") renderLib("want");
  else if (view === "seen") renderLib("seen");
  else if (view === "search") renderGrid(items);
  else if (view === "stats") renderStats();
};

function show(v) {
  view = v;
  const isList = ["search", "favs", "watch", "seen"].includes(v);
  homeView.hidden = v !== "home"; statsView.hidden = v !== "stats";
  grid.hidden = !isList; toolbar.hidden = !isList; shareBtn.hidden = v !== "search";
  stateBox.innerHTML = "";
  $$("#nav [data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === (v === "search" ? "home" : v)));
  v === "home" ? renderHome() : renderView();
}

/* ---------- Home (TMDB popular + top rated) ---------- */
const rail = (title, list) => `<h2 class="rail-title">${title}</h2><div class="rail">${
  list.filter(r => r.poster_path).map(r => cardHTML(tmItem(r, "movie"), true)).join("")}</div>`;

async function renderHome() {
  if (!hasTmdb()) {
    homeView.innerHTML = stateHTML("bi-camera-reel", t("startTitle"), `${t("startText")}<br>${t("tmdbHint")}`);
    return;
  }
  if (homeCache[lang]) { homeView.innerHTML = homeCache[lang]; return; }
  try {
    const l = { language: TMDB_LANG[lang] };
    const [p, tr] = await Promise.all([tmdb("/movie/popular", l), tmdb("/movie/top_rated", l)]);
    homeCache[lang] = rail(t("popular"), p.results) + rail(t("topRated"), tr.results);
    if (view === "home") homeView.innerHTML = homeCache[lang];
  } catch (e) {
    homeView.innerHTML = stateHTML("bi-wifi-off", t("err"), esc(e.message));
  }
}

/* ---------- Stats (Chart.js) ---------- */
function renderStats() {
  charts.forEach(c => c.destroy()); charts = [];
  const seen = Object.values(lib).filter(e => e.status === "seen");
  if (!seen.length) { statsView.innerHTML = stateHTML("bi-bar-chart", t("noStats"), t("noStatsT")); return; }

  statsView.innerHTML = `<h2 class="h3 mb-4"><i class="bi bi-trophy"></i> ${t("watchedN", { n: seen.length })}</h2>
    <div class="row g-4">
      <div class="col-lg-6"><div class="panel"><h3 class="h5">${t("byGenre")}</h3><canvas id="cGenre"></canvas></div></div>
      <div class="col-lg-6"><div class="panel"><h3 class="h5">${t("byDecade")}</h3><canvas id="cDecade"></canvas></div></div>
    </div>`;

  const g = {}, d = {};
  seen.forEach(e => {
    (e.Genre || "").split(", ").filter(Boolean).forEach(x => g[x] = (g[x] || 0) + 1);
    const y = Math.floor((parseInt(e.Year) || 0) / 10) * 10;
    if (y) d[y + "s"] = (d[y + "s"] || 0) + 1;
  });
  const top = Object.entries(g).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const css = getComputedStyle(document.documentElement);
  const muted = css.getPropertyValue("--muted").trim(), accent = css.getPropertyValue("--accent").trim();
  const palette = ["#f5b544", "#9b8cff", "#ff6b81", "#4fd1c5", "#63b3ed", "#f6ad55", "#b794f4", "#68d391"];

  charts.push(new Chart($("#cGenre"), { type: "doughnut",
    data: { labels: top.map(x => x[0]), datasets: [{ data: top.map(x => x[1]), backgroundColor: palette, borderWidth: 0 }] },
    options: { plugins: { legend: { labels: { color: muted } } } } }));
  charts.push(new Chart($("#cDecade"), { type: "bar",
    data: { labels: Object.keys(d).sort(), datasets: [{ data: Object.keys(d).sort().map(k => d[k]), backgroundColor: accent, borderRadius: 6 }] },
    options: { plugins: { legend: { display: false } },
      scales: { x: { ticks: { color: muted } }, y: { beginAtZero: true, ticks: { color: muted, precision: 0 } } } } }));
}

/* =========================================================
   5) SEARCH (debounce + infinite scroll + shareable URL)
========================================================= */
function updateURL() {
  try {
    const u = new URL(location.href); u.search = "";
    if (query.trim()) { u.searchParams.set("q", query.trim()); if (type) u.searchParams.set("type", type); }
    history.replaceState(null, "", u);
  } catch {}
}

async function doSearch(reset = true) {
  if (reset) { page = 1; items = []; total = 0; failed = false; }
  updateURL();
  if (!query.trim()) { show("home"); return; }
  if (view !== "search") show("search");
  if (reset) { grid.innerHTML = ""; info.textContent = ""; }
  stateBox.innerHTML = "";

  if (OMDB_KEY === "YOUR_OMDB_KEY") { setState("bi-key", t("keyTitle"), t("keyText")); return; }

  controller?.abort();
  const ctl = controller = new AbortController();
  loading = true; showSkeletons();

  try {
    const p = { s: query.trim(), page }; if (type) p.type = type;
    const d = await omdb(p, ctl.signal);
    clearSkeletons();
    if (d.Response === "False") {
      total = items.length;
      if (page === 1) {
        const nf = d.Error === "Movie not found!";
        nf ? setState("bi-emoji-frown", t("noRes"), t("noResT", { q: esc(query) })) : setState("bi-exclamation-triangle", t("err"), esc(d.Error));
      }
      return;
    }
    total = +d.totalResults;
    items = items.concat(d.Search);
    renderGrid(items);
    if (page === 1) addHistory(query.trim());
    io.unobserve(sentinel); io.observe(sentinel);   // re-check if more should load
  } catch (e) {
    if (e.name === "AbortError") return;
    clearSkeletons(); failed = true;
    setState("bi-wifi-off", t("err"), esc(e.message), `<button class="btn-accent mt-2" onclick="doSearch(true)">${t("retry")}</button>`);
  } finally {
    if (ctl === controller) loading = false;
  }
}

// Infinite scroll
const io = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && view === "search" && !loading && !failed && query.trim() && items.length < total) {
    page++; doSearch(false);
  }
}, { rootMargin: "400px" });
io.observe(sentinel);

/* ---------- Search history (last 5) ---------- */
function addHistory(q) {
  hist = [q, ...hist.filter(h => h.toLowerCase() !== q.toLowerCase())].slice(0, 5);
  store.set("reel_hist", hist); renderHistory();
}
const renderHistory = () => {
  histBox.innerHTML = hist.map(h => `<button class="chip-btn" data-q="${esc(h)}"><i class="bi bi-clock-history"></i> ${esc(h)}</button>`).join("");
};

/* =========================================================
   6) DETAILS MODAL (ratings, favorites, watchlist, stars, notes, trailer, similar)
========================================================= */
async function openCard(d) {
  if (d.id) return openDetails({ i: d.id });
  if (d.tm && hasTmdb()) {
    try {
      const [k, id] = d.tm.split(":");
      const x = await tmdb(`/${k}/${id}/external_ids`);
      if (x.imdb_id) return openDetails({ i: x.imdb_id });
    } catch {}
  }
  openDetails({ t: d.t });
}

async function openDetails(p) {
  modalBody.scrollTop = 0;
  modalBody.innerHTML = `<div class="d-flex justify-content-center p-5"><div class="spinner-border text-warning" role="status"></div></div>`;
  modal.show();
  try {
    const m = await omdb({ ...p, plot: "full" });
    if (m.Response === "False") throw new Error(m.Error);
    cur = m; drawModal(m);
  } catch (e) {
    modalBody.innerHTML = stateHTML("bi-exclamation-triangle", t("loadErr"), esc(e.message));
  }
}

function drawModal(m) {
  const e = lib[m.imdbID] || {};
  const names = { "Internet Movie Database": "IMDb", "Rotten Tomatoes": "Rotten Tomatoes", "Metacritic": "Metacritic" };
  const badges = (m.Ratings || []).map(r =>
    `<span class="badge-r">${r.Source === "Internet Movie Database" ? '<i class="bi bi-star-fill"></i>' : ""}${esc(names[r.Source] || r.Source)} ${esc(r.Value)}</span>`).join("");
  const chips = (m.Genre || "").split(", ").filter(Boolean).map(g => `<span class="chip">${esc(g)}</span>`).join("");
  const row = (label, v) => v && v !== "N/A" ? `<div class="mb-3"><div class="detail-label">${label}</div><div>${esc(v)}</div></div>` : "";

  modalBody.innerHTML = `
    <div class="row g-0">
      <div class="col-md-5">${hasPoster(m.Poster)
        ? `<img class="modal-poster" src="${esc(m.Poster)}" alt="${esc(m.Title)}">`
        : `<div class="modal-poster no-poster"><i class="bi bi-image fs-1"></i></div>`}</div>
      <div class="col-md-7 p-4 p-lg-5">
        <h2 id="modalTitle" class="h1 fw-bold pe-4">${esc(m.Title)}</h2>
        <p class="text-secondary">${esc(m.Year)} · ${esc(m.Runtime)} · ${esc(m.Rated)}</p>
        <div class="d-flex flex-wrap gap-2 mb-3">${badges}</div>
        <div class="d-flex flex-wrap gap-2 mb-4">${chips}</div>
        ${row(t("plot"), m.Plot)}${row(t("cast"), m.Actors)}${row(t("director"), m.Director)}${row(t("awards"), m.Awards)}
        <div class="d-flex flex-wrap gap-2 mb-4">
          <button id="mFav" class="pill"><i></i> ${t("favBtn")}</button>
          <button id="mWant" class="pill"><i></i> ${t("want")}</button>
          <button id="mSeen" class="pill"><i></i> ${t("seen")}</button>
        </div>
        <div class="detail-label">${t("myRating")}</div>
        <div id="mStars" class="stars mb-2">${[1, 2, 3, 4, 5].map(s => `<button data-s="${s}" aria-label="${s}"><i class="bi bi-star"></i></button>`).join("")}</div>
        <textarea id="mNote" class="note" rows="3" placeholder="${esc(t("notePh"))}">${esc(e.note || "")}</textarea>
        <div class="d-flex flex-wrap gap-2 mt-3">
          <button id="mTrailer" class="btn-accent"><i class="bi bi-play-fill"></i> ${t("trailer")}</button>
          <a class="btn-accent text-decoration-none" href="https://www.imdb.com/title/${esc(m.imdbID)}/" target="_blank" rel="noopener">
            <i class="bi bi-box-arrow-up-right"></i> ${t("imdb")}</a>
        </div>
      </div>
    </div>
    <div id="whereBox" class="px-4 px-lg-5 pb-3"></div>
    <div id="trailerBox" class="px-4 px-lg-5 pb-3"></div>
    <div id="similarBox" class="px-4 px-lg-5 pb-4"></div>`;

  $("#mFav").onclick  = () => { patch(m, { fav: !lib[m.imdbID]?.fav }); refreshModal(); };
  $("#mWant").onclick = () => { patch(m, { status: lib[m.imdbID]?.status === "want" ? null : "want" }); refreshModal(); };
  $("#mSeen").onclick = () => { patch(m, { status: lib[m.imdbID]?.status === "seen" ? null : "seen" }); refreshModal(); };
  $("#mStars").onclick = (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    const s = +b.dataset.s; patch(m, { stars: lib[m.imdbID]?.stars === s ? 0 : s }); refreshModal();
  };
  $("#mNote").oninput = (ev) => patch(m, { note: ev.target.value });
  $("#mTrailer").onclick = (ev) => loadTrailer(m, ev.currentTarget);
  refreshModal();
  loadWhere(m);
  loadSimilar(m);
}

function refreshModal() {
  const e = lib[cur.imdbID] || {};
  const set = (id, on, base) => { $(id).classList.toggle("on", on); $(id + " i").className = `bi bi-${base}${on ? "-fill" : ""}`; };
  set("#mFav", !!e.fav, "heart");
  set("#mWant", e.status === "want", "bookmark");
  set("#mSeen", e.status === "seen", "check-circle");
  $$("#mStars i").forEach((i, n) => i.className = `bi bi-star${n < (e.stars || 0) ? "-fill" : ""}`);
}

async function loadTrailer(m, btn) {
  const old = btn.innerHTML; btn.disabled = true; btn.textContent = "…";
  try {
    if (!hasTmdb()) throw 0;
    const r = await tmdbId(m.imdbID); if (!r) throw 0;
    const v = await tmdb(`/${r.kind}/${r.id}/videos`);
    const l = (v.results || []).filter(x => x.site === "YouTube");
    const k = (l.find(x => x.type === "Trailer" && x.official) || l.find(x => x.type === "Trailer") || l[0])?.key;
    if (!k) throw 0;
    $("#trailerBox").innerHTML = `<div class="ratio ratio-16x9"><iframe src="https://www.youtube.com/embed/${k}?autoplay=1"
      title="Trailer" allow="autoplay; encrypted-media; fullscreen" allowfullscreen style="border:0;border-radius:12px"></iframe></div>`;
    btn.remove();
  } catch {
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(`${m.Title} ${m.Year} trailer`)}`, "_blank", "noopener");
    btn.disabled = false; btn.innerHTML = old;
  }
}

/* Where to watch: providers from TMDB (data by JustWatch) + quick search links */
async function loadWhere(m) {
  const box = $("#whereBox"); if (!box) return;
  const q = encodeURIComponent(m.Title);
  const links = [
    ["Netflix", `https://www.netflix.com/search?q=${q}`],
    ["Viki", `https://www.viki.com/search?q=${q}`],
    ["Prime Video", `https://www.primevideo.com/search/?phrase=${q}`],
    ["JustWatch", `https://www.justwatch.com/${country.toLowerCase()}/search?q=${q}`]
  ];
  box.innerHTML = `
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
      <h3 class="h5 m-0"><i class="bi bi-tv"></i> ${t("where")}</h3>
      <select id="countrySel" class="tool" aria-label="${esc(t("country"))}">
        ${COUNTRIES.map(c => `<option value="${c}" ${c === country ? "selected" : ""}>${esc(regionName(c))}</option>`).join("")}
      </select>
    </div>
    <div id="provList"><span class="text-secondary">…</span></div>
    <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
      <span class="detail-label m-0">${t("searchOn")}</span>
      ${links.map(([n, u]) => `<a class="chip-btn text-decoration-none" href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}
    </div>`;
  $("#countrySel").onchange = (e) => { country = e.target.value; store.set("reel_country", country); loadWhere(m); };

  const list = $("#provList");
  if (!hasTmdb()) { list.innerHTML = `<p class="text-secondary m-0">${t("needTmdb")}</p>`; return; }
  try {
    const r = await tmdbId(m.imdbID); if (!r) throw 0;
    const d = await tmdb(`/${r.kind}/${r.id}/watch/providers`);
    if (cur !== m) return;
    const c = d.results?.[country];
    const groups = [["flatrate", "stream"], ["rent", "rent"], ["buy", "buy"]].filter(([k]) => c?.[k]?.length);
    list.innerHTML = groups.length
      ? groups.map(([k, label]) => `<div class="mb-2"><div class="detail-label">${t(label)}</div>
          <div class="d-flex flex-wrap gap-2">${c[k].map(p => `
            <a class="prov" href="${esc(c.link)}" target="_blank" rel="noopener" title="${esc(p.provider_name)}">
              <img src="https://image.tmdb.org/t/p/w92${p.logo_path}" alt=""><span>${esc(p.provider_name)}</span></a>`).join("")}
          </div></div>`).join("") + `<small class="text-secondary">${t("provCredit")}</small>`
      : `<p class="text-secondary m-0">${t("noProv")}</p>`;
  } catch {
    list.innerHTML = `<p class="text-secondary m-0">${t("noProv")}</p>`;
  }
}

async function loadSimilar(m) {
  if (!hasTmdb()) return;
  try {
    const r = await tmdbId(m.imdbID); if (!r) return;
    const d = await tmdb(`/${r.kind}/${r.id}/recommendations`, { language: TMDB_LANG[lang] });
    const list = (d.results || []).filter(x => x.poster_path).slice(0, 10);
    if (!list.length || cur !== m) return;
    $("#similarBox").innerHTML = `<h3 class="h5 mb-3">${t("similar")}</h3><div class="rail">${list.map(x => cardHTML(tmItem(x, r.kind), true)).join("")}</div>`;
  } catch {}
}

/* =========================================================
   7) EVENTS
========================================================= */
const debouncedSearch = debounce(() => doSearch(true), 400);

input.addEventListener("input", () => {
  query = input.value; clearBtn.classList.toggle("d-none", !query); debouncedSearch();
});
clearBtn.onclick = () => { input.value = ""; query = ""; clearBtn.classList.add("d-none"); doSearch(true); input.focus(); };

typeFilter.onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#typeFilter button").forEach(x => x.classList.remove("active")); b.classList.add("active");
  type = b.dataset.type; if (query.trim()) doSearch(true);
};

histBox.onclick = (e) => {
  const b = e.target.closest("[data-q]"); if (!b) return;
  input.value = query = b.dataset.q; clearBtn.classList.remove("d-none"); doSearch(true);
};

$("#nav").onclick = (e) => {
  const b = e.target.closest("[data-view]"); if (!b) return;
  if (b.dataset.view === "home") { input.value = query = ""; clearBtn.classList.add("d-none"); updateURL(); }
  show(b.dataset.view);
};
$("#surpriseBtn").onclick = () => openDetails({ t: SURPRISE[Math.floor(Math.random() * SURPRISE.length)] });

sortSel.onchange = () => { sort = sortSel.value; renderView(); };
decSel.onchange  = () => { decade = decSel.value; renderView(); };
shareBtn.onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); } catch {}
  $("#shareLbl").textContent = t("copied"); setTimeout(() => $("#shareLbl").textContent = t("share"), 1500);
};

// Cards: heart (favorite) or open details. Works on the page and in the modal (similar films)
function onCardClick(e) {
  const h = e.target.closest(".heart");
  if (h) {
    const id = h.dataset.fav, item = items.find(x => x.imdbID === id) || lib[id];
    if (item) patch(item, { fav: !lib[id]?.fav });
    $$(`.heart[data-fav="${id}"]`).forEach(x => { const on = !!lib[id]?.fav; x.classList.toggle("on", on); x.firstElementChild.className = `bi bi-heart${on ? "-fill" : ""}`; });
    if (view === "favs") renderView();
    return;
  }
  const c = e.target.closest(".movie-card"); if (c) openCard(c.dataset);
}
$("main").addEventListener("click", onCardClick);
modalBody.addEventListener("click", onCardClick);
$("#movieModal").addEventListener("hidden.bs.modal", () => { modalBody.innerHTML = ""; renderView(); });

/* ---------- Theme + language ---------- */
function setTheme(th) {
  document.documentElement.dataset.theme = th; store.set("reel_theme", th);
  $("#themeBtn i").className = th === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  if (view === "stats") renderStats();
}
$("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

function applyLang(render = true) {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  sortSel.innerHTML = [["", "sortRel"], ["yd", "sortYD"], ["ya", "sortYA"], ["t", "sortT"]].map(([v, k]) => `<option value="${v}">${t(k)}</option>`).join("");
  sortSel.value = sort;
  decSel.innerHTML = `<option value="">${t("anyDec")}</option>` + [2020, 2010, 2000, 1990, 1980, 1970, 1960].map(d => `<option value="${d}">${d}s</option>`).join("");
  decSel.value = decade;
  if (render) view === "home" ? renderHome() : renderView();
}
$("#langSel").onchange = (e) => { lang = e.target.value; store.set("reel_lang", lang); applyLang(); };

/* =========================================================
   8) START
========================================================= */
setTheme(store.get("reel_theme", "dark"));
$("#langSel").value = lang;
applyLang(false);
renderHistory();
updateCounts();

const qs = new URLSearchParams(location.search);
if (qs.get("type")) {
  type = qs.get("type");
  $$("#typeFilter button").forEach(b => b.classList.toggle("active", b.dataset.type === type));
}
if (qs.get("q")) {
  input.value = query = qs.get("q"); clearBtn.classList.remove("d-none"); doSearch(true);
} else {
  show("home");
}
