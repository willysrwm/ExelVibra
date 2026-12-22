// Generates the static site from products.json. Run: node build.js
const fs = require("fs");
const path = require("path");
const root = __dirname;
const data = JSON.parse(fs.readFileSync(path.join(root, "products.json"), "utf8"));
const { config, sections, products } = data;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const base = config.siteUrl ? config.siteUrl.replace(/\/$/, "") : "";

const svg = (inner) => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const ICONS = {
  ring: svg('<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="9"/><circle cx="32" cy="14" r="2.5" fill="currentColor"/>'),
  camera: svg('<rect x="8" y="20" width="48" height="30" rx="6"/><circle cx="32" cy="35" r="9"/><path d="M22 20l3-6h14l3 6"/>'),
  keyboard: svg('<rect x="6" y="20" width="52" height="26" rx="5"/><path d="M14 29h4M24 29h4M34 29h4M44 29h6M18 38h28"/>'),
  mask: svg('<path d="M10 26c0-8 10-12 22-12s22 4 22 12v6c0 8-6 14-14 14-4 0-5-4-8-4s-4 4-8 4c-8 0-14-6-14-14z"/><circle cx="23" cy="30" r="4"/><circle cx="41" cy="30" r="4"/>'),
  dryer: svg('<path d="M10 22c0-6 6-10 14-10h14c6 0 10 4 10 10s-4 10-10 10H24c-8 0-14-4-14-10z"/><path d="M30 32l-4 20h10l2-20M52 22h4"/>'),
  fan: svg('<circle cx="32" cy="32" r="4"/><path d="M32 28c-6-10-2-16 4-16 4 0 4 6-4 16zM36 32c10-6 16-2 16 4 0 4-6 4-16-4zM32 36c6 10 2 16-4 16-4 0-4-6 4-16zM28 32c-10 6-16 2-16-4 0-4 6-4 16 4z"/>'),
  mirror: svg('<rect x="14" y="8" width="36" height="48" rx="18"/><path d="M24 22c4-4 10-4 14 0"/>'),
  bottle: svg('<path d="M26 8h12v6l4 6v34a2 2 0 0 1-2 2H24a2 2 0 0 1-2-2V20l4-6z"/><path d="M22 30h20"/>'),
  advent: svg('<rect x="10" y="10" width="44" height="44" rx="5"/><path d="M10 28h44M10 41h44M27 10v44M41 10v44"/>')
};

const BADGE_KEY = { new: "bNew", quality: "bQuality", crowd: "bCrowd", limited: "bLimited", rated: "bRated", trend: "bTrend" };
const BADGE_EN = { new: "New", quality: "Standout quality", crowd: "Crowd favorite", limited: "Limited stock", rated: "Top rated", trend: "Trending" };
const secLabel = (id) => (sections.find((s) => s.id === id) || {}).label || id;
const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));

// photos.txt : une ligne par produit  ->  slug | code SiteStripe "Image" (ou simple adresse https de l'image)
// L'image reste chez Amazon (aucune copie hebergee ici), conformement aux regles du programme.
const photosFile = path.join(root, "photos.txt");
if (fs.existsSync(photosFile)) {
  for (const line of fs.readFileSync(photosFile, "utf8").split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const i = line.indexOf("|");
    if (i < 0) continue;
    const slug = line.slice(0, i).trim();
    const code = line.slice(i + 1).trim();
    if (!bySlug[slug] || !code) continue;
    const imgs = [...code.matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
    // on ignore le pixel de suivi 1x1 (ir-na.amazon-adsystem.com / ir-*.amazon-adsystem.com/e/ir)
    let url = imgs.find((u) => !/amazon-adsystem\.com\/e\/ir/i.test(u)) || (/^(https?:)?\/\//.test(code) ? code : "");
    if (!url) continue;
    url = url.replace(/&amp;/g, "&");
    if (url.startsWith("//")) url = "https:" + url;
    if (!/^https:\/\/[^\s"'<>]+$/.test(url)) continue;
    bySlug[slug].image = url;
    bySlug[slug].remoteImage = true;
    if (!bySlug[slug].imageCredit) bySlug[slug].imageCredit = "Product image: Amazon";
  }
}
// stores.txt : slug | Nom de la boutique | lien https  -> boutons "Also available at" sous le bouton Amazon
const storesFile = path.join(root, "stores.txt");
for (const p of products) p.stores = [];
if (fs.existsSync(storesFile)) {
  for (const line of fs.readFileSync(storesFile, "utf8").split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const parts = line.split("|").map((x) => x.trim());
    if (parts.length < 3) continue;
    const [slug, name, ...rest] = parts;
    const url = rest.join("|").trim();
    if (!bySlug[slug] || !name || !/^https:\/\/[^\s"'<>]+$/.test(url)) continue;
    bySlug[slug].stores.push({ name: name.slice(0, 40), url });
  }
}
const imgSrc = (p, prefix) => (p.remoteImage ? p.image : prefix + p.image);

const FAVICON = '<link rel="icon" type="image/png" href="/assets/favicon.png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">';
const GA = config.gaId && /^G-[A-Z0-9]{6,}$/.test(config.gaId) ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${config.gaId}');</script><script async src="https://www.googletagmanager.com/gtag/js?id=${config.gaId}"></script>` : "";
const OG = base ? `<meta property="og:image" content="${base}/assets/share.png"><meta property="og:site_name" content="ExelVibra"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#1450C8">` : "";
const FONTS = GA + FAVICON + OG + '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:wght@400;500;700&display=swap">';

function langSelect() {
  return `<label class="lang" for="lang"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>
<select id="lang" aria-label="Language"><option value="en">English</option><option value="fr">Français</option><option value="es">Español</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="ar">العربية</option><option value="zh">中文</option><option value="mg">Malagasy</option></select></label>`;
}

function header(prefix) {
  return `<header class="top"><a class="logo" href="${prefix}index.html"><img src="${prefix}assets/logo.png" alt="" width="40" height="40">ExelVibra</a>
<nav class="main" aria-label="Main"><a href="${prefix}index.html#flash" data-i18n="secFlash">Flash &amp; Fresh</a><a href="${prefix}index.html#how" data-i18n="how">How we choose</a><a href="${prefix}guides.html">Guides</a><a href="${prefix}affiliate-disclosure.html" data-i18n="disc">Affiliate disclosure</a></nav>
${langSelect()}</header>`;
}

function footer(prefix = "") {
  const links = [
    ["Home", "index.html"], ["Guides", "guides.html"], ["Editorial policy", "editorial-policy.html"],
    ["Affiliate disclosure", "affiliate-disclosure.html"], ["Privacy policy", "privacy.html"],
    ["Terms", "terms.html"], ["About", "about.html"], ["Contact", "contact.html"]
  ];
  return `<footer><nav class="flinks" aria-label="Footer">${links.map((l) => `<a href="${prefix}${l[1]}">${l[0]}</a>`).join("")}</nav>
<p class="amz">As an Amazon Associate I earn from qualifying purchases.</p>
<p class="indep"><span data-i18n="foot">© 2026 ExelVibra. All rights reserved.</span> Independent publisher, not a store or retailer. Content is for information only. Prices and availability change, so check the store before you buy.</p></footer>`;
}

function card(p, prefix, opts = {}) {
  const note = opts.flash && p.flash ? `<p class="note">${esc(p.flash.note)}</p>` : `<p class="short">${esc(p.short)}</p>`;
  const deal = p.deal ? `<span class="deal">${esc(p.deal)}</span>` : "";
  return `<a class="card" href="${prefix}products/${p.slug}.html">
<div class="thumb">${p.image ? `<img src="${esc(imgSrc(p, prefix))}" alt="${esc(p.imageAlt || p.name)}" loading="lazy" width="640" height="360" referrerpolicy="no-referrer-when-downgrade">` : (ICONS[p.icon] || ICONS.ring)}<span class="badge ${p.badge}" data-i18n="${BADGE_KEY[p.badge]}">${BADGE_EN[p.badge]}</span>${deal}</div>
<div class="cbody"><span class="cat" data-i18n="${(sections.find((s) => s.id === p.cat) || {}).key}">${esc(secLabel(p.cat))}</span><h3>${esc(p.name)}</h3>${note}<span class="more" data-i18n="read">Read the full review</span></div></a>`;
}

const SLIDES = [
  { cat: "tech", head: "Gadgets that earn their place", items: ["oura-ring-5", "canon-g7x-mark-iii", "clicks-power-keyboard"] },
  { cat: "beauty", head: "Self-care you can do at home", items: ["shark-cryoglow", "dreame-pocket-cake"] },
  { cat: "home", head: "Small upgrades for every day", items: ["shark-chillpill", "lifx-mirror"] },
  { cat: "gifts", head: "Easy gifts and stocking fillers", items: ["owala-freesip", "needoh-advent-calendar"] }
];

const orgLd = { "@context": "https://schema.org", "@graph": [ { "@type": "Organization", name: "ExelVibra", url: base + "/", logo: base + "/assets/logo-512.png", email: "genius.biz.company@gmail.com" }, { "@type": "WebSite", name: "ExelVibra", url: base + "/" } ] };
// ---------- Home ----------
function buildHome() {
  const flash = products.filter((p) => p.flash);
  const sectionHtml = sections.map((s) => {
    const items = products.filter((p) => p.cat === s.id && !p.flash);
    if (!items.length) return "";
    return `<section id="${s.id}"><div class="head"><h2 data-i18n="${s.key}">${esc(s.label)}</h2></div><div class="grid">${items.map((p) => card(p, "")).join("")}</div></section>`;
  }).join("\n");
  const chips = sections.map((s) => `<a href="#${s.id}" data-i18n="${s.key}">${esc(s.label)}</a>`).join("");
  const desc = "Trending products for Christmas 2026, explained in plain words with honest pros and cons, specs from makers and links to trusted stores.";
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ExelVibra | Trending products worth buying</title>
<meta name="description" content="${esc(desc)}">
${base ? `<link rel="canonical" href="${base}/">` : ""}
<meta property="og:title" content="ExelVibra | Trending products worth buying"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
${FONTS}
<link rel="stylesheet" href="assets/style.css">
<script type="application/ld+json">${JSON.stringify(orgLd)}</script>
</head><body>
<div class="wrap">
${header("")}
<main>
<section class="carousel" aria-roledescription="carousel" aria-label="Featured picks">
<div class="track" id="track" tabindex="0">
<div class="slide" role="group" aria-roledescription="slide" aria-label="1 of ${SLIDES.length + 1}"><div class="hero"><div>
<span class="eyebrow" data-i18n="eyebrow">Christmas 2026 picks</span>
<h1 data-i18n="h1">Find what everyone is buying next.</h1>
<p class="sub" data-i18n="sub">Trending products explained in plain words, with honest pros and cons and links to the best places to buy.</p>
<div class="actions"><a class="btn primary" href="#flash" data-i18n="cta1">See flash picks</a><a class="btn ghost" href="#how" data-i18n="how">How we choose</a></div>
<span class="xmas" id="xmas" hidden></span>
</div>
<div class="stage">${[["t1","oura-ring-5","ring"],["t2","shark-chillpill","fan"],["t3","canon-g7x-mark-iii","camera"],["t4","owala-freesip","bottle"]].map(([c,slug,ic]) => { const q = bySlug[slug]; return q && q.image ? `<a class="tile ${c} ph" href="products/${slug}.html" aria-label="${esc(q.name)}"><img src="${esc(imgSrc(q, ""))}" alt="${esc(q.name)}" width="300" height="300" referrerpolicy="no-referrer-when-downgrade"></a>` : `<div class="tile ${c}" aria-hidden="true">${ICONS[ic]}</div>`; }).join("")}</div></div></div>
${SLIDES.map((s, i) => { const sec = sections.find((x) => x.id === s.cat); const links = s.items.map((sl) => `<li><a href="products/${sl}.html">${esc(bySlug[sl].name)}</a></li>`).join(""); const ph = s.items.slice(0, 2).map((sl, k) => { const q = bySlug[sl]; return q.image ? `<a class="cph c${k + 1}" href="products/${sl}.html" aria-label="${esc(q.name)}"><img src="${esc(imgSrc(q, ""))}" alt="${esc(q.name)}" loading="lazy" width="320" height="320" referrerpolicy="no-referrer-when-downgrade"></a>` : `<a class="cph c${k + 1}" href="products/${sl}.html" aria-label="${esc(q.name)}">${ICONS[q.icon] || ICONS.ring}</a>`; }).join(""); return `<div class="slide cs cs${i + 1}" role="group" aria-roledescription="slide" aria-label="${i + 2} of ${SLIDES.length + 1}"><div><span class="eyebrow" data-i18n="${sec.key}">${esc(sec.label)}</span><h2>${esc(s.head)}</h2><ul class="slist">${links}</ul><div class="actions"><a class="btn primary" href="#${s.cat}">See all ${esc(sec.label)} picks</a></div></div><div class="cphs">${ph}</div></div>`; }).join("")}
</div>
<div class="ctrl"><button type="button" id="cprev" aria-label="Previous slide">&#8249;</button><span id="ccount" aria-live="off">1 / ${SLIDES.length + 1}</span><button type="button" id="cnext" aria-label="Next slide">&#8250;</button></div>
</section>
<div class="chips">${chips}</div>
<section id="flash"><div class="head"><h2 data-i18n="secFlash">Flash &amp; Fresh</h2><p data-i18n="secFlashSub">New arrivals, standout quality and limited stock. Check the store for today's price.</p></div>
<div class="grid">${flash.map((p) => card(p, "", { flash: true })).join("")}</div></section>
${sectionHtml}
<section id="guides"><div class="head"><h2>Christmas gift guide</h2><p>Not sure what to buy for whom? Our guide groups the picks by the person you are shopping for.</p></div><div class="actions" style="margin-top:0"><a class="btn primary" href="guides.html">Open the gift guide</a></div></section>
<section id="how"><div class="head"><h2 data-i18n="how">How we choose</h2></div>
<div class="criteria"><div><h3 data-i18n="c1t">Real demand</h3><p data-i18n="c1p">We look for products people keep searching for, not one-day spikes.</p></div>
<div><h3 data-i18n="c2t">Useful in daily life</h3><p data-i18n="c2p">A product has to solve a clear problem.</p></div>
<div><h3 data-i18n="c3t">Open about sources</h3><p data-i18n="c3p">We rely on maker specs and published expert reviews, name them, and say clearly when we earn a commission.</p></div></div></section>
<div class="disclosure" id="disclosure"><h2 data-i18n="disc">Affiliate disclosure</h2><p data-i18n="discp">If you buy through our links, we may earn a commission at no extra cost to you. It helps us keep this site free.</p><p>As an Amazon Associate I earn from qualifying purchases.</p></div>
</main>
${footer()}
</div>
<script src="assets/app.js"></script>
</body></html>`;
}

// ---------- Article ----------
function table(headers, rows, cls) {
  const head = headers.some((h) => h) ? `<thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>` : "";
  const body = rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  return `<div class="scroll"><table class="${cls}">${head}<tbody>${body}</tbody></table></div>`;
}

function buildArticle(p) {
  const url = base ? `${base}/products/${p.slug}.html` : "";
  const alsoAt = p.stores && p.stores.length ? `<p class="also"><span>Also available at</span>${p.stores.map((s) => `<a class="btn ghost" href="${esc(s.url)}" data-aff="${p.slug}-${esc(s.name)}" rel="sponsored nofollow noopener" target="_blank">${esc(s.name)}</a>`).join("")}</p>` : "";
  const cta = (extra = "") => `<div class="cta-row"><a class="btn primary" href="${esc(p.affiliate)}" data-aff="${p.slug}" rel="sponsored nofollow noopener" target="_blank"><span data-i18n="price">Check price</span></a><span class="small" data-i18n="discShort">We may earn a commission if you buy through links on this page, at no extra cost to you.</span></div>${alsoAt}${extra}`;
  const related = (p.related || []).map((s) => bySlug[s]).filter(Boolean).map((r) => card(r, "../")).join("");
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } }))
  };
  const articleLd = {
    "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.metaDesc,
    dateModified: config.updated, author: { "@type": "Organization", name: "ExelVibra", url: base + "/" }, publisher: { "@type": "Organization", name: "ExelVibra", logo: { "@type": "ImageObject", url: base + "/assets/logo-512.png" } }
  };
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.metaDesc)}">
${url ? `<link rel="canonical" href="${url}">` : ""}
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.metaDesc)}"><meta property="og:type" content="article">
${FONTS}
<link rel="stylesheet" href="../assets/style.css">
<script type="application/ld+json">${JSON.stringify(articleLd)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</head><body class="article-page">
<div class="wrap">
${header("../")}
<main><article class="article">
<p class="crumbs"><a href="../index.html" data-i18n="back">All picks</a> / <span data-i18n="${(sections.find((s) => s.id === p.cat) || {}).key}">${esc(secLabel(p.cat))}</span></p>
<h1>${esc(p.title)}</h1>
<div class="meta"><span class="badge ${p.badge}" data-i18n="${BADGE_KEY[p.badge]}">${BADGE_EN[p.badge]}</span><span><span data-i18n="updated">Last updated</span> ${esc(config.updatedLabel)}</span></div>
<p class="byline">By the ExelVibra editorial team. <a href="../editorial-policy.html">How we review</a> &middot; <a href="../contact.html">Report a correction</a></p>
<p class="disc-note" data-i18n="discShort">We may earn a commission if you buy through links on this page, at no extra cost to you.</p>
<p class="en-note" hidden data-i18n="enOnly">Article text is in English.</p>
${p.image ? `<figure class="hero-img"><img src="${esc(imgSrc(p, "../"))}" alt="${esc(p.imageAlt || p.name)}" width="1200" height="675">${p.imageCredit ? `<figcaption>${esc(p.imageCredit)}</figcaption>` : ""}</figure>` : ""}

<div class="verdict"><h2 data-i18n="verdict">Quick verdict</h2><p class="text">${esc(p.verdict)}</p>
<div class="fit"><div class="yes"><strong data-i18n="forwho">Best for</strong>${esc(p.bestFor)}</div><div class="no"><strong data-i18n="skip">Skip it if</strong>${esc(p.skipIf)}</div></div>
${cta()}</div>

<h2 class="sec" data-i18n="glance">At a glance</h2>
${table(["", ""], p.specs, "specs").replace(/<thead>.*?<\/thead>/, "")}

<h2 class="sec" data-i18n="review">What stands out</h2>
<div class="prose">${p.review.map((t) => `<p>${esc(t)}</p>`).join("")}</div>

<div class="pc" style="margin-top:20px"><div class="pro"><h3 data-i18n="pros">Pros</h3><ul>${p.pros.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div><div class="con"><h3 data-i18n="cons">Cons</h3><ul>${p.cons.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div></div>
${cta()}

<h2 class="sec" data-i18n="compare">How it compares</h2>
<h3 class="sub">${esc(p.compare.title)}</h3>
${table(p.compare.headers, p.compare.rows, "cmp")}
<p class="takeaway">${esc(p.compare.takeaway)}</p>

<h2 class="sec" data-i18n="howto">Get the most out of it</h2>
<h3 class="sub">${esc(p.howto.title)}</h3>
<ol class="steps">${p.howto.steps.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>

<h2 class="sec" data-i18n="checklist">Test it yourself</h2>
<ul class="check">${p.checklist.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>

<h2 class="sec" data-i18n="faq">Frequently asked questions</h2>
${p.faq.map((f) => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}
${cta()}

<div class="sources" style="margin-top:32px"><strong data-i18n="sources">Sources</strong><ul>${p.sources.map((s) => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join("")}</ul></div>

<h2 class="sec" data-i18n="related">You may also like</h2>
<div class="related">${related}</div>
</article></main>
${footer("../")}
</div>
<div class="sticky"><span class="nm">${esc(p.name)}</span><a class="btn primary" href="${esc(p.affiliate)}" data-aff="${p.slug}" rel="sponsored nofollow noopener" target="_blank" data-i18n="price">Check price</a></div>
<script src="../assets/app.js"></script>
</body></html>`;
}

// ---------- Write ----------
fs.mkdirSync(path.join(root, "products"), { recursive: true });
fs.writeFileSync(path.join(root, "index.html"), buildHome());
products.forEach((p) => fs.writeFileSync(path.join(root, "products", p.slug + ".html"), buildArticle(p)));

// Static pages (guide, legal, 404) are defined in pages.js
const extraPages = require("./pages.js")({ products, bySlug, config, esc });
function shell(pg) {
  const P = pg.file === "404.html" ? "/" : "";
  const url = base && pg.file !== "404.html" ? `<link rel="canonical" href="${base}/${pg.file}">` : "";
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pg.title)}</title>
<meta name="description" content="${esc(pg.desc)}">
${pg.noindex ? '<meta name="robots" content="noindex">' : ""}${url}${pg.ld ? `<script type="application/ld+json">${JSON.stringify(pg.ld)}</script>` : ""}
${pg.og ? FONTS.replace('/assets/share.png', '/assets/' + pg.og) : FONTS}
<link rel="stylesheet" href="${P}assets/style.css">
</head><body>
<div class="wrap">
${header(P)}
<main><article class="article doc">${pg.body}</article></main>
${footer(P)}
</div>
<script src="${P}assets/app.js"></script>
</body></html>`;
}
extraPages.forEach((pg) => fs.writeFileSync(path.join(root, pg.file), shell(pg)));

const urls = ["/"].concat(extraPages.filter((p) => !p.noindex).map((p) => "/" + p.file)).concat(products.map((p) => `/products/${p.slug}.html`));
fs.writeFileSync(path.join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${base}${u}</loc><lastmod>${config.updated}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ""}`);
console.log("Built", products.length, "articles");
