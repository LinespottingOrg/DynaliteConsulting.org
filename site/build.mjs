// Static site generator. No dependencies. Usage: node build.mjs  -> writes ./public
import { mkdirSync, writeFileSync, copyFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, SERVICES, FAQS, TERMS, SERVICE_FAQ } from "./src/content.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "public");
const ASSETS = join(ROOT, "assets");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => SITE.url + p;
const ORG_ID = abs("/#organization");
const SITE_ID = abs("/#website");

const CSS = `
:root{--navy:#0a1f3d;--blue:#1d4ed8;--blue2:#2563eb;--sky:#e8f0fe;--ink:#14213d;--muted:#475569;--line:#d6e0f0;--bg:#fff;--max:68rem}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font:400 1.0625rem/1.65 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg)}
a{color:var(--blue)}a:hover{color:var(--navy)}
:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
.skip{position:absolute;left:-999px;top:0;background:var(--navy);color:#fff;padding:.6rem 1rem;z-index:10}.skip:focus{left:0}
.wrap{max-width:var(--max);margin:0 auto;padding:0 1.25rem}
header.site{background:var(--navy);color:#fff}
header.site .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem 1.5rem;padding-top:.9rem;padding-bottom:.9rem}
.brand{display:flex;align-items:center;gap:.6rem;color:#fff;text-decoration:none;font-weight:650;font-size:1.15rem;letter-spacing:.01em}
.brand svg{width:1.9rem;height:1.9rem}
nav ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.25rem 1.1rem}
nav a{color:#dbe7ff;text-decoration:none;padding:.35rem 0;border-bottom:2px solid transparent}
nav a:hover,nav a[aria-current=page]{color:#fff;border-bottom-color:#7aa7ff}
.hero{position:relative;isolation:isolate;overflow:hidden;color:#fff;padding:4.6rem 0 5rem;background:#0a1f3d url("/hero-poster.jpg") center/cover no-repeat;min-height:28rem}
.hero-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:68% center;z-index:0}
.hero-shade{position:absolute;inset:0;z-index:1;background:linear-gradient(100deg,rgba(10,31,61,.9) 0%,rgba(10,31,61,.72) 34%,rgba(10,31,61,.38) 62%,rgba(10,31,61,.22) 100%)}
.hero .wrap{position:relative;z-index:2}
.hero h1{color:#fff;font-size:clamp(2rem,4.6vw,3.2rem);line-height:1.1;margin:.2rem 0 1rem;letter-spacing:-.015em;max-width:16ch}
.hero p{color:#dbe7ff;max-width:36rem}
.demo-video{width:100%;height:auto;display:block;background:#0a1f3d;border-radius:.75rem;margin:1.1rem 0 1.4rem}
.equip{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));margin-top:.4rem}
.equip article{border:1px solid var(--line);border-radius:.75rem;padding:1rem 1.1rem;background:#fff}
.equip h3{font-size:1.05rem}
.equip p,.equip li{color:var(--muted);font-size:.98rem}
.equip ul{margin:.3rem 0 0;padding-left:1.1rem}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.78rem;font-weight:650;color:#9cc0ff;margin:0}
.btns{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.6rem}
.btn{display:inline-block;background:#fff;color:var(--navy);padding:.75rem 1.3rem;border-radius:.5rem;font-weight:650;text-decoration:none;border:2px solid #fff}
.btn:hover{background:var(--sky);color:var(--navy)}
.btn.alt{background:transparent;color:#fff;border-color:#7aa7ff}.btn.alt:hover{background:rgba(255,255,255,.1);color:#fff}
.btn.solid{background:var(--blue);border-color:var(--blue);color:#fff}.btn.solid:hover{background:var(--navy);border-color:var(--navy);color:#fff}
main section{padding:3.25rem 0}
main section.tint{background:var(--sky)}
h1,h2,h3{line-height:1.2;color:var(--navy)}
h2{font-size:clamp(1.5rem,3vw,2rem);margin:0 0 1rem;letter-spacing:-.01em}
h3{font-size:1.2rem;margin:0 0 .4rem}.card h3 a{color:var(--navy);text-decoration:none}.card h3 a:hover{text-decoration:underline;color:var(--blue)}
.lead{font-size:1.2rem;color:var(--muted);max-width:46rem}
.page-head{background:var(--sky);padding:2.6rem 0 2.2rem;border-bottom:1px solid var(--line)}
.page-head h1{font-size:clamp(1.9rem,4vw,2.7rem);margin:.2rem 0 .6rem;letter-spacing:-.015em}
.page-head p{margin:0;color:var(--muted);max-width:46rem;font-size:1.15rem}
.crumbs{font-size:.9rem;margin:0 0 .6rem;color:var(--muted)}.crumbs a{color:var(--muted)}
.grid{display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));margin-top:1.5rem}
.card{border:1px solid var(--line);border-radius:.75rem;padding:1.4rem;background:#fff}
.card p{margin:.2rem 0 0;color:var(--muted)}
.card a.more{display:inline-block;margin-top:.7rem;font-weight:600}
ul.ticks{list-style:none;padding:0;margin:1rem 0 0}
ul.ticks li{padding-left:1.6rem;position:relative;margin:.35rem 0}
ul.ticks li::before{content:"";position:absolute;left:.1rem;top:.62em;width:.7rem;height:.4rem;border-left:3px solid var(--blue);border-bottom:3px solid var(--blue);transform:rotate(-45deg) translateY(-50%)}
.svc{padding:2rem 0;border-top:1px solid var(--line)}.svc:first-of-type{border-top:0;padding-top:.5rem}
.svc p{max-width:46rem}
details{border:1px solid var(--line);border-radius:.6rem;margin:.75rem 0;background:#fff}
summary{cursor:pointer;padding:1rem 1.2rem;font-weight:650;color:var(--navy);list-style:none;display:flex;justify-content:space-between;gap:1rem}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:1.4rem;line-height:1;color:var(--blue)}
details[open] summary::after{content:"\\2212"}
details .ans{padding:0 1.2rem 1.1rem;max-width:46rem}
.steps{counter-reset:s;list-style:none;padding:0;display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))}
.steps li{counter-increment:s;border-left:4px solid var(--blue);padding:.2rem 0 .2rem 1rem}
.steps li::before{content:counter(s,decimal-leading-zero);display:block;font-weight:700;color:var(--blue2);font-size:.9rem}
.notice{font-size:.92rem;color:var(--muted);border-left:4px solid var(--line);padding:.4rem 0 .4rem 1rem;max-width:46rem}
.mail{font-size:1.4rem;font-weight:650;word-break:break-all}
.qa{margin:0 0 1.6rem;max-width:46rem}.qa h2{font-size:1.25rem}.qa p{margin:.4rem 0 0}
footer.site{background:var(--navy);color:#c3d5f7;padding:2.2rem 0;font-size:.95rem}
footer.site a{color:#e3edff}footer.site p{margin:.3rem 0;max-width:50rem}
footer.site .cols{display:flex;flex-wrap:wrap;gap:1rem 3rem;justify-content:space-between}
dl.facts{display:grid;grid-template-columns:max-content 1fr;gap:.4rem 1.5rem;margin:1.2rem 0}dl.facts dt{font-weight:650;color:var(--navy)}dl.facts dd{margin:0}
@media(max-width:52rem){.hero{padding:2.8rem 0 3.2rem;min-height:0}.hero-shade{background:linear-gradient(180deg,rgba(10,31,61,.88) 0%,rgba(10,31,61,.62) 70%,rgba(10,31,61,.4) 100%)}}
@media(prefers-reduced-motion:no-preference){.btn,nav a{transition:background .15s,color .15s,border-color .15s}}
.popup-back{position:fixed;inset:0;z-index:40;display:grid;place-items:end center;padding:1rem;background:rgba(10,31,61,.48)}
.popup-back[hidden]{display:none !important}
.popup{width:min(28rem,100%);background:#fff;color:var(--ink);border-radius:.85rem;padding:1.3rem 1.3rem 1.15rem;box-shadow:0 18px 50px rgba(10,31,61,.28)}
.popup-top{display:flex;justify-content:flex-end;margin:-.4rem -.4rem .2rem}
.popup h2{margin:.15rem 0 .45rem;font-size:1.7rem}
.popup p{margin:0 0 .7rem}
.popup .eyebrow{color:var(--blue)}
.popup-x{border:0;background:transparent;color:var(--navy);font:inherit;font-weight:650;min-height:44px;min-width:44px;padding:0 .6rem;cursor:pointer}
.popup-actions{display:flex;flex-wrap:wrap;gap:.6rem}
@media(min-width:720px){.popup-back{place-items:center}}
`.replace(/\n/g, "").trim();

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#2563eb"/><path d="M16 6.5a6.2 6.2 0 0 0-3.6 11.2c.6.5 1 1.2 1 2v.8h5.2v-.8c0-.8.4-1.5 1-2A6.2 6.2 0 0 0 16 6.5Z" fill="#fff"/><path d="M13.6 23h4.8M14.4 25.4h3.2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`;

const NAV = [
  ["/", "Home"],
  ["/services/", "Services"],
  ["/about/", "About"],
  ["/faq/", "FAQ"],
  ["/glossary/", "Glossary"],
  ["/contact/", "Contact"],
];

const faqById = Object.fromEntries(FAQS.map((f) => [f.id, f]));
const mdHref = (path) => (path === "/" ? "/index.md" : path.replace(/\/$/, "") + ".md");

function faqAnswerText(f) {
  return f.list?.length ? `${f.a} ${f.list.join(" ")}` : f.a;
}

function faqList(f) {
  return f.list?.length ? `<ul>${f.list.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : "";
}

function qaBlock(ids) {
  return ids
    .map((id) => faqById[id])
    .filter(Boolean)
    .map((f) => `<article class="qa" id="${f.id}"><h2>${esc(f.q)}</h2><p>${esc(f.a)}</p>${faqList(f)}</article>`)
    .join("");
}

function page({ path, title, desc, h1, lead, crumbs, jsonld = [], body, hero, ogType = "website", noindex = false }) {
  const url = abs(path);
  const graph = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n");
  const nav = NAV.map(([p, l]) => `<li><a href="${p}"${p === path || (p !== "/" && path.startsWith(p)) ? ' aria-current="page"' : ""}>${l}</a></li>`).join("");
  const head = hero
    ? ""
    : `<div class="page-head"><div class="wrap">${
        crumbs
          ? `<p class="crumbs"><a href="/">Home</a> / ${crumbs.map(([p, l]) => (p ? `<a href="${p}">${l}</a>` : l)).join(" / ")}</p>`
          : ""
      }<h1>${esc(h1)}</h1><p>${esc(lead)}</p></div></div>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? "" : `<link rel="canonical" href="${url}">`}
<meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1"}">
<meta name="theme-color" content="#0a1f3d">
<meta name="author" content="${SITE.person}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs("/og-image.png")}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Dynalite Consulting: lighting control design, programming and commissioning">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs("/og-image.png")}">
<meta name="twitter:image:alt" content="Dynalite Consulting: lighting control design, programming and commissioning">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="describedby" href="${abs("/llms.txt")}">
${noindex ? "" : `<link rel="alternate" type="text/markdown" href="${abs(mdHref(path))}" title="Markdown version">`}
<style>${CSS}</style>
${graph}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap"><a class="brand" href="/" aria-label="${SITE.name}, home">${LOGO}<span>${SITE.name}</span></a><nav aria-label="Main"><ul>${nav}</ul></nav></div></header>
<main id="main">
${hero || ""}${head}
${body}
</main>
<footer class="site"><div class="wrap"><div class="cols"><div><p><strong>${SITE.name}</strong>, an independent Signify Dynalite consultancy run by ${SITE.legalName}. ${SITE.office}, ${SITE.locality}, Sweden.</p><p>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p></div><div><p><a href="/services/">Services</a> · <a href="/about/">About</a> · <a href="/faq/">FAQ</a> · <a href="/glossary/">Glossary</a> · <a href="/contact/">Contact</a> · <a href="${SITE.linkedinPage}" rel="me noopener">LinkedIn</a></p><p><a href="/tos/">Terms</a> · <a href="/privacy/">Privacy</a> · <a href="/llms.txt">llms.txt</a> · <a href="/sitemap.xml">Sitemap</a></p></div></div><p class="notice" style="border-color:#3b5a96;color:#c3d5f7">Dynalite, Signify and Philips are trademarks of their respective owners. ${SITE.name} is an independent consultancy and is not affiliated with or endorsed by Signify. We started installing Philips Dynalite in 2010. We are fully certified. ${SITE.person} was the first fully certified entity in Sweden. The certificates are on the FAQ. The direct number is not listed. It is sent back by email after you write, because the phone line is under a high load.</p><p>Updated ${SITE.lastmod}. &copy; 2026 ${SITE.legalName}</p></div></footer>
${
  path === "/contact/" || path === "/404.html"
    ? ""
    : `<div class="popup-back" id="contact-popup" hidden>
<div class="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
<div class="popup-top"><button class="popup-x" type="button" data-close>Close</button></div>
<p class="eyebrow">Independent consultancy</p>
<h2 id="popup-title">Contact us now</h2>
<p>Dynalite programming for villas, hotels and larger buildings. The job is finished when the building behaves the same way after dark as it does on the drawing.</p>
<p class="notice">Write first. The direct number is sent back by email. The phone line is under a high load.</p>
<div class="popup-actions"><a class="btn solid" href="/contact/">Contact us now</a></div>
</div></div>
<script src="/popup.js" defer></script>`
}
</body>
</html>
`;
}

const crumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([p, n], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: abs(p) })),
});

const PERSON_ID = abs("/about/#david");
const personLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.person,
  jobTitle: "Dynalite consultant",
  url: abs("/about/"),
  worksFor: { "@id": ORG_ID },
  sameAs: [SITE.linkedin],
  knowsAbout: ["Signify Dynalite", "DALI", "DyNet", "System Builder"],
};
const orgLd = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: abs("/"),
  logo: { "@type": "ImageObject", url: abs("/icon-512.png"), contentUrl: abs("/icon-512.png"), width: 512, height: 512 },
  image: abs("/og-image.png"),
  description:
    "Fully certified consultancy for Signify Dynalite lighting control. Installing Philips Dynalite since 2010. David Radszuweit was the first fully certified entity in Sweden. System design, programming, commissioning, integration, upgrades and support.",
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: SITE.locality, addressCountry: SITE.country },
  location: {
    "@type": "Place",
    name: SITE.office,
    address: { "@type": "PostalAddress", addressLocality: SITE.locality, addressCountry: SITE.country },
  },
  areaServed: [
    { "@type": "City", name: "Stockholm" },
    { "@type": "Country", name: "Sweden" },
    { "@type": "Place", name: "Europe" },
  ],
  knowsAbout: ["Signify Dynalite", "Philips Dynalite", "Lighting control", "DALI", "DMX", "DyNet", "System Builder", "Lighting commissioning"],
  sameAs: [SITE.linkedinPage],
  founder: { "@id": PERSON_ID },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SITE.email,
    availableLanguage: ["English", "Swedish"],
    areaServed: "SE",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dynalite consulting services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": abs(`/services/${s.slug}/#service`) },
    })),
  },
};
const siteLd = { "@type": "WebSite", "@id": SITE_ID, url: abs("/"), name: SITE.name, inLanguage: "en", publisher: { "@id": ORG_ID } };
const webPageLd = (path, name, mainId) => ({
  "@type": "WebPage",
  "@id": abs(path + "#webpage"),
  url: abs(path),
  name,
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
  inLanguage: "en",
  dateModified: SITE.lastmod,
  ...(mainId ? { mainEntity: { "@id": mainId } } : {}),
});

const pages = [];
const add = (p) => pages.push(p);

// ---------- Home
const homeFaq = ["what-is-dynalite", "what-consultant-does", "commissioning", "independent"].map((id) => faqById[id]);
add({
  path: "/",
  title: "Dynalite Consulting | Signify Dynalite programming",
  desc: "Fully certified Signify Dynalite consultant in Stockholm. Installing Philips Dynalite since 2010. David Radszuweit was the first fully certified entity in Sweden. Design, programming, commissioning, integration, upgrades and support.",
  jsonld: [{ "@context": "https://schema.org", "@graph": [orgLd, personLd, siteLd, webPageLd("/", "Dynalite Consulting", ORG_ID)] }],
  hero: `<section class="hero"><video class="hero-video" autoplay muted loop playsinline poster="/hero-poster.jpg" aria-hidden="true" tabindex="-1"><source src="/hero.mp4?v=20261212-24" type="video/mp4"></video><div class="hero-shade" aria-hidden="true"></div><div class="wrap"><div><p class="eyebrow">Signify Dynalite consultancy</p><h1>Lighting control that works the first time and the thousandth.</h1><p>Dynalite Consulting designs, programs, commissions and supports Signify Dynalite systems for villas, hotels, offices and larger buildings. We started installing Philips Dynalite in 2010. We are fully certified. ${SITE.person} was the first fully certified entity in Sweden. When the sun moves from one room to the next, the lights trim so the level in each room stays where it was set. The scope is written first. The owner keeps the job file.</p><div class="btns"><a class="btn" href="/contact/">Start a project</a><a class="btn alt" href="/services/">See services</a></div></div></div></section>`,
  body: `<section><div class="wrap"><p class="eyebrow">Example villa</p><h2>System Builder</h2><p class="lead">Exempelvilla Klippudden. The clip is the saved job in System Builder. All eight devices are on the floor plan. The board in Teknik is the gateway, the dimmer and the relay. The view then opens the areas.</p><video class="demo-video" autoplay muted loop playsinline controls poster="/demo-poster.jpg" aria-label="System Builder showing the Klippudden job with eight devices on the floor plan, then the areas"><source src="/demo.mp4?v=20261213-hw" type="video/mp4"></video><div class="equip"><article><h3>Gateway and dimming</h3><p>PDDEG-S links Ethernet to DyNet and supplies 12 V at 300 mA. DDBC320-DALI is the dimmer controller: three DALI lines, and a 20 A, 240 V feed-through relay on each line for the driver supply. Rooms dim on DALI. DDBC1200 is the broadcast and 0-10 V alternative, twelve channels, 160 mA guaranteed per channel. This villa uses the DDBC320-DALI.</p></article><article><h3>Heater, dryer, washer</h3><p>DDRC420FR, on/off only. Four channels, 20 A at 240 V general use, motor rating 14.5 FLA at 240 V, inrush 500 A. One channel for bathroom floor heat, one for the tumble dryer, one for the washing machine, one spare. Each machine keeps its own program. The relay enables the circuit. A three-phase heater uses a contactor on this channel. These loads stay off the 10 A blind relay.</p></article><article><h3>Motion</h3><p>DUS360CS-D on DALI in the entry, hall and WC. PIR and a light cell, 360 degrees, about 5 m, 9 mA from the DALI line. Lights only. DUS804CS-UP on DyNet in the laundry and the garage. PIR plus ultrasonic, 80 mA at 12 V, because a person standing at a machine is a weak PIR target. Living room and bedrooms stay on keypads. A short motion timeout does not open the heater, dryer or washer.</p></article></div><p class="notice">Figures are from the current Signify specification sheets for PDDEG-S, DDBC320-DALI, DDBC1200, DDRC420FR, DUS360CS-D and DUS804CS-UP.</p></div></section>
<section><div class="wrap"><h2>What we do</h2><p class="lead">One consultancy for the life of a Dynalite installation, from the first drawing to the next change.</p><div class="grid">${SERVICES.map(
    (s) => `<article class="card"><h3><a href="/services/${s.slug}/">${esc(s.name)}</a></h3><p>${esc(s.short)}</p></article>`
  ).join("")}</div></div></section>
<section class="tint"><div class="wrap"><h2>How a project runs</h2><ol class="steps"><li><h3>Brief</h3><p>You describe the building, the drawings and the timeline by email.</p></li><li><h3>Design</h3><p>We agree areas, channels, DALI and DMX lines and scene concepts in writing.</p></li><li><h3>Program</h3><p>Presets, schedules and keypad logic are built and checked before site work.</p></li><li><h3>Commission</h3><p>On-site addressing, testing and fixes, then handover of the job file and scene card.</p></li></ol></div></section>
<section><div class="wrap"><h2>Answers</h2>${homeFaq.map((f) => `<article class="qa" id="${f.id}"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>${faqList(f)}</article>`).join("")}<p><a href="/faq/">All answers</a> · <a href="/glossary/">Glossary</a></p></div></section>
<section class="tint"><div class="wrap"><h2>Talk to us about your Dynalite system</h2><p class="lead">Email a short description of the building and what you need.</p><p><a class="btn solid" href="mailto:${SITE.email}?subject=Dynalite%20project%20enquiry">Email ${SITE.email}</a></p><p class="notice">Dynalite Consulting is an independent consultancy. It has installed Philips Dynalite since 2010 and is fully certified. It is not an official Signify partner. Dynalite is a trademark of Signify.</p></div></section>`,
});

// ---------- Services
function serviceLd(s) {
  return {
    "@type": "Service",
    "@id": abs(`/services/${s.slug}/#service`),
    name: s.name,
    description: s.body,
    serviceType: s.name,
    provider: { "@id": ORG_ID },
    areaServed: ["Stockholm", "Sweden", "Europe"],
    url: abs(`/services/${s.slug}/`),
  };
}
add({
  path: "/services/",
  title: "Dynalite services | Design, programming, commissioning",
  desc: "Fully certified Signify Dynalite services: design, programming, commissioning, integration, upgrades and support.",
  h1: "Dynalite services",
  lead: "Six services for Signify Dynalite lighting control. Installing Philips Dynalite since 2010. We are fully certified. Each service has its own page.",
  crumbs: [[null, "Services"]],
  jsonld: [
    { "@context": "https://schema.org", "@graph": [webPageLd("/services/", "Dynalite services", ORG_ID), ...SERVICES.map(serviceLd)] },
    crumbLd([["/", "Home"], ["/services/", "Services"]]),
  ],
  body: `<section><div class="wrap">${SERVICES.map(
    (s) => `<article class="svc" id="${s.slug}"><h2><a href="/services/${s.slug}/">${esc(s.name)}</a></h2><p>${esc(s.body)}</p><ul class="ticks">${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul><p><a href="/services/${s.slug}/">Read ${esc(s.name)}</a></p></article>`
  ).join("")}<p><a class="btn solid" href="/contact/">Discuss your project</a></p></div></section>`,
});

for (const s of SERVICES) {
  const path = `/services/${s.slug}/`;
  const related = qaBlock(SERVICE_FAQ[s.slug] || []);
  add({
    path,
    title: { integration: "Dynalite integration | Blinds, HVAC and AV", support: "Dynalite support | Fault finding and changes" }[s.slug] || `${s.name} | Dynalite Consulting`,
    desc: s.short + " Fully certified Signify Dynalite consultancy in Stockholm.",
    h1: s.name,
    lead: s.short,
    crumbs: [["/services/", "Services"], [null, s.name]],
    jsonld: [
      { "@context": "https://schema.org", "@graph": [webPageLd(path, s.name, abs(path + "#service")), serviceLd(s)] },
      crumbLd([["/", "Home"], ["/services/", "Services"], [path, s.name]]),
    ],
    body: `<section><div class="wrap"><p>${esc(s.body)}</p><ul class="ticks">${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul><h2>Related answers</h2>${related}<p><a class="btn solid" href="/contact/">Discuss this work</a></p><p><a href="/services/">All services</a></p></div></section>`,
  });
}

// ---------- About
add({
  path: "/about/",
  title: "About Dynalite Consulting | Fully certified, Stockholm",
  desc: "Dynalite Consulting is a fully certified Signify Dynalite consultancy run by LineSpotting AB. Installing Philips Dynalite since 2010. David Radszuweit was the first fully certified entity in Sweden.",
  h1: "About Dynalite Consulting",
  lead: "Installing Philips Dynalite since 2010. A fully certified consultancy for lighting control that behaves predictably.",
  crumbs: [[null, "About"]],
  jsonld: [
    { "@context": "https://schema.org", "@graph": [{ ...webPageLd("/about/", "About Dynalite Consulting", PERSON_ID), "@type": "AboutPage" }, personLd] },
    crumbLd([["/", "Home"], ["/about/", "About"]]),
  ],
  body: `<section><div class="wrap"><h2>Who we are</h2><p>Dynalite Consulting is run by ${SITE.legalName}. The ${SITE.office.toLowerCase()} is in ${SITE.locality}, Sweden. The work is led by ${SITE.person}, a software engineer who applies a programmer's discipline to lighting control: clear structure, documented changes and systems that do what they say.</p><p>We work with owners, architects, lighting designers, electrical contractors and integrators who need a Dynalite specialist for a project, a rescue or ongoing support.</p><h2>Certification</h2><p>${esc(faqById.certificates.a)}</p>${faqList(faqById.certificates)}<h2>How we work</h2><ul class="ticks"><li>Written scope before work starts, in plain language.</li><li>Predictable behaviour: keypads win over sensors, large rooms fade together, night paths light only what they should.</li><li>The owner gets the final job file and a one-page scene card.</li><li>Every change after handover is logged.</li></ul><dl class="facts"><dt>Office</dt><dd>${SITE.office}, ${SITE.locality}, Sweden</dd><dt>Company</dt><dd>${SITE.legalName}</dd><dt>Installing</dt><dd>Philips Dynalite since 2010</dd><dt>Certification</dt><dd>Fully certified. First fully certified entity in Sweden. <a href="/faq/#certificates">Certificate names</a></dd><dt>System</dt><dd>Signify Dynalite (DyNet, DALI, DMX)</dd><dt>Languages</dt><dd>English, Swedish</dd><dt>Contact</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></dl><p class="notice"><strong>Independent:</strong> Dynalite Consulting is not an official Signify partner and does not sell Dynalite products. We are fully certified. Dynalite, Signify and Philips are trademarks of their respective owners.</p><p><a href="${SITE.linkedinPage}" rel="me noopener">Dynalite Consulting on LinkedIn</a></p><p><a href="${SITE.linkedin}" rel="me noopener">${SITE.person} on LinkedIn</a></p></div></section>`,
});

// ---------- FAQ
add({
  path: "/faq/",
  title: "Dynalite FAQ | Scenes, DALI, commissioning, job files",
  desc: "Direct answers on Signify Dynalite: DALI, DyNet, presets, commissioning, System Builder, job files and taking over an existing system.",
  h1: "Dynalite answers",
  lead: "Short answers about Signify Dynalite lighting control and how a project with us works.",
  crumbs: [[null, "FAQ"]],
  jsonld: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": abs("/faq/#faq"),
      url: abs("/faq/"),
      name: "Dynalite answers",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      inLanguage: "en",
      dateModified: SITE.lastmod,
      publisher: { "@id": ORG_ID },
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: faqAnswerText(f) } })),
    },
    crumbLd([["/", "Home"], ["/faq/", "FAQ"]]),
  ],
  body: `<section><div class="wrap">${qaBlock(FAQS.map((f) => f.id))}<p>Still have a question? <a href="mailto:${SITE.email}">${SITE.email}</a></p></div></section>`,
});

// ---------- Glossary
add({
  path: "/glossary/",
  title: "Dynalite glossary | DyNet, DALI, preset, job file",
  desc: "Short definitions of DyNet, DALI, presets, areas, channels, the job file and System Builder for Signify Dynalite projects.",
  h1: "Dynalite glossary",
  lead: "The words used on a Dynalite job, in one sentence each.",
  crumbs: [[null, "Glossary"]],
  jsonld: [
    {
      "@context": "https://schema.org",
      "@graph": [
        webPageLd("/glossary/", "Dynalite glossary"),
        {
          "@type": "DefinedTermSet",
          "@id": abs("/glossary/#terms"),
          name: "Dynalite glossary",
          hasDefinedTerm: TERMS.map((t) => ({
            "@type": "DefinedTerm",
            "@id": abs(`/glossary/#${t.id}`),
            name: t.name,
            description: t.a,
            inDefinedTermSet: abs("/glossary/#terms"),
          })),
        },
      ],
    },
    crumbLd([["/", "Home"], ["/glossary/", "Glossary"]]),
  ],
  body: `<section><div class="wrap">${TERMS.map((t) => `<article class="qa" id="${t.id}"><h2>${esc(t.name)}</h2><p>${esc(t.a)}</p></article>`).join("")}<p><a href="/faq/">Longer answers</a></p></div></section>`,
});

// ---------- Terms
add({
  path: "/tos/",
  title: "Terms | Dynalite Consulting",
  desc: "Terms for using the Dynalite Consulting site. An enquiry by email is not a contract. The consultancy does not sell Dynalite products.",
  h1: "Terms",
  lead: "How this site may be used, and what an email does not yet agree.",
  crumbs: [[null, "Terms"]],
  jsonld: [{ "@context": "https://schema.org", ...webPageLd("/tos/", "Terms") }, crumbLd([["/", "Home"], ["/tos/", "Terms"]])],
  body: `<section><div class="wrap"><p>Dynalite Consulting is an independent consultancy run by ${SITE.legalName}. We started installing Philips Dynalite in 2010. We are fully certified. ${SITE.person} was the first fully certified entity in Sweden. The certificates are named on the <a href="/faq/#certificates">FAQ</a>. Dynalite, Signify and Philips are trademarks of their respective owners. This site is not published by them, does not claim a partner status, and does not sell their products.</p><p>The pages describe services and how a Dynalite project is usually run. They are not a quotation and they are not an offer that you can accept by using the site.</p><p>Writing to <a href="mailto:${SITE.email}">${SITE.email}</a> starts a conversation. It does not form a contract. A project starts only when the scope is agreed in writing.</p><p>The company privacy policy is <a href="https://linespotting.com/privacy-policy/">linespotting.com/privacy-policy</a>.</p></div></section>`,
});

// ---------- Privacy
add({
  path: "/privacy/",
  title: "Privacy | Dynalite Consulting",
  desc: "Dynalite Consulting is a static site. Messages are email to info@linespotting.com. The company privacy policy is on linespotting.com.",
  h1: "Privacy",
  lead: "This site does not take messages into a database. Writing to us is an email.",
  crumbs: [[null, "Privacy"]],
  jsonld: [{ "@context": "https://schema.org", ...webPageLd("/privacy/", "Privacy") }, crumbLd([["/", "Home"], ["/privacy/", "Privacy"]])],
  body: `<section><div class="wrap"><p>Dynalite Consulting is a static website run by ${SITE.legalName}. It does not run an account, a contact form that stores what you type, or a shop.</p><p>To reach us, email <a href="mailto:${SITE.email}">${SITE.email}</a>. The direct number is not published. After the email is read, we send the number back, because the phone line is under a high load.</p><p>The company privacy policy is <a href="https://linespotting.com/privacy-policy/">linespotting.com/privacy-policy</a>.</p></div></section>`,
});

// ---------- Contact
add({
  path: "/contact/",
  title: "Contact Dynalite Consulting | Start a project",
  desc: "Contact Dynalite Consulting by email to discuss Signify Dynalite design, programming, commissioning or support. Based in Stockholm, Sweden.",
  h1: "Contact",
  lead: "Email is the way in. The direct number is not listed. After we read the note, we send it back by email. The phone line is under a high load, so that reply is the filter.",
  crumbs: [[null, "Contact"]],
  jsonld: [
    { "@context": "https://schema.org", "@type": "ContactPage", "@id": abs("/contact/#webpage"), url: abs("/contact/"), name: "Contact Dynalite Consulting", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } },
    crumbLd([["/", "Home"], ["/contact/", "Contact"]]),
  ],
  body: `<section><div class="wrap"><p class="mail"><a href="mailto:${SITE.email}?subject=Dynalite%20project%20enquiry">${SITE.email}</a></p><p>${SITE.legalName}<br>${SITE.office}<br>${SITE.locality}, Sweden</p><h2>What to include</h2><ul class="ticks"><li>Type and size of building, and where it is.</li><li>New installation, extension, upgrade or fault finding.</li><li>Number of areas, DALI lines or DMX universes, if known.</li><li>Drawings or an existing job file, if you have them.</li><li>Your timeline.</li></ul><p>We reply by email with questions or a proposed scope.</p><p class="notice">Dynalite Consulting is an independent consultancy. It has installed Philips Dynalite since 2010 and is fully certified. It is not an official Signify partner. Dynalite is a trademark of Signify.</p></div></section>`,
});

// ---------- 404 (noindex)
add({
  path: "/404.html",
  file: "404.html",
  title: "Page not found | Dynalite Consulting",
  desc: "The page you requested could not be found.",
  h1: "Page not found",
  lead: "That page does not exist. Try the links below.",
  noindex: true,
  body: `<section><div class="wrap"><p><a href="/">Home</a> · <a href="/services/">Services</a> · <a href="/faq/">FAQ</a> · <a href="/contact/">Contact</a></p></div></section>`,
});

for (const p of pages) {
  const file = p.file ? join(OUT, p.file) : join(OUT, p.path, "index.html");
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, page(p));
}

// ---------- Assets
for (const f of existsSync(ASSETS) ? readdirSync(ASSETS) : []) copyFileSync(join(ASSETS, f), join(OUT, f));

// ---------- sitemap, robots, llms, manifest, headers
const indexed = pages.filter((p) => !p.noindex);
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed
    .map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${SITE.lastmod}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);

writeFileSync(
  join(OUT, "robots.txt"),
  `# Answer-engine and search crawlers are allowed by the default group.\n# A named group is only needed when that bot's rule differs.\nUser-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`
);

const pageMd = (p) => {
  const lines = [`# ${p.h1 || p.title}`, "", `> ${p.desc}`, ""];
  if (p.path === "/") {
    lines.push("Dynalite Consulting designs, programs, commissions and supports Signify Dynalite systems for villas, hotels, offices and larger buildings. We started installing Philips Dynalite in 2010. We are fully certified. " + SITE.person + " was the first fully certified entity in Sweden. The scope is written first. The owner keeps the job file.", "");
    lines.push("Exempelvilla Klippudden is the System Builder example. The homepage clip shows the saved job: eight devices on the floor plan, then the areas. Dimming is a DDBC320-DALI. Heater, tumble dryer and washing machine are on/off channels on a DDRC420FR. Motion is DUS360CS-D in the entry, hall and WC, and DUS804CS-UP in the laundry and garage. The gateway is a PDDEG-S.", "");
    lines.push(...SERVICES.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.short}`));
  }
  const svc = SERVICES.find((s) => p.path === `/services/${s.slug}/`);
  if (svc) {
    lines.push(svc.body, "", ...svc.points.map((x) => `- ${x}`), "");
    for (const id of SERVICE_FAQ[svc.slug] || []) {
      const f = faqById[id];
      if (f) lines.push(`## ${f.q}`, "", f.a, "");
    }
  }
  if (p.path === "/services/") {
    lines.push("We started installing Philips Dynalite in 2010. We are fully certified. " + SITE.person + " was the first fully certified entity in Sweden.", "");
    for (const s of SERVICES) lines.push(`## ${s.name}`, "", s.body, "", ...s.points.map((x) => `- ${x}`), "");
  }
  if (p.path === "/faq/") {
    for (const f of FAQS) lines.push(`## ${f.q}`, "", f.a, ...(f.list || []).map((item) => `- ${item}`), "");
  }
  if (p.path === "/glossary/") {
    for (const t of TERMS) lines.push(`## ${t.name}`, "", t.a, "");
  }
  if (p.path === "/about/") {
    const cert = faqById.certificates;
    lines.push(
      `${SITE.name} is run by ${SITE.legalName}. ${SITE.office}, ${SITE.locality}, Sweden. The work is led by ${SITE.person}.`,
      "",
      cert.a,
      "",
      ...(cert.list || []).map((item) => `- ${item}`),
      "",
      "The consultancy is independent. It is not affiliated with or endorsed by Signify, and this site does not sell Dynalite products.",
      ""
    );
  }
  if (p.path === "/contact/" || p.path === "/privacy/") {
    lines.push(
      `Email ${SITE.email}. We started installing Philips Dynalite in 2010. We are fully certified. ${SITE.person} was the first fully certified entity in Sweden. The direct number is not published. After the email is read, we send the number back, because the phone line is under a high load.`,
      ""
    );
  }
  if (p.path === "/privacy/" || p.path === "/tos/") {
    lines.push(`Company privacy policy: https://linespotting.com/privacy-policy/`, "");
  }
  if (p.path === "/tos/") {
    lines.push(
      "An email is not a contract. A project starts only when the scope is agreed in writing. This site does not sell Dynalite products.",
      ""
    );
  }
  lines.push(`Contact: ${SITE.email}`, `Updated: ${SITE.lastmod}`, `Canonical: ${abs(p.path)}`, "");
  return lines.join("\n");
};

for (const p of indexed) {
  const href = mdHref(p.path);
  const file = join(OUT, href.replace(/^\//, ""));
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, pageMd(p));
}

const linkLine = (name, path, note) => `- [${name}](${mdHref(path)}): ${note}`;
writeFileSync(
  join(OUT, "llms.txt"),
  `# ${SITE.name}

> Fully certified Signify Dynalite lighting control consultancy. Installing Philips Dynalite since 2010. ${SITE.person} was the first fully certified entity in Sweden. ${SITE.legalName}, ${SITE.office}, ${SITE.locality}, Sweden. Not an official Signify partner. Dynalite, Signify and Philips are trademarks of their owners.

Base URL: ${SITE.url}/

Contact: ${SITE.email}. The direct number is not published. It is sent by email after a note is read, because the phone line is under a high load.

### Names
Philips Lighting acquired Dynalite in 2009. Philips Lighting N.V. became Signify N.V. on 16 May 2018. The product brand became Signify Dynalite on 17 February 2026. Before that date it was Philips Dynalite.

## Pages
${linkLine("Home", "/", "What the consultancy does and how a project runs.")}
${linkLine("Services", "/services/", "Six Dynalite services, each with its own page.")}
${SERVICES.map((s) => `- [${s.name}](${mdHref(`/services/${s.slug}/`)}): ${s.short}`).join("\n")}
${linkLine("About", "/about/", "Who runs the consultancy. Fully certified, with the certificate names.")}
${linkLine("FAQ", "/faq/", "Direct answers on Dynalite, DALI, DyNet, scenes, commissioning and job files.")}
${linkLine("Glossary", "/glossary/", "One-sentence definitions of DyNet, DALI, preset, area, channel, job file and System Builder.")}
${linkLine("Contact", "/contact/", "How to start a project by email.")}
${linkLine("Terms", "/tos/", "An email is not a contract. Scope is agreed in writing.")}
${linkLine("Privacy", "/privacy/", "This site stores no form messages. Company policy is on linespotting.com.")}

## Full text
- [Services, glossary and answers](/llms-full.txt): The same copy in one Markdown file.
`
);
const faqMd = FAQS.map((f) => `## ${f.q}\n\n${f.a}\n${f.list?.length ? f.list.map((item) => `- ${item}`).join("\n") + "\n" : ""}`).join("\n");
writeFileSync(
  join(OUT, "llms-full.txt"),
  `# ${SITE.name}

> Independent Signify Dynalite lighting control consultancy. ${SITE.legalName}, ${SITE.office}, ${SITE.locality}, Sweden. Contact: ${SITE.email}. Not an official Signify partner. Updated ${SITE.lastmod}.

## Services

${SERVICES.map((s) => `## ${s.name}\n\n${s.body}\n\n${s.points.map((p) => `- ${p}`).join("\n")}\n`).join("\n")}
## Glossary

${TERMS.map((t) => `## ${t.name}\n\n${t.a}\n`).join("\n")}
## Answers

${faqMd}`
);

writeFileSync(
  join(OUT, "popup.js"),
  `(function(){
  var key="dynalite-contact-popup";
  var box=document.getElementById("contact-popup");
  if(!box) return;
  try{ if(sessionStorage.getItem(key)==="1") return; }catch(e){}
  function shut(ev){
    if(ev){ ev.preventDefault(); ev.stopPropagation(); }
    try{sessionStorage.setItem(key,"1");}catch(e){}
    box.hidden=true;
    document.body.style.overflow="";
  }
  box.addEventListener("click",function(ev){ if(ev.target===box) shut(ev); });
  box.querySelectorAll("[data-close]").forEach(function(el){ el.addEventListener("click",function(ev){ shut(ev); }); });
  document.addEventListener("keydown",function(ev){ if(ev.key==="Escape"&&!box.hidden) shut(ev); });
  setTimeout(function(){ box.hidden=false; document.body.style.overflow="hidden"; var x=box.querySelector("[data-close]"); if(x) x.focus(); }, 800);
})();
`
);

writeFileSync(
  join(OUT, "site.webmanifest"),
  JSON.stringify({ name: SITE.name, short_name: "Dynalite", start_url: "/", display: "browser", background_color: "#0a1f3d", theme_color: "#0a1f3d", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] })
);

writeFileSync(
  join(OUT, "_headers"),
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'
  Strict-Transport-Security: max-age=31536000
/*.png
  Cache-Control: public, max-age=604800
/hero.mp4
  Content-Type: video/mp4
  Cache-Control: public, max-age=604800
/hero-poster.jpg
  Cache-Control: public, max-age=604800
/demo.mp4
  Content-Type: video/mp4
  Cache-Control: public, max-age=604800
/demo-poster.jpg
  Cache-Control: public, max-age=604800
/favicon.ico
  Cache-Control: public, max-age=604800
/llms.txt
  Content-Type: text/markdown; charset=utf-8
/llms-full.txt
  Content-Type: text/markdown; charset=utf-8
/*.md
  Content-Type: text/markdown; charset=utf-8
/popup.js
  Content-Type: text/javascript; charset=utf-8
  Cache-Control: public, max-age=86400
`
);
console.log("built", pages.length, "pages");
