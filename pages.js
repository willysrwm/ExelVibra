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
<ul><li><a href="best-tech-gifts-2026.html">Best tech gifts for Christmas 2026</a></li><li><a href="oura-ring-5-vs-oura-ring-4.html">Oura Ring 5 vs Oura Ring 4: what changed</a></li><li><a href="canon-g7x-vs-phone-camera.html">Canon G7 X Mark III vs your phone</a></li><li><a href="top-5-travel-gifts-2026.html">Top 5 travel gifts for 2026</a></li><li><a href="how-to-choose-your-oura-ring-size.html">How to choose your Oura ring size</a></li></ul>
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


  const also = (slug) => { const st = bySlug[slug].stores || []; return st.length ? `<p class="also"><span>Also available at</span>${st.map((s) => `<a class="btn ghost" href="${esc(s.url)}" rel="sponsored nofollow noopener" target="_blank">${esc(s.name)}</a>`).join("")}</p>` : ""; };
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
<li>Order a sizing kit. Your finger size can change. See <a href="how-to-choose-your-oura-ring-size.html">how to choose your Oura ring size</a>.</li>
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
${T.map((p) => `<h2 class="sec"><a href="products/${p.slug}.html">${esc(p.name)}</a></h2><div class="gcta">${gimg(p.slug, "side")}<p>${esc(p.short)}</p></div><div class="fit"><div class="yes"><strong>Strengths</strong>${esc(p.pros.slice(0, 3).join("; "))}.</div><div class="no"><strong>Drawbacks</strong>${esc(p.cons.slice(0, 3).join("; "))}.</div></div><div class="actions" style="margin-top:14px">${buy(p.slug, "Check price")}<a class="btn ghost" href="products/${p.slug}.html">Read the review</a></div>${also(p.slug)}`).join("")}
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

  // ---------- Guide: Canon G7 X Mark III vs phone ----------
  const canon = bySlug["canon-g7x-mark-iii"];
  const canonFaq = [
    ["Is the Canon PowerShot G7 X Mark III better than a phone camera?", "It depends on your phone and on what you shoot. Canon lists a 1.0-type sensor and a 24-100 mm equivalent f/1.8-2.8 zoom lens, which can help in dim light and with optical zoom. Phones process images heavily, so compare sample photos from both before you decide."],
    ["Does the camera have a viewfinder?", "No. You frame on the 3.0 in tilting touchscreen."],
    ["How long does the battery last?", "Canon rates it at about 265 shots, or about 320 in Eco mode. Plan on a spare battery for a full day out."],
    ["Can I plug in a microphone?", "Yes. It has a 3.5 mm microphone input."],
    ["Can it live stream to YouTube?", "Canon's page says YouTube live streaming is not included on units shipped from August 2025. Confirm this with the seller if streaming matters to you."]
  ];
  const canonBody = `<h1>Canon PowerShot G7 X Mark III vs your phone: when a pocket camera is worth it</h1>${asOf}
<p class="disc-note">We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">Read our affiliate disclosure</a>. We have not tested this camera ourselves.</p>
${heroFig("guide-canon.png", "Canon PowerShot G7 X Mark III compared with a phone camera")}
<div class="prose">
<div class="verdict"><h2>Quick answer</h2><p class="text">If your phone already shoots the photos and videos you like, keep it. The G7 X Mark III makes sense when you want optical zoom, a bright lens, a microphone input or a tilting screen to film yourself, and you accept a shorter battery life and no viewfinder. We compare the camera's published specs with a checklist you can run on your own phone, because phones differ a lot.</p></div>
<div class="gcta">${gimg("canon-g7x-mark-iii", "side")}<div><p><strong>Canon PowerShot G7 X Mark III</strong></p><div class="actions">${buy("canon-g7x-mark-iii", "Check the Canon price")}<a class="btn ghost" href="products/canon-g7x-mark-iii.html">Read our review</a></div>${also("canon-g7x-mark-iii")}</div></div>
<h2 class="sec">What the camera offers, and what to check on your phone</h2>
<p>Canon's figures are on the left. We do not quote numbers for phones, since every model is different. Look up the same line on your phone's spec sheet.</p>
${tbl(["Feature", "Canon G7 X Mark III (Canon)", "Check on your phone"], [
  ["Sensor", "1.0-type stacked CMOS, about 20.1 MP", "Sensor size of the main camera. Some phones use 1-inch-type sensors, many use smaller ones."],
  ["Lens", "24-100 mm equivalent, f/1.8-2.8, 4.2x optical zoom", "Is there a dedicated telephoto camera, and what is its real optical zoom?"],
  ["Stabilization", "Optical, about 4 stops, plus 5-axis dynamic IS", "Does the main camera stabilize optically?"],
  ["Video", "4K, and Full HD at 120 fps", "Maximum 4K frame rate and slow-motion options."],
  ["Audio", "3.5 mm microphone input", "Does it need an adapter for an external microphone?"],
  ["Screen", "3.0 in tilting touchscreen", "Does the rear camera let you see yourself? Usually only the front camera does."],
  ["Battery", "About 265 shots (about 320 in Eco mode)", "Your phone also runs calls, maps and messages, so filming drains it for everything else."],
  ["Size", "About 304 g with battery and card, pocketable", "Always with you, no extra object to carry."]
], "cmp")}
<h2 class="sec">Where the Canon can help</h2>
<ul class="check">
<li><strong>Optical zoom.</strong> A 24-100 mm equivalent lens zooms without cropping the picture.</li>
<li><strong>Dim rooms.</strong> A larger sensor and an f/1.8 lens at the wide end help when the light is low, according to Canon's specs. Check sample photos to see the difference on your own subjects.</li>
<li><strong>Sound.</strong> The 3.5 mm microphone input matters if you film talking videos.</li>
<li><strong>Filming yourself.</strong> The tilting touchscreen lets you check your framing.</li>
<li><strong>Fast action.</strong> It shoots about 20 frames per second in burst mode.</li>
</ul>
<h2 class="sec">Where your phone wins</h2>
<ul class="check">
<li><strong>It is already in your pocket.</strong> The best camera is the one you have with you.</li>
<li><strong>Sharing.</strong> Photos are on the device you use to post them.</li>
<li><strong>Battery.</strong> The camera is rated at about 265 shots, and it has no viewfinder.</li>
<li><strong>Cost.</strong> A camera is an extra purchase, plus a spare battery and a memory card.</li>
</ul>
<h2 class="sec">A 10-minute test before you buy</h2>
<ol>
<li>Pick three scenes you shoot often: a dim restaurant, a far subject, and a person talking.</li>
<li>Shoot them with your phone and save the files.</li>
<li>Look up sample photos of the G7 X Mark III in the same conditions, from a source you trust.</li>
<li>Compare on a large screen, not only on the phone.</li>
<li>If you cannot see a difference you care about, keep your money.</li>
</ol>
<h2 class="sec">Who should buy it</h2>
<div class="fit"><div class="yes"><strong>Good fit</strong>${esc(canon.bestFor)}</div><div class="no"><strong>Skip it if</strong>${esc(canon.skipIf)}</div></div>
<p class="muted">The camera first launched in 2019, so it is not new. Canon's page also notes that live streaming to YouTube is not included on units shipped from August 2025.</p>
<div class="gcta">${gimg("canon-g7x-mark-iii", "side")}<div><div class="actions">${buy("canon-g7x-mark-iii", "Check the Canon price")}</div>${also("canon-g7x-mark-iii")}</div></div>
<p>More gift ideas: <a href="best-tech-gifts-2026.html">best tech gifts for Christmas 2026</a> and <a href="top-5-travel-gifts-2026.html">top 5 travel gifts</a>.</p>
${faqBlock(canonFaq)}
${srcList([["Canon Europe: PowerShot G7 X Mark III specifications", "https://www.canon-europe.com/cameras/powershot-g7-x-mark-iii/specifications/"]])}
</div>`;

  // ---------- Guide: Top 5 travel gifts ----------
  const TT = [
    ["canon-g7x-mark-iii", "Pocket-sized, with a zoom lens and 4K video. Best when the traveler wants better photos and videos than a phone gives them.", "Battery is rated at about 265 shots, so bring a spare."],
    ["dreame-pocket-cake", "Folds to about the size of a phone and weighs about 300 g, so it fits in a carry-on.", "Check the voltage for your countries of travel. The launch details do not state it."],
    ["owala-freesip", "A cold-drink bottle for airports, hikes and city days, with a locking lid.", "Not for hot drinks, and the bottle needs hand-washing."],
    ["clicks-power-keyboard", "Physical keys for long emails and messages on the road, with a built-in battery that can charge the phone.", "Needs a phone or case with MagSafe or Qi2 magnets."],
    ["oura-ring-5", "Light and small, with 6 to 9 days of battery (Oura), so there is less to charge on a trip.", "Needs a paid membership for full features, and the right ring size."]
  ];
  const travelFaq = [
    ["How did you rank these five gifts?", "By how easily each one travels: size, weight, how often a traveler would use it, and how many conditions it needs. It is our editorial judgment, not a test result. We have not tested these products."],
    ["Will these arrive before Christmas?", "We cannot promise delivery dates. Check the delivery estimate on the store page before you order. If it is too late, a printed note or a card in a gift box works as a placeholder."],
    ["Which gift needs the most preparation?", "The Oura Ring. The ring size matters, so order a sizing kit first. See our guide to choosing your Oura ring size."],
    ["Is the hair dryer safe to use abroad?", "Check the voltage of the exact version you buy. Launch details for the Dreame Pocket Cake do not say, and voltage can differ by region."]
  ];
  const travelBody = `<h1>Top 5 travel gifts for 2026: small, useful and easy to pack</h1>${asOf}
<p class="disc-note">We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">Read our affiliate disclosure</a>. We have not tested these products ourselves.</p>
${heroFig("guide-travel.png", "Top 5 travel gifts for 2026")}
<div class="prose">
<div class="verdict"><h2>Quick answer</h2><p class="text">Our top pick is the Canon PowerShot G7 X Mark III for people who take photos and videos. The Dreame Pocket Cake is the best pick for packing light. The Owala FreeSip is the easiest everyday gift. The Clicks Power Keyboard and the Oura Ring 5 are better for people who already use compatible gear. Every pick has a condition, listed below.</p></div>
<div class="gstrip">${TT.map((r) => gimg(r[0])).join("")}</div>
<h2 class="sec">How we ranked them</h2>
<p>We looked at size and weight, how often a traveler would use the item, and how many conditions the buyer must check first. This is our own judgment based on published specs and reviews, not a lab test.</p>
${TT.map((r, i) => { const p = bySlug[r[0]]; return `<h2 class="sec">${i + 1}. <a href="products/${p.slug}.html">${esc(p.name)}</a></h2><div class="gcta">${gimg(p.slug, "side")}<div><p>${esc(r[1])}</p><p><strong>Watch out for:</strong> ${esc(r[2])}</p><div class="actions">${buy(p.slug, "Check price")}<a class="btn ghost" href="products/${p.slug}.html">Read the review</a></div>${also(p.slug)}</div></div>`; }).join("")}
<h2 class="sec">At a glance</h2>
${tbl(["Rank", "Gift", "Best for", "Watch out for"], TT.map((r, i) => [String(i + 1), bySlug[r[0]].name, bySlug[r[0]].bestFor, bySlug[r[0]].skipIf]), "cmp")}
<h2 class="sec">Before you order</h2>
<ul class="check">
<li>Check the delivery date. Christmas is close, so some orders may arrive after it.</li>
<li>Check compatibility: the Clicks keyboard needs MagSafe or Qi2 magnets.</li>
<li>Check the ring size before buying the Oura Ring: <a href="how-to-choose-your-oura-ring-size.html">how to choose your Oura ring size</a>.</li>
<li>Check the return policy and keep the receipt.</li>
</ul>
<p>See also: <a href="canon-g7x-vs-phone-camera.html">Canon G7 X Mark III vs your phone</a> and the full <a href="guides.html">Christmas 2026 gift guide</a>.</p>
${faqBlock(travelFaq)}
${srcList([["Canon Europe: PowerShot G7 X Mark III specifications", "https://www.canon-europe.com/cameras/powershot-g7-x-mark-iii/specifications/"], ["Gizmochina: Dreame Pocket Cake launch", "https://www.gizmochina.com/2026/05/11/dreame-pocket-p10-cake-hair-dryer-launched-specs-price/"], ["REI: Owala FreeSip 24 fl oz listing", "https://www.rei.com/product/207322/owala-freesip-vacuum-water-bottle-24-fl-oz?sku=2073220004"], ["TechCrunch: Clicks Power Keyboard launch", "https://techcrunch.com/2026/01/02/clicks-debuts-its-own-take-on-the-blackberry-smartphone-plus-a-79-snap-on-mobile-keyboard/"], ["Oura: Introducing Oura Ring 5", "https://ouraring.com/blog/introducing-oura-ring-5/"]])}
</div>`;

  // ---------- Tutorial: choose your Oura ring size ----------
  const ringFaq = [
    ["Is my usual ring size the same as my Oura size?", "Not necessarily. Tom's Guide notes that smart ring sizes do not match standard ring sizes, and its author's usual size did not map directly. Test the sizers instead."],
    ["How long should I wear the sizing ring?", "Oura recommends 24 hours, because finger size changes during the day. Tom's Guide says hands are usually most swollen in the morning."],
    ["Which finger should I use?", "Oura says the ring can be worn on the index, middle or ring finger. Try more than one finger, and avoid a finger with a large knuckle if you can."],
    ["What if I am between two sizes?", "Oura's page says to choose a size that slides over the knuckle but is not loose at the base of the finger. Test both sizes for 24 hours each and pick the one that stays comfortable."],
    ["What if the size is wrong after I buy?", "Tom's Guide reports a 30-day return or exchange policy for the Oura Ring 4. Check Oura's current terms for the Ring 5 before you order."]
  ];
  const ringBody = `<h1>How to choose your Oura ring size: a step-by-step fit test</h1>${asOf}
<p class="disc-note">We may earn a commission if you buy through links on this page, at no extra cost to you. <a href="affiliate-disclosure.html">Read our affiliate disclosure</a>.</p>
${heroFig("guide-ring.png", "How to choose your Oura ring size")}
<div class="prose">
<div class="verdict"><h2>Quick answer</h2><p class="text">Use the sizing kit, warm your hands first, and wear each candidate size for 24 hours on one finger. Choose the size that slides over your knuckle, does not spin freely, and does not feel tight when your hands are warm or swollen. Do not rely on your usual ring size.</p></div>
<div class="gcta">${gimg("oura-ring-5", "side")}<div><p><strong>Oura Ring 5</strong></p><div class="actions">${buy("oura-ring-5", "Check the Oura Ring 5 price")}<a class="btn ghost" href="products/oura-ring-5.html">Read our review</a></div>${also("oura-ring-5")}</div></div>
<h2 class="sec">Step by step</h2>
<ol>
<li><strong>Get a sizing kit.</strong> Oura includes a sizing kit with a ring purchase. Tom's Guide describes the Ring 4 kit as about $10 at retailers such as Best Buy, with a gift card included, and says Oura waives the cost if you add it when you buy the Ring 4. Check the current terms for the Ring 5.</li>
<li><strong>Warm your hands.</strong> Fingers are smallest when cold, says Oura. Wear a sweater or gloves for a couple of minutes first, so you do not pick a size that gets tight when your hands warm up.</li>
<li><strong>Pick a finger.</strong> Oura recommends the index, middle or ring finger, either hand. Avoid a finger with a large knuckle if you can.</li>
<li><strong>Try several sizes.</strong> Smart ring sizes do not match standard ring sizes, so try more than one size and more than one finger.</li>
<li><strong>Do the fist test.</strong> Make a fist and look for a gap under the ring. Tom's Guide says a gap means you should size down or try another finger.</li>
<li><strong>Check the sensors.</strong> The three bumps inside the ring are infrared sensors. Oura says they should rest snugly against the palm side of your finger, in direct skin contact.</li>
<li><strong>Wear it for 24 hours.</strong> Finger size changes through the day and night. The best size fits comfortably in the morning, in the evening and after exercise.</li>
<li><strong>Order the size that held up.</strong> If you are unsure, test your two best sizes one after the other.</li>
</ol>
<h2 class="sec">Too tight or too loose?</h2>
<div class="fit"><div class="no"><strong>Too tight</strong>It is uncomfortable, it does not come off without twisting or soap or lotion, or it does not turn at the base of your finger.</div><div class="no"><strong>Too loose</strong>It slides off when your fingers are relaxed, it spins freely at the base, or the sensor bumps do not touch your skin when your fingers are relaxed.</div></div>
<p class="muted">Both lists come from Oura's sizing page. Tom's Guide adds that a wrong size can cause discomfort and unreliable health data.</p>
<h2 class="sec">Tips for large knuckles and thin fingers</h2>
<ul class="check">
<li>Choose a size that slides over the knuckle but is not loose at the base of the finger, as Oura advises.</li>
<li>Test on a finger with a smaller knuckle if one is available.</li>
<li>Test again in the morning and in the evening.</li>
</ul>
<h2 class="sec">Mistakes to avoid</h2>
<ul class="check">
<li>Assuming your usual ring size applies.</li>
<li>Checking the fit for a few minutes only.</li>
<li>Ignoring a gap in the fist test.</li>
<li>Picking a size when your hands are cold.</li>
</ul>
<p>Still deciding between models? Read <a href="oura-ring-5-vs-oura-ring-4.html">Oura Ring 5 vs Oura Ring 4</a>. For other ideas, see our <a href="top-5-travel-gifts-2026.html">top 5 travel gifts</a>.</p>
<div class="gcta">${gimg("oura-ring-5", "side")}<div><div class="actions">${buy("oura-ring-5", "Check the Oura Ring 5 price")}</div>${also("oura-ring-5")}</div></div>
${faqBlock(ringFaq)}
${srcList([["Oura: Choose your ring size", "https://ouraring.com/blog/choose-your-ring-size"], ["Tom's Guide: How to use the Oura Ring sizing kit", "https://www.tomsguide.com/wellness/smart-rings/buying-an-oura-ring-4-heres-how-ouras-sizing-kit-works"]])}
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
    { file: "canon-g7x-vs-phone-camera.html", title: "Canon G7 X Mark III vs your phone: is it worth it? | ExelVibra", desc: "A pocket camera against your phone: sensor, zoom, video, sound and battery, plus a 10-minute test to run before you buy.", og: "guide-canon.png", body: canonBody, ld: faqLd(canonFaq) },
    { file: "top-5-travel-gifts-2026.html", title: "Top 5 travel gifts for 2026 | ExelVibra", desc: "Five travel gift picks, ranked by how well they pack and how often a traveler will use them, with what to check before you order.", og: "guide-travel.png", body: travelBody, ld: faqLd(travelFaq) },
    { file: "how-to-choose-your-oura-ring-size.html", title: "How to choose your Oura ring size | ExelVibra", desc: "A step-by-step fit test with the Oura sizing kit: when to measure, which finger, the fist test and signs of a wrong size.", og: "guide-ring.png", body: ringBody, ld: faqLd(ringFaq) },
    { file: "contact.html", title: "Contact | ExelVibra", desc: "How to contact ExelVibra for a correction, a product suggestion or a partnership request.", body: contact },
    { file: "404.html", title: "Page not found | ExelVibra", desc: "This page does not exist.", body: notFound, noindex: true }
  ];
};
