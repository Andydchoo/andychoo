// Runs by itself at the end of "npm run build" (npm runs "postbuild" after "build").
//
// 1. Writes build/sitemap.xml with today's date.
//
// 2. Prerenders the page. A React site normally ships an empty page that
//    JavaScript fills in. Google can run JavaScript, but many other readers
//    (AI search tools, some search engines, link previewers) can't, so they
//    see nothing. This step opens the built site in Chrome with no window,
//    waits for React to draw it, and saves the finished HTML into
//    build/index.html. Visitors also see the page sooner.
//
// If step 2 fails (Chrome isn't installed, for example) it prints a warning
// and the build still works, just without the prerendered HTML.
//
// Chrome is found in its usual place. To use a different one:
//   CHROME_PATH="/path/to/chrome" npm run build

const fs = require("fs");
const http = require("http");
const path = require("path");

const SITE = "https://andychoo.com/";
const buildDir = path.join(__dirname, "..", "build");
const indexPath = path.join(buildDir, "index.html");
const EMPTY_ROOT = '<div id="root"></div>';

function writeSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(buildDir, "sitemap.xml"), sitemap);
  console.log("postbuild: wrote sitemap.xml");
}

function findChrome() {
  const places = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ];
  return places.find((place) => place && fs.existsSync(place));
}

// A tiny web server for the build folder, so Chrome can open the site
function serveBuildFolder() {
  const types = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".webmanifest": "application/manifest+json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".svg": "image/svg+xml",
    ".mp4": "video/mp4",
  };
  const server = http.createServer((request, response) => {
    const urlPath = decodeURIComponent(request.url.split("?")[0]);
    const filePath = path.join(buildDir, urlPath === "/" ? "index.html" : urlPath);
    if (!filePath.startsWith(buildDir) || !fs.existsSync(filePath)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
    });
    fs.createReadStream(filePath).pipe(response);
  });
  return new Promise((resolve) => {
    // Port 0 means "any free port"
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function prerender() {
  const original = fs.readFileSync(indexPath, "utf8");
  // Our CSS file. Material UI's styles have to go in front of it, the same
  // order the live page uses, so our CSS still overrides Material UI.
  const ourCssLink = original.match(/<link[^>]+static\/css\/main\.[^>]+>/);
  if (!original.includes(EMPTY_ROOT) || !ourCssLink) {
    throw new Error("build/index.html isn't laid out the way this script expects");
  }

  const chromePath = findChrome();
  if (!chromePath) {
    throw new Error("couldn't find Chrome (set CHROME_PATH to point at it)");
  }

  const puppeteer = require("puppeteer-core");
  const server = await serveBuildFolder();
  const browser = await puppeteer.launch({ executablePath: chromePath });
  let page;
  try {
    const tab = await browser.newPage();
    await tab.setViewport({ width: 1280, height: 800 });
    await tab.goto(`http://127.0.0.1:${server.address().port}/`, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    await tab.waitForSelector("#root h1", { timeout: 15000 });

    page = await tab.evaluate(() => {
      // Material UI adds its styles straight into the browser's memory, so
      // they aren't in the page's HTML. Read them out as text.
      const css = Array.from(document.querySelectorAll("style[data-emotion]"))
        .map((style) =>
          Array.from(style.sheet.cssRules)
            .map((rule) => rule.cssText)
            .join("")
        )
        .join("");
      return { html: document.getElementById("root").innerHTML, css };
    });
  } finally {
    await browser.close();
    server.close();
  }

  if (!page.html.includes("<h1") || !page.css) {
    throw new Error("the page came back empty");
  }

  // Replacements are functions so a "$" in the page isn't treated as special
  const prerendered = original
    .replace(
      ourCssLink[0],
      () => `<style data-prerender>${page.css}</style>${ourCssLink[0]}`
    )
    .replace(EMPTY_ROOT, () => `<div id="root">${page.html}</div>`);
  fs.writeFileSync(indexPath, prerendered);

  const kb = (text) => Math.round(Buffer.byteLength(text) / 1024) + " KB";
  console.log(`postbuild: prerendered index.html (${kb(original)} -> ${kb(prerendered)})`);
}

async function main() {
  writeSitemap();
  try {
    await prerender();
  } catch (error) {
    console.warn("postbuild: skipped prerendering: " + error.message);
    console.warn("postbuild: the site still works, but ships an empty page for React to fill in.");
  }
}

main();
