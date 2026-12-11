#!/usr/bin/env node
/**
 * build.js — Pre-render every route of the SPA to a static HTML file so the
 * site works without JS and is indexable by search engines.
 *
 * For each clean URL in the routes list:
 *   1. Create a fresh jsdom from index.html, with runScripts enabled.
 *   2. Point its history at the target path so app.js's router renders it.
 *   3. Capture the resulting documentElement.outerHTML and write it to dist/.
 *   4. Inject per-page <title>, meta description, canonical and Open Graph tags.
 *
 * Also writes sitemap.xml and robots.txt.
 */

const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const SITE = process.env.SITE_URL || 'https://callcenternet.vercel.app';

function rimraf(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}
function cp(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}
function cpDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isDirectory()) cpDir(s, d);
    else cp(s, d);
  }
}
function writeFile(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

// ---- Load data.js to enumerate every service/industry/brand/post ----
const dataSrc = fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8');
const sandbox = { window: {} };
new Function('window', dataSrc)(sandbox.window);
const D = sandbox.window.CC;
const slug = (s) => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---- Build the route list ----
const staticRoutes = [
  { path: '/', title: 'CallConnect.Net | Outsourced Call Center & AI Agent Services', desc: 'CallConnect.Net runs outsourced call center, AI and back office programs for growing businesses. Official Call Partner of Xovra.ai.' },
  { path: '/services', title: 'Call Center & Contact Center Services — CallConnect.Net', desc: 'Inbound support, outbound sales, AI agents and back office work handled by trained agents and built around your business.' },
  { path: '/industries', title: 'Industries We Serve — CallConnect.Net', desc: 'Agents trained for your industry, its rules and its customers.' },
  { path: '/house-brands', title: 'Our House Brands — Healthnet360, StudentCarta, 911BusinessLoans', desc: 'Built-in demand in healthcare, education and small business funding — handled by CallConnect.Net agents.' },
  { path: '/xovra-ai', title: 'Official Call Partner of Xovra.ai — CallConnect.Net', desc: 'Autonomous AI agents and live call center agents on one program: AI speed and human judgment, together.' },
  { path: '/how-it-works', title: 'How It Works — CallConnect.Net', desc: 'A simple, free process to design a call center program that fits your business.' },
  { path: '/why-callconnect', title: 'Why CallConnect.Net?', desc: 'A dedicated team built around your program with clear pricing and results you can see.' },
  { path: '/costs', title: 'Call Center Costs & Pricing Models — CallConnect.Net', desc: 'What drives call center pricing, which model fits which program, and what to look for in a quote.' },
  { path: '/faqs', title: 'Frequently Asked Questions — CallConnect.Net', desc: 'Everything you need to know about finding a call center through CallConnect.Net.' },
  { path: '/about', title: 'About CallConnect.Net', desc: 'Call center, AI and back office services that make every customer conversation count.' },
  { path: '/expertise', title: 'Our Team & Expertise — CallConnect.Net', desc: 'Seasoned call center professionals with proven expertise in financing, lending, energy, healthcare and education.' },
  { path: '/blog', title: 'The CallConnect Blog', desc: 'Practical advice on outsourcing, AI, customer experience and pricing.' },
  { path: '/get-matched', title: 'Get a Free Consultation and Quote — CallConnect.Net', desc: 'Tell us what you need. We design your program and send a clear, all-in quote. Free, with no obligation.' },
  { path: '/partners', title: 'New Partner Enquiry — CallConnect.Net', desc: 'Run a call center? Tell us about your center and the programs you run best.' },
  { path: '/careers', title: 'Careers & Job Information — CallConnect.Net', desc: 'Interested in working on customer support, sales or AI programs?' },
  { path: '/contact', title: 'Contact CallConnect.Net', desc: 'Questions about finding a call center, our house brands or partnering with us? Send us a message.' },
  { path: '/privacy', title: 'Privacy Policy — CallConnect.Net', desc: 'How CallConnect.Net collects, uses and protects your information.' },
  { path: '/terms', title: 'Terms of Use — CallConnect.Net', desc: 'The terms that apply when you use this website.' },
  { path: '/cookies', title: 'Cookie Policy — CallConnect.Net', desc: 'What we store on your device, and how to manage it.' },
];

const detailRoutes = [];
D.services.forEach((g) =>
  g.items.forEach(([n, d]) => detailRoutes.push({
    path: `/services/${slug(n)}`,
    title: `${n} Services — CallConnect.Net`,
    desc: d,
  }))
);
D.industries.forEach((g) =>
  g.items.forEach(([n, d]) => detailRoutes.push({
    path: `/industries/${slug(n)}`,
    title: `${n} Call Centers — CallConnect.Net`,
    desc: d,
  }))
);
D.brands.forEach((b) =>
  detailRoutes.push({
    path: `/house-brands/${b.id}`,
    title: `${b.n} — ${b.tag}`,
    desc: b.desc,
  })
);
D.posts.forEach((p) =>
  detailRoutes.push({
    path: `/blog/${p.s}`,
    title: `${p.t} — CallConnect Blog`,
    desc: p.x,
    kind: 'article',
  })
);

const routes = [...staticRoutes, ...detailRoutes];

// ---- Prepare dist/ ----
rimraf(OUT);
fs.mkdirSync(OUT, { recursive: true });
cp(path.join(ROOT, 'index.html'), path.join(OUT, 'index.shell.html'));
cp(path.join(ROOT, 'data.js'), path.join(OUT, 'data.js'));
cp(path.join(ROOT, 'app.js'), path.join(OUT, 'app.js'));
cpDir(path.join(ROOT, 'img'), path.join(OUT, 'img'));
if (fs.existsSync(path.join(ROOT, 'api'))) cpDir(path.join(ROOT, 'api'), path.join(OUT, 'api'));

const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');

// ---- Render each route ----
async function renderOne(route) {
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('error', (e) => { /* swallow network/resource errors under jsdom */ });
  virtualConsole.on('jsdomError', (e) => { /* ignore missing fonts etc */ });
  const dom = new JSDOM(indexHtml, {
    url: SITE + route.path,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole,
  });
  const { window } = dom;

  // Stub away requests that jsdom can't resolve from local build
  window.fetch = async () => ({ ok: true, json: async () => ({}), text: async () => '' });
  window.scrollTo = () => {};

  // Execute data.js then app.js in the jsdom window — app.js reads
  // location.pathname via pathToHash() to pick the current route.
  window.eval(dataSrc);
  window.eval(appJs);

  // Give any deferred microtasks a tick
  await new Promise((r) => setTimeout(r, 30));

  const doc = window.document;
  // Set per-page title + meta
  doc.title = route.title;
  const upsert = (sel, build) => {
    let el = doc.querySelector(sel);
    if (!el) { el = build(); doc.head.appendChild(el); }
    return el;
  };
  const metaName = (name, content) => {
    const el = upsert(`meta[name="${name}"]`, () => {
      const m = doc.createElement('meta'); m.setAttribute('name', name); return m;
    });
    el.setAttribute('content', content);
  };
  const metaProp = (property, content) => {
    const el = upsert(`meta[property="${property}"]`, () => {
      const m = doc.createElement('meta'); m.setAttribute('property', property); return m;
    });
    el.setAttribute('content', content);
  };
  metaName('description', route.desc);
  metaProp('og:title', route.title);
  metaProp('og:description', route.desc);
  metaProp('og:type', route.kind === 'article' ? 'article' : 'website');
  metaProp('og:url', SITE + route.path);
  metaProp('og:image', SITE + '/img/hero.jpg');
  metaProp('og:site_name', 'CallConnect.Net');
  metaName('twitter:card', 'summary_large_image');
  metaName('twitter:title', route.title);
  metaName('twitter:description', route.desc);
  metaName('twitter:image', SITE + '/img/hero.jpg');

  const canonical = upsert('link[rel="canonical"]', () => {
    const l = doc.createElement('link'); l.setAttribute('rel', 'canonical'); return l;
  });
  canonical.setAttribute('href', SITE + route.path);

  doc.querySelectorAll('#ccBar').forEach((n) => n.remove());
  const out = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;

  const outFile =
    route.path === '/'
      ? path.join(OUT, 'index.html')
      : path.join(OUT, route.path.replace(/^\//, '') + '.html');
  writeFile(outFile, out);
  dom.window.close();
}

(async () => {
  for (const r of routes) {
    try {
      await renderOne(r);
    } catch (e) {
      console.error('FAILED', r.path, e.message);
      process.exit(1);
    }
  }
  console.log(`Pre-rendered ${routes.length} routes`);

  // sitemap.xml
  const urls = routes
    .map(
      (r) =>
        `  <url><loc>${SITE}${r.path}</loc><changefreq>monthly</changefreq><priority>${r.path === '/' ? '1.0' : '0.7'}</priority></url>`
    )
    .join('\n');
  writeFile(
    path.join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );

  // robots.txt
  writeFile(
    path.join(OUT, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
  );

  // 404 page — Vercel serves this for any unknown clean URL
  await renderOne({ path: '/404', title: 'Page not found — CallConnect.Net', desc: 'The page you asked for doesn’t exist. Try the menu, search, or return home.' });

  // Copy favicon assets if present at project root
  for (const f of ['favicon.svg', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png']) {
    const src = path.join(ROOT, f);
    if (fs.existsSync(src)) cp(src, path.join(OUT, f));
  }

  // Remove the raw shell we copied — pre-rendered index.html took its place
  const shell = path.join(OUT, 'index.shell.html');
  if (fs.existsSync(shell)) fs.unlinkSync(shell);

  console.log('Build complete:', OUT);
})();
