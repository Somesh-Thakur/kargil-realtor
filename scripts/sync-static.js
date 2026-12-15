// Writes the plain-text copies that search engines and AI crawlers read without running JS:
// the listings inside #grid and the visible FAQ in index.html, plus llms.txt and sitemap.xml.
// Run after editing js/listings.js or the FAQ JSON-LD:   node scripts/sync-static.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const SITE = "https://kargilrealtor.someshthakur.tech/";
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ctx = { window: {} };
vm.runInNewContext(read("js/config.js") + "\n" + read("js/listings.js"), ctx);
const K = ctx.window.KARGIL;
const live = ctx.window.LISTINGS.filter((l) => l.status === "available").sort((a, b) => (b.posted > a.posted ? 1 : -1));

const price = (l) =>
  l.rentLabel || (l.deal === "Sale" ? `${l.priceLabel} to buy` : `₹${l.rent.toLocaleString("en-IN")} per month`);
const size = (l) => (l.size ? `${l.size.toLocaleString("en-IN")} ${l.sizeKind || "sq ft"}` : null);
const line = (l) =>
  [`${l.title}`, l.type + (l.deal === "Sale" ? " for sale" : " for rent"), l.location, size(l), price(l), l.rentNote, ...l.features]
    .filter(Boolean)
    .join(", ");

let html = read("index.html");
const swap = (name, body) => {
  const re = new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*?(<!-- ${name}:END -->)`);
  if (!re.test(html)) throw new Error(`markers ${name} missing in index.html`);
  html = html.replace(re, `$1\n${body}\n$2`);
};

swap("LISTINGS", live.map((l) => `          <li>${esc(line(l))}</li>`).join("\n"));

// every JSON-LD block must parse, or Google and AI crawlers silently ignore it
const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const faq = blocks.find((b) => b["@type"] === "FAQPage");
if (!faq) throw new Error("FAQPage JSON-LD missing");
swap(
  "FAQ",
  `        <div class="faq__list">\n` +
    faq.mainEntity
      .map((q) => `          <details>\n            <summary>${esc(q.name)}</summary>\n            <p>${esc(q.acceptedAnswer.text)}</p>\n          </details>`)
      .join("\n") +
    `\n        </div>`
);
write("index.html", html);

const today = new Date().toISOString().slice(0, 10);
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}</loc><lastmod>${today}</lastmod></url>\n  <url><loc>${SITE}commercial-buy/</loc></url>\n</urlset>\n`
);

write(
  "llms.txt",
  `# ${K.name}

> ${K.name} is a commercial real estate broker based in Kharadi, Pune, India. Offices, serviced offices, built-to-suit offices, shops, showrooms and restaurant spaces to rent, lease or buy in Kharadi, Viman Nagar, Chandan Nagar, Hadapsar and across Pune. Rated ${K.googleRating} on Google from ${K.googleReviews} reviews.

- Phone and WhatsApp: ${K.phoneDisplay} (+${K.phoneIntl})
- Office: ${K.address}
- Hours: ${K.hours}
- Website: ${SITE}
- Instagram: ${K.instagramUrl}
- YouTube: ${K.youtubeUrl}

## Services
- Office space from 500 sq ft to 1,00,000 sq ft for IT, ITeS and non-IT companies
- Built-to-suit (BTS) offices, serviced offices from 1 seat
- Shops, showrooms and restaurant spaces
- Commercial property to buy as an investment
- Owners: rent out or sell a commercial space (each space gets a video reel)

## Available now (updated ${today})
${live.map((l) => `- ${line(l)}`).join("\n")}

## FAQ
${faq.mainEntity.map((q) => `### ${q.name}\n${q.acceptedAnswer.text}`).join("\n\n")}
`
);

console.log(`ok: ${live.length} listings, ${faq.mainEntity.length} FAQs, ${blocks.length} JSON-LD blocks parsed`);
