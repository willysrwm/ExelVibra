// Static pages for ExelVibra: gift guide, policies, about and 404.
// Edit the text here, then run: node build.js
module.exports = function ({ products, bySlug, config, esc }) {
  const date = config.updatedLabel;
  const asOf = `<p class="meta">Last updated ${esc(date)}</p>`;

  // ---------- Gift guide ----------
  const groups = [
    ["For the tech lover", "Wearables and gadgets for people who like to try new things.", ["oura-ring-5", "canon-g7x-mark-iii", "clicks-power-keyboard"]],
    ["For self-care and beauty", "Gifts for someone who enjoys a routine of their own.", ["shark-cryoglow", "dreame-pocket-cake"]],
    ["For the home", "Useful things for a bathroom, a desk or a hot day.", ["shark-chillpill", "lifx-mirror"]],
    ["Stocking fillers and everyday gifts", "Easy to wrap and easy to give.", ["owala-freesip", "needoh-advent-calendar"]]
  ];
  const item = (p) => `<li class="gitem"><div><h3><a href="products/${p.slug}.html">${esc(p.name)}</a></h3><p>${esc(p.short)}</p></div>
<div class="gact"><a class="btn ghost" href="products/${p.slug}.html">Read the review</a><a class="btn primary" href="${esc(p.affiliate)}" data-aff="${p.slug}" rel="sponsored nofollow noopener" target="_blank">Check price</a></div></li>`;
  const guideBody = `<h1>Christmas 2026 gift guide: trending picks by person</h1>
${asOf}
<p class="disc-note">We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">Read our affiliate disclosure</a>.</p>
<div class="prose"><p>Every pick below has its own review with specs, pros and cons, and the sources we used. We do not show prices because they change often. Open the store page to see today's price and delivery date.</p></div>
${groups.map((g) => `<h2 class="sec">${esc(g[0])}</h2><p class="muted">${esc(g[1])}</p><ul class="glist">${g[2].map((s) => bySlug[s]).filter(Boolean).map(item).join("")}</ul>`).join("")}
<h2 class="sec">More guides</h2>
<ul><li><a href="best-tech-gifts-2026.html">Best tech gifts for Christmas 2026</a></li><li><a href="oura-ring-5-vs-oura-ring-4.html">Oura Ring 5 vs Oura Ring 4: what changed</a></li></ul>
<h2 class="sec">Before you order</h2>
<ul class="check">
<li>Check the delivery date against Christmas. Some items, such as the NeeDoh advent calendar, were reported hard to find.</li>
<li>Check compatibility. The Clicks Power Keyboard needs a phone or case with MagSafe or Qi2 magnets.</li>
<li>Check the return policy, and keep the receipt and packaging until the gift is opened.</li>
<li>Check whether a product needs a paid subscription. Oura says full features need a membership.</li>
</ul>`;

  // ---------- Editorial policy ----------
  const editorial = `<h1>Editorial policy</h1>${asOf}
<div class="prose">
<p>ExelVibra helps readers choose trending products. This page explains how we pick products, where our information comes from, and what we do and do not claim.</p>
<h2 class="sec">How we choose products</h2>
<p>We look for products that people keep searching for, not one-day spikes. We use published gift lists, retailer listings and search interest as signals of demand. A product must also solve a clear problem in daily life. Being popular is not enough on its own.</p>
<h2 class="sec">Where our information comes from</h2>
<p>Our articles are based on the maker's own specifications and on published reviews by named experts and publications. We list our sources at the bottom of every article so you can check them. When a maker states a claim, such as a battery range, we say that it is the maker's claim.</p>
<h2 class="sec">What we do not claim</h2>
<p>Unless an article says otherwise, we have not tested the product ourselves. We do not publish our own star ratings, and we do not write customer reviews. When we quote a rating, we say who gave it. If a review covers a related model, we say so.</p>
<h2 class="sec">Prices and availability</h2>
<p>We do not publish prices because they change often and differ by country. Check the store for today's price, delivery date and return policy.</p>
<h2 class="sec">Money and independence</h2>
<p>We earn a commission when you buy through some of our links. The commission does not change the price you pay, and it does not decide which products we feature or what we say about them. Every article lists the product's drawbacks next to its strengths. See the <a href="affiliate-disclosure.html">affiliate disclosure</a>.</p>
<h2 class="sec">Updates and corrections</h2>
<p>We update an article when specifications, availability or sources change, and we show the date of the last update. We correct mistakes as soon as we find them.</p>
</div>`;

  // ---------- Affiliate disclosure ----------
  const affiliate = `<h1>Affiliate disclosure</h1>${asOf}
<div class="prose">
<p>ExelVibra is a participant in affiliate programs. This means we may earn a commission when you click a link on this site and buy a product from a partner store.</p>
<p><strong>As an Amazon Associate I earn from qualifying purchases.</strong></p>
<h2 class="sec">What this means for you</h2>
<p>Buying through our links costs you nothing extra. The price is the same as if you went to the store directly. The commission helps us keep the site free to read.</p>
<h2 class="sec">How it affects our content</h2>
<p>Commissions are not a reason to recommend a product. We choose products first, using the method described in our <a href="editorial-policy.html">editorial policy</a>, and we list drawbacks for every product. Some links on this site, such as "Check price" buttons, are affiliate links. They are marked with the sponsored attribute in the page code.</p>
<h2 class="sec">Prices and stock</h2>
<p>Prices and availability are set by the stores and can change at any time. Always check the details on the store's page before you buy.</p>
</div>`;

  // ---------- Privacy ----------
  const privacy = `<h1>Privacy policy</h1>${asOf}
<div class="prose">
<p>This page explains what happens to your information when you use exelvibra.vercel.app. We keep it simple because we collect very little.</p>
<h2 class="sec">What we collect</h2>
<p>ExelVibra has no accounts, no comment forms and no sign-up forms. We do not ask you for your name, email address or any other personal details.</p>
<h2 class="sec">Your language setting</h2>
<p>When you choose a language from the menu, your browser stores that choice on your device so the site can show the same language next time. This information stays in your browser and is not sent to us. You can remove it by clearing the site data in your browser.</p>
<h2 class="sec">Hosting and fonts</h2>
<p>The site is hosted by Vercel. Like most hosting providers, Vercel may record technical data such as your IP address, browser type and the pages requested, for security and to run the service. The site also loads fonts from Google Fonts, so Google receives your IP address when the fonts load.</p>
<h2 class="sec">Links to other sites</h2>
<p>Many pages link to stores such as Amazon. When you click one of these links, you leave ExelVibra. The store and its partners may use cookies and similar tools under their own privacy policies. We may be told that a purchase was made through our link, but we do not receive your name or contact details.</p>
<h2 class="sec">Analytics and newsletters</h2>
${config.gaId ? `<p>We use Google Analytics to count visits and see which pages are read. It uses cookies and collects data such as pages viewed, approximate location and device type. We do not use it to identify you. For visitors in the European Economic Area, the United Kingdom and Switzerland, analytics cookies are not set. You can block them in your browser or with Google\u2019s opt-out add-on. We do not currently send newsletters.</p>` : `<p>We do not currently use analytics tools or send newsletters. If we add them, we will update this page before we start collecting any information.</p>`}
<h2 class="sec">Changes</h2>
<p>We may update this policy. The date at the top shows when it was last changed.</p>
</div>`;

  // ---------- Terms ----------
  const terms = `<h1>Terms of use</h1>${asOf}
<div class="prose">
<p>By using ExelVibra you agree to these terms. If you do not agree, please do not use the site.</p>
<h2 class="sec">Information only</h2>
<p>Our content is for general information. It is not professional advice. Product details, prices and availability change, and we cannot promise that everything on the site is complete or current. Check the store and the maker's own page before you buy.</p>
<h2 class="sec">We are not the seller</h2>
<p>ExelVibra does not sell, ship or support products. When you buy from a store you reach through our links, your purchase is with that store, and its terms, delivery and return rules apply.</p>
<h2 class="sec">Links to other sites</h2>
<p>We are not responsible for the content or practices of other sites that we link to. See the <a href="affiliate-disclosure.html">affiliate disclosure</a> for how we earn money from some links.</p>
<h2 class="sec">Our content</h2>
<p>The text and design of this site belong to ExelVibra. Product names, logos and trademarks belong to their owners and appear only to identify the products we write about. You may quote short parts of our articles if you credit us and link back to the page.</p>
<h2 class="sec">No warranty and limits</h2>
<p>The site is provided as it is. To the extent the law allows, we are not liable for losses that result from using the site or from relying on its content.</p>
<h2 class="sec">Changes</h2>
<p>We may change these terms. The date at the top shows when they were last updated.</p>
</div>`;

  // ---------- About ----------
  const about = `<h1>About ExelVibra</h1>${asOf}
<div class="prose">
<p>ExelVibra is an independent publisher that explains trending products in plain words. For each product we share the specifications, the strengths and weaknesses, and who it suits, then point you to the store where you can buy it.</p>
<h2 class="sec">What you will find here</h2>
<p>Short reviews and comparisons, step-by-step setup tips, checklists to use before you buy, and gift guides for the busy seasons. Each article names its sources.</p>
<h2 class="sec">How we work</h2>
<p>Read our <a href="editorial-policy.html">editorial policy</a> to see how we choose products and what we do not claim. Read our <a href="affiliate-disclosure.html">affiliate disclosure</a> to see how the site earns money.</p>
<h2 class="sec">Who is behind it</h2>
<p>ExelVibra is written by an independent editorial team. We do not sell products ourselves. To correct a mistake or suggest a product, write to <a href="contact.html">our contact page</a>.</p>
<h2 class="sec">Languages</h2>
<p>The menu at the top of every page changes the language of the site's navigation and labels. Article text is written in English.</p>
</div>`;

  // ---------- Contact ----------
  const contact = `<h1>Contact ExelVibra</h1>${asOf}
<div class="prose">
<p>Write to us at <a href="mailto:genius.biz.company@gmail.com">genius.biz.company@gmail.com</a>.</p>
<h2 class="sec">What to write to us about</h2>
<ul><li>A correction: a fact, a specification or a link that looks wrong.</li><li>A product you would like us to cover.</li><li>A question about how the site works or how we earn money.</li><li>A partnership or media request.</li></ul>
<h2 class="sec">Good to know</h2>
<p>We are an independent publisher, not a store. We cannot answer questions about an order, a delivery or a refund: please contact the store where you bought. We read every message, but we cannot promise a reply time.</p>
<p>See also our <a href="editorial-policy.html">editorial policy</a> and our <a href="affiliate-disclosure.html">affiliate disclosure</a>.</p>
</div>`;

  // ---------- Guides: Oura Ring 5 vs Ring 4, best tech gifts ----------
  const tbl = (head, rows, cls) => `<div class="scroll"><table class="${cls}"><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const srcList = (s) => `<div class="sources" style="margin-top:32px"><strong>Sources</strong><ul>${s.map((x) => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a></li>`).join("")}</ul></div>`;
  const faqBlock = (f) => `<h2 class="sec">Frequently asked questions</h2>${f.map((q) => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}`;
  const faqLd = (f) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: f.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) });
  const buy = (slug, label) => `<a class="btn primary" href="${esc(bySlug[slug].affiliate)}" data-aff="${slug}" rel="sponsored nofollow noopener" target="_blank">${label}</a>`;


  const gimg = (slug, cls) => { const q = bySlug[slug]; return q && q.image ? `<a class="gimg ${cls || ""}" href="products/${slug}.html"><img src="${esc(q.image)}" alt="${esc(q.name)}" loading="lazy" width="300" height="300" referrerpolicy="no-referrer-when-downgrade"><span>Product image: Amazon</span></a>` : ""; };
  const heroFig = (file, alt) => `<figure class="gfig"><img src="assets/${file}" alt="${esc(alt)}" width="1200" height="630"></figure>`;
  const bar = (y, label, v4, v5, max, unit, note) => { const w = 520; const a = (v4 / max) * w, c = (v5 / max) * w; return `<text x="0" y="${y}" class="ct">${label}</text><rect x="0" y="${y + 10}" width="${a}" height="22" rx="6" class="b4"/><text x="${a + 10}" y="${y + 27}" class="ct2">Ring 4: ${note[0]} ${unit}</text><rect x="0" y="${y + 40}" width="${c}" height="22" rx="6" class="b5"/><text x="${c + 10}" y="${y + 57}" class="ct2">Ring 5: ${note[1]} ${unit}</text>`; };
  const chart = `<figure class="gchart"><svg viewBox="0 0 760 330" role="img" aria-labelledby="ct-title ct-desc"><title id="ct-title">Oura Ring 4 and Ring 5 compared to scale</title><desc id="ct-desc">Bars show the Ring 5 is narrower, thinner and lighter than the Ring 4. Width 7.90 mm against 6.09 mm. Thickness 2.88 mm against 2.28 mm. Heaviest size 5.2 g against 2.69 g.</desc>${bar(24, "Width", 7.9, 6.09, 7.9, "mm", ["7.90", "6.09"])}${bar(124, "Thickness", 2.88, 2.28, 2.88, "mm", ["2.88", "2.28"])}${bar(224, "Weight, heaviest size", 5.2, 2.69, 5.2, "g", ["5.2", "2.69"])}</svg><figcaption>Each row is drawn to its own scale, with the Ring 4 as the full bar. Sources: The5KRunner and Tom's Guide.</figcaption></figure>`;

  const ouraFaq = [
    ["Is the Oura Ring 5 worth upgrading to from the Ring 4?", "Usually not. The Ring 5 is smaller, lighter and has a slightly longer battery rating, but most of the 2026 software features reach the Ring 4 as well. Upgrade if size and comfort matter to you."],
    ["Do both rings need a membership?", "Yes. Both need a paid Oura membership to unlock all features. Tom's Guide lists it at $5.99 a month, and Engadget reports about $6 a month. Check Oura's site for current terms."],
    ["Will my Ring 4 charger work with the Ring 5?", "No. The5KRunner reports that Ring 4 chargers and cases do not fit the Ring 5, which has its own size-specific USB-C charger. A charging case with wireless charging is sold separately."],
    ["Which Ring 5 sizes are available?", "Tom's Guide lists sizes 6 to 13 for the Ring 5 and 4 to 15 for the Ring 4. If you are outside the Ring 5 range, check the Ring 4. Oura recommends a sizing kit."]
  ];
  const ouraBody = `<h1>Oura Ring 5 vs Oura Ring 4: what changed and who should upgrade</h1>${asOf}
<p class="disc-note">We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">Read our affiliate disclosure</a>.</p>
${heroFig("guide-oura.png", "Oura Ring 5 vs Oura Ring 4 comparison")}
<div class="prose">
<div class="verdict"><h2>Quick answer</h2><p class="text">The Oura Ring 5 is the smaller ring: about 40% smaller than the Ring 4 by Oura's own measure. The sensors are the same type, the membership is the same, and most 2026 software features also reach the Ring 4. Buy the Ring 5 if size and comfort matter. Keep your Ring 4 if you are happy with it.</p></div>
<h2 class="sec">Ring 5 vs Ring 4 at a glance</h2>
${tbl(["", "Oura Ring 4", "Oura Ring 5"], [
  ["Width", "7.90 mm", "6.09 mm"],
  ["Thickness", "2.88 mm", "2.28 mm"],
  ["Weight", "3.3 to 5.2 g", "2 to 2.69 g"],
  ["Ring sizes", "4 to 15", "6 to 13"],
  ["Battery (Oura rating)", "Up to 8 days", "Up to 9 days"],
  ["Light paths per reading", "Up to 18", "12 stronger paths"],
  ["Sensor set", "Heart rate and SpO2, skin temperature, accelerometer", "The same set"],
  ["Water resistance", "100 m (The5KRunner)", "IP68, waterproof to 100 m"],
  ["Body", "Titanium", "Titanium with a tougher scratch-resistant coating"],
  ["Finishes", "Six", "Six"],
  ["Charging", "Ring 4 charger and case", "Own size-specific USB-C charger; optional wireless charging case, sold separately"],
  ["Membership", "Required for all features", "Required for all features"]], "cmp")}
<p class="muted">Sources: Tom's Guide, The5KRunner, Oura. Battery numbers are Oura's ratings. Tom's Guide found 5 to 6 days on its Ring 4 in use, and Engadget's reviewer saw a low-battery warning after about nine days on the Ring 5. Accuracy claims are Oura's own until independent tests confirm them.</p>
<h2 class="sec">The size difference, to scale</h2>
${chart}
<h2 class="sec">What is actually new</h2>
<ul>
<li><strong>Size and weight.</strong> This is the main change. The ring is narrower, thinner and lighter.</li>
<li><strong>Battery.</strong> A slightly longer rating, 6 to 9 days against 5 to 8 for the Ring 4 (The5KRunner).</li>
<li><strong>Sensors.</strong> The same sensor types in a new layout, with larger low-profile domes and stronger LEDs. Oura says this helps across finger types and skin tones.</li>
<li><strong>Durability.</strong> A tougher coating on the titanium body.</li>
<li><strong>Charging.</strong> A new charger, so Ring 4 chargers do not fit. A wireless charging case is optional.</li>
</ul>
<h2 class="sec">What is the same</h2>
<p>Sleep, activity, heart rate, readiness and stress tracking, the three-tab app, and the paid membership. According to The5KRunner, most 2026 software features, such as Health Radar, Blood Pressure Signals, Live Activity Tracking and Locate, also reach the Ring 4. Tom's Guide lists the same rollout for the Gen3 and Ring 4 rings.</p>
<h2 class="sec">Who should buy which</h2>
${tbl(["You are", "Our take"], [
  ["A Ring 4 owner", "Usually keep it. Upgrade only if the size, the comfort, the extra battery or the activity detection matters to you."],
  ["A Gen3 owner", "The case for upgrading is stronger. A discounted Ring 4 may be the better buy."],
  ["A first-time buyer", "The Ring 5 if the budget allows, mainly for size and comfort. The Ring 4 is the value pick if it is discounted enough."],
  ["Outside size 6 to 13", "Check the Ring 4, which covers sizes 4 to 15."]], "cmp")}
<p class="muted">The upgrade advice follows The5KRunner's verdict, which we find reasonable.</p>
<h2 class="sec">Before you buy</h2>
<ul class="check">
<li>Order a sizing kit. Your finger size can change.</li>
<li>Budget for the membership, which is a recurring cost.</li>
<li>Check the price and the finish, since some finishes cost more.</li>
<li>Check the return policy and the delivery date.</li>
</ul>
<div class="gcta">${gimg("oura-ring-5", "side")}<div><p><strong>Oura Ring 5</strong></p><div class="actions">${buy("oura-ring-5", "Check the Oura Ring 5 price")}<a class="btn ghost" href="products/oura-ring-5.html">Read our Oura Ring 5 review</a></div></div></div>
${faqBlock(ouraFaq)}
${srcList([["Tom's Guide: Oura Ring 5 vs Oura Ring 4", "https://www.tomsguide.com/wellness/smart-rings/oura-ring-5-vs-oura-ring-4-whats-changed-for-the-worlds-smallest-smart-ring"], ["The5KRunner: Oura Ring 5 vs Ring 4", "https://the5krunner.com/2026/05/28/oura-ring-5-vs-ring-4-worth-it-review-opinion/"], ["Oura: Introducing Oura Ring 5", "https://ouraring.com/blog/introducing-oura-ring-5/"], ["Engadget: Oura Ring 5 review", "https://engadget.com/2201675/oura-ring-5-review"]])}
</div>`;

  const T = ["oura-ring-5", "canon-g7x-mark-iii", "clicks-power-keyboard"].map((s) => bySlug[s]);
  const techFaq = [
    ["Does the Oura Ring 5 need a subscription?", "Engadget reports that unlocking all features requires a paid membership, about $6 a month or $70 a year at launch. Check Oura's site for current terms."],
    ["Will the Clicks Power Keyboard work with any phone?", "No. It attaches magnetically and needs a phone or case with MagSafe or Qi2 magnets."],
    ["Is the Canon PowerShot G7 X Mark III good for vlogging?", "It has a 3.5 mm microphone input, 4K video and a tilting touchscreen. It has no viewfinder, and Canon rates the battery at about 265 shots, so it suits short vlogs more than all-day shoots."],
    ["Which of these three is the easiest gift?", "The Clicks Power Keyboard and the Canon camera need a compatible phone or a clear use. The Oura Ring needs the right ring size, so order a sizing kit first."]
  ];
  const techBody = `<h1>Best tech gifts for Christmas 2026: 3 picks and who they suit</h1>${asOf}
<p class="disc-note">We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">Read our affiliate disclosure</a>.</p>
${heroFig("guide-tech.png", "Best tech gifts for Christmas 2026")}
<div class="prose">
<div class="verdict"><h2>Quick answer</h2><p class="text">For someone who wants a smart ring that is less bulky, pick the Oura Ring 5. For travelers and vloggers, pick the Canon PowerShot G7 X Mark III. For people who type a lot on their phone, pick the Clicks Power Keyboard. Each pick has a clear drawback, listed below, so you can match it to the person.</p></div>
<div class="gstrip">${T.map((q) => gimg(q.slug)).join("")}</div>
<h2 class="sec">The three picks side by side</h2>
${tbl(["Gift", "Best for", "Watch out for"], T.map((p) => [p.name, p.bestFor, p.skipIf]), "cmp")}
${T.map((p) => `<h2 class="sec"><a href="products/${p.slug}.html">${esc(p.name)}</a></h2><div class="gcta">${gimg(p.slug, "side")}<p>${esc(p.short)}</p></div><div class="fit"><div class="yes"><strong>Strengths</strong>${esc(p.pros.slice(0, 3).join("; "))}.</div><div class="no"><strong>Drawbacks</strong>${esc(p.cons.slice(0, 3).join("; "))}.</div></div><div class="actions" style="margin-top:14px">${buy(p.slug, "Check price")}<a class="btn ghost" href="products/${p.slug}.html">Read the review</a></div>`).join("")}
<h2 class="sec">How to choose</h2>
<ul class="check">
<li>Match the gift to a habit the person already has: texting, travel photos or sleep tracking.</li>
<li>Check compatibility first. The Clicks keyboard needs MagSafe or Qi2 magnets.</li>
<li>Check recurring costs. The Oura Ring needs a paid membership.</li>
<li>Check the delivery date against Christmas and the return policy.</li>
</ul>
<p>See the full list in our <a href="guides.html">Christmas 2026 gift guide</a>. If you are considering the Oura Ring, read our <a href="oura-ring-5-vs-oura-ring-4.html">Oura Ring 5 vs Ring 4 comparison</a>.</p>
${faqBlock(techFaq)}
${srcList([["Oura: Introducing Oura Ring 5", "https://ouraring.com/blog/introducing-oura-ring-5/"], ["Engadget: Oura Ring 5 review", "https://engadget.com/2201675/oura-ring-5-review"], ["Canon Europe: PowerShot G7 X Mark III specifications", "https://www.canon-europe.com/cameras/powershot-g7-x-mark-iii/specifications/"], ["TechCrunch: Clicks Power Keyboard launch", "https://techcrunch.com/2026/01/02/clicks-debuts-its-own-take-on-the-blackberry-smartphone-plus-a-79-snap-on-mobile-keyboard/"], ["TechRadar: Clicks Power Keyboard", "https://www.techradar.com/phones/phone-accessories/the-new-clicks-power-keyboard-can-turn-your-phone-into-a-blackberry-and-it-doubles-as-a-wireless-charger-too"]])}
</div>`;

  // ---------- 404 ----------
  const notFound = `<h1>Page not found</h1>
<div class="prose"><p>The page you are looking for does not exist or has moved.</p></div>
<p><a class="btn primary" href="/index.html">Back to the home page</a> <a class="btn ghost" href="/guides.html">Open the gift guide</a></p>`;

  return [
    { file: "guides.html", title: "Christmas 2026 gift guide | ExelVibra", desc: "Trending Christmas 2026 gift ideas grouped by the person you are shopping for, with reviews, pros and cons, and links to the stores.", body: guideBody },
    { file: "editorial-policy.html", title: "Editorial policy | ExelVibra", desc: "How ExelVibra chooses products, which sources it uses, and what it does and does not claim.", body: editorial },
    { file: "affiliate-disclosure.html", title: "Affiliate disclosure | ExelVibra", desc: "How ExelVibra earns commissions from affiliate links, including as an Amazon Associate, and how that affects its content.", body: affiliate },
    { file: "privacy.html", title: "Privacy policy | ExelVibra", desc: "What information ExelVibra collects, how your language choice is stored, and how third-party links and hosting work.", body: privacy },
    { file: "terms.html", title: "Terms of use | ExelVibra", desc: "The terms for using ExelVibra, including information-only content, third-party stores and trademarks.", body: terms },
    { file: "about.html", title: "About ExelVibra", desc: "ExelVibra is an independent publisher that explains trending products in plain words.", body: about },
    { file: "oura-ring-5-vs-oura-ring-4.html", title: "Oura Ring 5 vs Oura Ring 4: what changed | ExelVibra", desc: "Size, battery, sensors, charging and membership compared, with who should upgrade and who should keep the Ring 4.", og: "guide-oura.png", body: ouraBody, ld: faqLd(ouraFaq) },
    { file: "best-tech-gifts-2026.html", title: "Best tech gifts for Christmas 2026 | ExelVibra", desc: "Three tech gift picks for Christmas 2026, with who each suits, drawbacks and what to check before you buy.", og: "guide-tech.png", body: techBody, ld: faqLd(techFaq) },
    { file: "contact.html", title: "Contact | ExelVibra", desc: "How to contact ExelVibra for a correction, a product suggestion or a partnership request.", body: contact },
    { file: "404.html", title: "Page not found | ExelVibra", desc: "This page does not exist.", body: notFound, noindex: true }
  ];
};
