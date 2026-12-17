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
    { file: "contact.html", title: "Contact | ExelVibra", desc: "How to contact ExelVibra for a correction, a product suggestion or a partnership request.", body: contact },
    { file: "404.html", title: "Page not found | ExelVibra", desc: "This page does not exist.", body: notFound, noindex: true }
  ];
};
