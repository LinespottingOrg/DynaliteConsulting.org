// Static site generator. No dependencies. Usage: node build.mjs  -> writes ./public
import { mkdirSync, writeFileSync, copyFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { SITE, SERVICES, FAQS } from "./src/content.mjs";

const OUT = new URL("./public/", import.meta.url).pathname;
const ASSETS = new URL("./assets/", import.meta.url).pathname;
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
.hero{background:linear-gradient(160deg,#0a1f3d 0%,#10346b 60%,#1d4ed8 140%);color:#fff;padding:4rem 0 4.5rem}
.hero .wrap{display:grid;gap:2.5rem;grid-template-columns:1.15fr .85fr;align-items:center}
.hero h1{color:#fff;font-size:clamp(2rem,4.6vw,3.2rem);line-height:1.1;margin:.2rem 0 1rem;letter-spacing:-.015em}
.hero p{color:#dbe7ff;max-width:38rem}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.78rem;font-weight:650;color:#9cc0ff;margin:0}
.btns{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.6rem}
.btn{display:inline-block;background:#fff;color:var(--navy);padding:.75rem 1.3rem;border-radius:.5rem;font-weight:650;text-decoration:none;border:2px solid #fff}
.btn:hover{background:var(--sky);color:var(--navy)}
.btn.alt{background:transparent;color:#fff;border-color:#7aa7ff}.btn.alt:hover{background:rgba(255,255,255,.1);color:#fff}
.btn.solid{background:var(--blue);border-color:var(--blue);color:#fff}.btn.solid:hover{background:var(--navy);border-color:var(--navy);color:#fff}
.hero figure{margin:0}.hero svg{width:100%;height:auto;display:block}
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
footer.site{background:var(--navy);color:#c3d5f7;padding:2.2rem 0;font-size:.95rem}
footer.site a{color:#e3edff}footer.site p{margin:.3rem 0;max-width:50rem}
footer.site .cols{display:flex;flex-wrap:wrap;gap:1rem 3rem;justify-content:space-between}
dl.facts{display:grid;grid-template-columns:max-content 1fr;gap:.4rem 1.5rem;margin:1.2rem 0}dl.facts dt{font-weight:650;color:var(--navy)}dl.facts dd{margin:0}
@media(max-width:52rem){.hero .wrap{grid-template-columns:1fr}.hero{padding:2.8rem 0 3rem}}
@media(prefers-reduced-motion:no-preference){.btn,nav a{transition:background .15s,color .15s,border-color .15s}}
.popup-back{position:fixed;inset:0;z-index:40;display:grid;place-items:end center;padding:1rem;background:rgba(10,31,61,.48)}
.popup{width:min(28rem,100%);background:#fff;color:var(--ink);border-radius:.85rem;padding:1.3rem 1.3rem 1.15rem;box-shadow:0 18px 50px rgba(10,31,61,.28)}
.popup h2{margin:.15rem 0 .45rem;font-size:1.7rem}
.popup p{margin:0 0 .7rem}
.popup .eyebrow{color:var(--blue)}
.popup-x{float:right;border:0;background:transparent;color:var(--muted);font:inherit;min-height:44px;cursor:pointer}
.popup-actions{display:flex;flex-wrap:wrap;gap:.6rem}
@media(min-width:720px){.popup-back{place-items:center}}
`.replace(/\n/g, "").trim();

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#2563eb"/><path d="M16 6.5a6.2 6.2 0 0 0-3.6 11.2c.6.5 1 1.2 1 2v.8h5.2v-.8c0-.8.4-1.5 1-2A6.2 6.2 0 0 0 16 6.5Z" fill="#fff"/><path d="M13.6 23h4.8M14.4 25.4h3.2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`;

const HERO_SVG = `<svg viewBox="0 0 480 340" role="img" aria-labelledby="hero-t hero-d"><title id="hero-t">Dynalite lighting control network diagram</title><desc id="hero-d">A network line connects a gateway, keypads, sensors and DALI load controllers, each feeding lit rooms.</desc><rect x="1" y="1" width="478" height="338" rx="16" fill="#0d2a57" stroke="#3b6fd8" stroke-opacity=".5"/><g stroke="#7aa7ff" stroke-width="2" fill="none" stroke-linecap="round"><path d="M40 90h400"/><path d="M90 90v50M200 90v50M310 90v50M410 90v50"/><path d="M90 190v40M200 190v40M310 190v40M410 190v40"/></g><g fill="#fff"><rect x="62" y="140" width="56" height="50" rx="8" fill="#1d4ed8"/><rect x="172" y="140" width="56" height="50" rx="8" fill="#1d4ed8"/><rect x="282" y="140" width="56" height="50" rx="8" fill="#1d4ed8"/><rect x="382" y="140" width="56" height="50" rx="8" fill="#1d4ed8"/></g><g fill="#fff" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" font-weight="600"><text x="90" y="170">DALI</text><text x="200" y="170">DALI</text><text x="310" y="170">DMX</text><text x="410" y="170">Keypad</text></g><g fill="#fde68a"><circle cx="90" cy="252" r="22" opacity=".95"/><circle cx="200" cy="252" r="22" opacity=".75"/><circle cx="310" cy="252" r="22" opacity=".55"/><circle cx="410" cy="252" r="22" opacity=".35"/></g><g><rect x="190" y="52" width="100" height="38" rx="8" fill="#fff"/><text x="240" y="76" fill="#0a1f3d" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle">DyNet</text></g><text x="240" y="312" fill="#c3d5f7" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle">One network. Every room recalls its own scene.</text></svg>`;

const NAV = [
  ["/", "Home"],
  ["/services/", "Services"],
  ["/about/", "About"],
  ["/faq/", "FAQ"],
  ["/contact/", "Contact"],
];

function page({ path, title, desc, h1, lead, crumbs, jsonld = [], body, hero, ogType = "website", noindex = false }) {
  const url = abs(path);
  const graph = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n");
  const nav = NAV.map(([p, l]) => `<li><a href="${p}"${p === path ? ' aria-current="page"' : ""}>${l}</a></li>`).join("");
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
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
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
<link rel="alternate" type="text/markdown" href="/llms.txt" title="llms.txt">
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
<footer class="site"><div class="wrap"><div class="cols"><div><p><strong>${SITE.name}</strong>, an independent Signify Dynalite consultancy run by ${SITE.legalName}, ${SITE.locality}, Sweden.</p><p>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p></div><div><p><a href="/services/">Services</a> · <a href="/about/">About</a> · <a href="/faq/">FAQ</a> · <a href="/contact/">Contact</a></p><p><a href="/llms.txt">llms.txt</a> · <a href="/sitemap.xml">Sitemap</a></p></div></div><p class="notice" style="border-color:#3b5a96;color:#c3d5f7">Dynalite, Signify and Philips are trademarks of their respective owners. ${SITE.name} is an independent consultancy and is not affiliated with, endorsed by or certified by Signify. The direct number is not listed. It is sent back by email after you write, because the phone line is under a high load.</p><p>&copy; 2026 ${SITE.legalName}</p></div></footer>
${
  path === "/contact/" || path === "/404.html"
    ? ""
    : `<div class="popup-back" id="contact-popup" hidden>
<div class="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
<button class="popup-x" type="button" data-close>Close</button>
<p class="eyebrow">World-leading consulting</p>
<h2 id="popup-title">Contact us now</h2>
<p>Dynalite programming for luxury villas, hotels and larger buildings. Fifteen years of software, applied to houses that have to feel finished after dark.</p>
<p class="notice">Write first. The direct number is sent back by email. The phone line is under a high load.</p>
<div class="popup-actions"><a class="btn solid" href="/contact/">Contact us now</a><button class="btn alt" type="button" data-close style="color:var(--navy);border-color:var(--line)">Not now</button></div>
</div></div>
<script>
(function(){
  var key="dynalite-contact-popup";
  var box=document.getElementById("contact-popup");
  if(!box) return;
  try{ if(sessionStorage.getItem(key)==="1") return; }catch(e){}
  function shut(){ try{sessionStorage.setItem(key,"1");}catch(e){} box.hidden=true; document.body.style.overflow=""; }
  box.addEventListener("click",function(ev){ if(ev.target===box) shut(); });
  box.querySelectorAll("[data-close]").forEach(function(el){ el.addEventListener("click",shut); });
  document.addEventListener("keydown",function(ev){ if(ev.key==="Escape"&&!box.hidden) shut(); });
  setTimeout(function(){ box.hidden=false; document.body.style.overflow="hidden"; var x=box.querySelector("[data-close]"); if(x) x.focus(); }, 800);
})();
</script>`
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

const orgLd = {
  "@type": ["ProfessionalService", "Organization"],
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: abs("/"),
  logo: abs("/icon-512.png"),
  image: abs("/og-image.png"),
  description:
    "Independent consultancy for Signify Dynalite lighting control: system design, programming, commissioning, integration, upgrades and support.",
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: SITE.locality, addressCountry: SITE.country },
  areaServed: [{ "@type": "Place", name: "Sweden" }, { "@type": "Place", name: "Europe" }],
  knowsAbout: ["Signify Dynalite", "Lighting control", "DALI", "DMX", "DyNet", "System Builder", "Lighting commissioning", "Building automation integration"],
  founder: { "@type": "Person", name: SITE.person, sameAs: [SITE.linkedin] },
  sameAs: [SITE.linkedin],
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: SITE.email, availableLanguage: ["English", "Swedish"] },
};
const siteLd = { "@type": "WebSite", "@id": SITE_ID, url: abs("/"), name: SITE.name, inLanguage: "en", publisher: { "@id": ORG_ID } };

const pages = [];
const add = (p) => pages.push(p);

// ---------- Home
const homeFaq = FAQS.slice(0, 3);
add({
  path: "/",
  title: "Dynalite Consulting | Signify Dynalite design, programming & commissioning",
  desc: "Independent Signify Dynalite consultant in Stockholm: lighting control system design, programming, DALI and DMX commissioning, integration, upgrades and support.",
  jsonld: [{ "@context": "https://schema.org", "@graph": [orgLd, siteLd, { "@type": "WebPage", "@id": abs("/#webpage"), url: abs("/"), name: "Dynalite Consulting", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID }, inLanguage: "en" }] }],
  hero: `<section class="hero"><div class="wrap"><div><p class="eyebrow">Signify Dynalite consultancy</p><h1>Lighting control that works the first time and the thousandth.</h1><p>We design, program, commission and support Dynalite systems for villas, hotels, offices and larger buildings. Clear scope, tidy job files and a documented handover.</p><div class="btns"><a class="btn" href="/contact/">Start a project</a><a class="btn alt" href="/services/">See services</a></div></div><figure>${HERO_SVG}</figure></div></section>`,
  body: `<section><div class="wrap"><h2>What we do</h2><p class="lead">Dynalite expertise across the whole life of an installation, from the first drawing to the next upgrade.</p><div class="grid">${SERVICES.map(
    (s) => `<article class="card"><h3><a href="/services/#${s.slug}">${esc(s.name)}</a></h3><p>${esc(s.short)}</p></article>`
  ).join("")}</div></div></section>
<section class="tint"><div class="wrap"><h2>How a project runs</h2><ol class="steps"><li><h3>Brief</h3><p>You describe the building, the drawings and the timeline by email.</p></li><li><h3>Design</h3><p>We agree areas, channels, DALI and DMX lines and scene concepts in writing.</p></li><li><h3>Program</h3><p>Presets, schedules and keypad logic are built and checked before site work.</p></li><li><h3>Commission</h3><p>On-site addressing, testing and fixes, then handover of the job file and scene card.</p></li></ol></div></section>
<section><div class="wrap"><h2>Quick answers</h2>${homeFaq
    .map((f) => `<details><summary>${esc(f.q)}</summary><div class="ans"><p>${esc(f.a)}</p></div></details>`)
    .join("")}<p><a href="/faq/">All frequently asked questions</a></p></div></section>
<section class="tint"><div class="wrap"><h2>Talk to us about your Dynalite system</h2><p class="lead">Email a short description of the building and what you need.</p><p><a class="btn solid" href="mailto:${SITE.email}?subject=Dynalite%20project%20enquiry">Email ${SITE.email}</a></p><p class="notice">Dynalite Consulting is an independent consultancy, not an official Signify partner. Dynalite is a trademark of Signify.</p></div></section>`,
});

// ---------- Services
const svcLd = SERVICES.map((s) => ({
  "@type": "Service",
  "@id": abs(`/services/#${s.slug}`),
  name: s.name,
  description: s.body,
  serviceType: s.name,
  provider: { "@id": ORG_ID },
  areaServed: ["Sweden", "Europe"],
  url: abs(`/services/#${s.slug}`),
}));
add({
  path: "/services/",
  title: "Dynalite Services | Design, Programming, Commissioning, Support",
  desc: "Signify Dynalite services: system design, programming and scene design, commissioning, integration with blinds, HVAC and AV, upgrades, and remote or on-site support.",
  h1: "Dynalite services",
  lead: "Design, programming, commissioning, integration, upgrades and support for Signify Dynalite lighting control.",
  crumbs: [[null, "Services"]],
  jsonld: [
    { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": abs("/services/#webpage"), url: abs("/services/"), name: "Dynalite services", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } }, ...svcLd] },
    crumbLd([["/", "Home"], ["/services/", "Services"]]),
  ],
  body: `<section><div class="wrap">${SERVICES.map(
    (s) => `<article class="svc" id="${s.slug}"><h2>${esc(s.name)}</h2><p>${esc(s.body)}</p><ul class="ticks">${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></article>`
  ).join("")}<p><a class="btn solid" href="/contact/">Discuss your project</a></p></div></section>`,
});

// ---------- About
add({
  path: "/about/",
  title: "About Dynalite Consulting | Independent Dynalite Consultant, Stockholm",
  desc: "Dynalite Consulting is an independent Signify Dynalite consultancy run by LineSpotting AB in Stockholm, led by software engineer David Radszuweit.",
  h1: "About Dynalite Consulting",
  lead: "An independent consultancy focused on one thing: Dynalite lighting control that behaves predictably.",
  crumbs: [[null, "About"]],
  jsonld: [
    { "@context": "https://schema.org", "@graph": [{ "@type": "AboutPage", "@id": abs("/about/#webpage"), url: abs("/about/"), name: "About Dynalite Consulting", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } }, { "@type": "Person", "@id": abs("/about/#david"), name: SITE.person, jobTitle: "Dynalite consultant", worksFor: { "@id": ORG_ID }, sameAs: [SITE.linkedin] }] },
    crumbLd([["/", "Home"], ["/about/", "About"]]),
  ],
  body: `<section><div class="wrap"><h2>Who we are</h2><p>Dynalite Consulting is run by ${SITE.legalName} in ${SITE.locality}, Sweden. The work is led by ${SITE.person}, a software engineer who applies a programmer's discipline to lighting control: clear structure, documented changes and systems that do what they say.</p><p>We work with owners, architects, lighting designers, electrical contractors and integrators who need a Dynalite specialist for a project, a rescue or ongoing support.</p><h2>How we work</h2><ul class="ticks"><li>Written scope before work starts, in plain language.</li><li>Predictable behaviour: keypads win over sensors, large rooms fade together, night paths light only what they should.</li><li>The owner gets the final job file and a one-page scene card.</li><li>Every change after handover is logged.</li></ul><dl class="facts"><dt>Base</dt><dd>${SITE.locality}, Sweden</dd><dt>Company</dt><dd>${SITE.legalName}</dd><dt>System</dt><dd>Signify Dynalite (DyNet, DALI, DMX)</dd><dt>Languages</dt><dd>English, Swedish</dd><dt>Contact</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></dl><p class="notice"><strong>Independent:</strong> Dynalite Consulting is not an official Signify partner and holds no Signify certification claim on this site. Dynalite, Signify and Philips are trademarks of their respective owners.</p><p><a href="${SITE.linkedin}" rel="me noopener">${SITE.person} on LinkedIn</a></p></div></section>`,
});

// ---------- FAQ
add({
  path: "/faq/",
  title: "Dynalite FAQ | Scenes, DALI, Commissioning, System Builder",
  desc: "Plain answers about Signify Dynalite: what it is, DALI and DMX, scenes and presets, commissioning, System Builder, integration, upgrades and job files.",
  h1: "Dynalite frequently asked questions",
  lead: "Short, direct answers about Signify Dynalite lighting control and how a project works.",
  crumbs: [[null, "FAQ"]],
  jsonld: [
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": abs("/faq/#faq"), url: abs("/faq/"), mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    crumbLd([["/", "Home"], ["/faq/", "FAQ"]]),
  ],
  body: `<section><div class="wrap">${FAQS.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><h2 style="font-size:1.05rem;margin:0;color:inherit">${esc(f.q)}</h2></summary><div class="ans"><p>${esc(f.a)}</p></div></details>`).join("")}<p style="margin-top:2rem">Still have a question? <a href="mailto:${SITE.email}">${SITE.email}</a></p></div></section>`,
});

// ---------- Contact
add({
  path: "/contact/",
  title: "Contact Dynalite Consulting | Request a Dynalite Quote",
  desc: "Contact Dynalite Consulting by email to discuss Signify Dynalite design, programming, commissioning or support. Based in Stockholm, Sweden.",
  h1: "Contact",
  lead: "Email is the way in. The direct number is not listed. After we read the note, we send it back by email. The phone line is under a high load, so that reply is the filter.",
  crumbs: [[null, "Contact"]],
  jsonld: [
    { "@context": "https://schema.org", "@type": "ContactPage", "@id": abs("/contact/#webpage"), url: abs("/contact/"), name: "Contact Dynalite Consulting", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } },
    crumbLd([["/", "Home"], ["/contact/", "Contact"]]),
  ],
  body: `<section><div class="wrap"><p class="mail"><a href="mailto:${SITE.email}?subject=Dynalite%20project%20enquiry">${SITE.email}</a></p><p>${SITE.legalName}, ${SITE.locality}, Sweden</p><h2>What to include</h2><ul class="ticks"><li>Type and size of building, and where it is.</li><li>New installation, extension, upgrade or fault finding.</li><li>Number of areas, DALI lines or DMX universes, if known.</li><li>Drawings or an existing job file, if you have them.</li><li>Your timeline.</li></ul><p>We reply by email with questions or a proposed scope.</p><p class="notice">Dynalite Consulting is an independent consultancy, not an official Signify partner. Dynalite is a trademark of Signify.</p></div></section>`,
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
    .map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${SITE.lastmod}</lastmod><changefreq>monthly</changefreq><priority>${p.path === "/" ? "1.0" : "0.8"}</priority></url>`)
    .join("\n")}\n</urlset>\n`
);

const bots = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Amazonbot", "CCBot", "cohere-ai", "Meta-ExternalAgent", "MistralAI-User", "DuckAssistBot", "xAI-Bot", "GrokBot", "Bingbot", "Googlebot"];
writeFileSync(
  join(OUT, "robots.txt"),
  `# Dynalite Consulting: all crawlers, including AI search and answer engines, are welcome.\nUser-agent: *\nAllow: /\n\n${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}\nSitemap: ${abs("/sitemap.xml")}\n`
);

const faqMd = FAQS.map((f) => `### ${f.q}\n${f.a}\n`).join("\n");
writeFileSync(
  join(OUT, "llms.txt"),
  `# ${SITE.name}

> Independent Signify Dynalite lighting control consultancy in Stockholm, Sweden, run by ${SITE.legalName}. Services: system design, programming and scene design, DALI and DMX commissioning, integration with blinds, HVAC, AV and security, upgrades and job recovery, and remote or on-site support. Not an official Signify partner; Dynalite is a trademark of Signify.

Contact: ${SITE.email}

## Pages
- [Home](${abs("/")}): Overview of the consultancy and how a project runs.
- [Services](${abs("/services/")}): Six Dynalite services with details.
- [About](${abs("/about/")}): Who runs the consultancy and how we work.
- [FAQ](${abs("/faq/")}): Direct answers about Dynalite, DALI, scenes, commissioning and job files.
- [Contact](${abs("/contact/")}): How to start a project.

## Optional
- [Full text for LLMs](${abs("/llms-full.txt")}): Services and FAQ as plain Markdown.
- [Sitemap](${abs("/sitemap.xml")})
`
);
writeFileSync(
  join(OUT, "llms-full.txt"),
  `# ${SITE.name}\n\n> Independent Signify Dynalite lighting control consultancy in Stockholm, Sweden (${SITE.legalName}). Contact: ${SITE.email}. Not an official Signify partner. Dynalite, Signify and Philips are trademarks of their respective owners.\n\n## Services\n\n${SERVICES.map((s) => `### ${s.name}\n${s.body}\n\n${s.points.map((p) => `- ${p}`).join("\n")}\n`).join("\n")}\n## Frequently asked questions\n\n${faqMd}`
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
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'none'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'
  Strict-Transport-Security: max-age=31536000
/*.png
  Cache-Control: public, max-age=604800
/favicon.ico
  Cache-Control: public, max-age=604800
/llms.txt
  Content-Type: text/plain; charset=utf-8
/llms-full.txt
  Content-Type: text/plain; charset=utf-8
`
);
console.log("built", pages.length, "pages");
