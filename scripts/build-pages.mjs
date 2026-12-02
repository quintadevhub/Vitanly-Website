// Runs after `vite build`. Gives every page its own HTML file with the right
// title, description and canonical address (for Google and link previews),
// then writes sitemap.xml and robots.txt.
//
// When the new domain is live, change SITE_URL below (or set the SITE_URL
// environment variable in Vercel) and redeploy.
import { readFileSync, writeFileSync } from "node:fs";

const SITE_URL = (
  process.env.SITE_URL || "https://vitanly.in"
).replace(/\/+$/, "");
// index.html is written with this address; it is swapped for SITE_URL
const TEMPLATE_URL = "https://vitanly.in";

// index: false keeps a page out of search results and the sitemap
const pages = {
  "/": {
    title: "VITANLY | Personalised Nutrition & Diet Plans",
    description:
      "Discover personalised diet plans for healthy weight loss, weight gain and better everyday nutrition with VITANLY. Life, Well Nourished.",
  },
  "/programs": {
    title: "Programs & Plans | VITANLY",
    description:
      "Compare VITANLY nutrition programs and plans, built around your goals, food preferences and daily routine.",
  },
  "/weight-loss": {
    title: "Healthy Weight Loss | VITANLY",
    description:
      "Lose weight with a personalised, home-food diet plan: no crash diets, no supplements, just steady progress you can keep.",
  },
  "/weight-gain": {
    title: "Healthy Weight Gain | VITANLY",
    description:
      "Gain weight the healthy way with balanced, personalised meal plans that build strength and energy.",
  },
  "/healthy-lifestyle": {
    title: "Healthy Lifestyle | VITANLY",
    description:
      "Build better everyday eating habits with personalised nutrition guidance from VITANLY.",
  },
  "/philosophy": {
    title: "Our Philosophy | VITANLY",
    description:
      "Real food, realistic habits and care for the whole person: the ideas behind every VITANLY plan.",
  },
  "/about": {
    title: "About | VITANLY",
    description:
      "Learn about VITANLY, a QuintaDev venture, what we believe and the meaning behind our name.",
  },
  "/contact": {
    title: "Contact | VITANLY",
    description:
      "Get in touch with VITANLY or request your personalised diet plan.",
  },
  "/how-it-works": {
    title: "How It Works | VITANLY",
    description:
      "From health assessment to your personalised plan and ongoing support: see how VITANLY works, step by step.",
  },
  "/guides": {
    title: "Nutrition Guides | VITANLY",
    description:
      "Practical nutrition guides for healthier everyday eating from VITANLY.",
  },
  "/resources": {
    title: "Resources | VITANLY",
    description: "Helpful resources for healthier eating and living from VITANLY.",
  },
  "/faq": {
    title: "FAQ | VITANLY",
    description:
      "Answers to common questions about VITANLY diet plans, pricing, support and how to get started.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | VITANLY",
    description: "How VITANLY collects, uses and protects your information.",
  },
  "/terms": {
    title: "Terms & Conditions | VITANLY",
    description: "The terms that apply when you use VITANLY and its services.",
  },
  "/login": { title: "Login | VITANLY", index: false },
  "/signup": { title: "Create Account | VITANLY", index: false },
  "/reset-password": { title: "Reset Password | VITANLY", index: false },
  "/health-assessment": { title: "Health Assessment | VITANLY", index: false },
  "/dashboard": { title: "Dashboard | VITANLY", index: false },
  "/admin": { title: "Admin | VITANLY", index: false },
};

// Safety check: every route in the app must be listed above, otherwise a
// direct link to it would show the 404 page.
const appRoutes = [
  ...readFileSync("src/App.tsx", "utf8").matchAll(/path="([^"]+)"/g),
].map((m) => m[1]);
const missing = appRoutes.filter((r) => r !== "*" && !pages[r]);
if (missing.length) {
  console.error("build-pages: add these routes to scripts/build-pages.mjs:", missing);
  process.exit(1);
}

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const template = readFileSync("dist/index.html", "utf8").replaceAll(TEMPLATE_URL, SITE_URL);

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    console.error("build-pages: tag not found in index.html:", pattern);
    process.exit(1);
  }
  return html.replace(pattern, () => replacement);
}

function render(path, { title, description, index = true }) {
  const url = SITE_URL + (path === "/" ? "/" : path);
  const desc = description ?? pages["/"].description;
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${index ? "index, follow" : "noindex, follow"}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(desc)}" />`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(desc)}" />`);
  return html;
}

for (const [path, meta] of Object.entries(pages)) {
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  writeFileSync(file, render(path, meta));
}

// Unknown addresses: Vercel serves this with a real 404 status, and the app
// shows its "page not found" screen.
writeFileSync(
  "dist/404.html",
  render("/404", { title: "Page Not Found | VITANLY", index: false }).replace(
    /\s*<link rel="canonical" href="[^"]*" \/>/,
    "",
  ),
);

const today = new Date().toISOString().slice(0, 10);
const listed = Object.entries(pages).filter(([, m]) => m.index !== false);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed
  .map(
    ([p]) =>
      `  <url><loc>${SITE_URL}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod></url>`,
  )
  .join("\n")}
</urlset>
`,
);

writeFileSync(
  "dist/robots.txt",
  `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /admin

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

console.log(
  `build-pages: ${Object.keys(pages).length} pages + 404, sitemap (${listed.length} urls), robots.txt for ${SITE_URL}`,
);
