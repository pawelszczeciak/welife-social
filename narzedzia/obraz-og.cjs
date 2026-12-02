// Obraz podglądu linku (og:image, 1200×630) dla „Planu tygodnia”, w tej samej szacie co planer Wigilii.
//
//   node narzedzia/obraz-og.cjs
//
// Zapisuje site/tydzien/og.jpg. Zdjęcia dań biorą się z miniatur planera (site/tydzien/foto/), domyślny tydzień z dane.js.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const SITE = path.resolve(__dirname, "../site");
const dane = JSON.parse(fs.readFileSync(path.join(SITE, "tydzien/dane.js"), "utf8").split("const DANE = ")[1].replace(/;\s*$/, ""));
const foto = (id) => "data:image/webp;base64," + fs.readFileSync(path.join(SITE, "tydzien/foto", id + ".webp")).toString("base64");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<!doctype html><html lang="pl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;700;800&display=swap" rel="stylesheet">
<style>
  body { margin:0; width:1200px; height:630px; background:linear-gradient(135deg,#0A6C78 0%,#084E57 100%); color:#fff; font-family:Figtree,system-ui,sans-serif; position:relative; overflow:hidden; }
  .marka { position:absolute; left:72px; top:62px; font:800 28px Figtree; letter-spacing:.08em; color:#52C5D2; }
  h1 { position:absolute; left:72px; top:118px; margin:0; font:800 92px/1.04 Figtree; letter-spacing:-.01em; }
  .tagi { position:absolute; left:72px; top:356px; display:flex; gap:16px; }
  .tagi span { background:#fff; color:#084E57; font:700 27px Figtree; padding:14px 24px; border-radius:999px; white-space:nowrap; }
  .dol { position:absolute; left:72px; bottom:44px; font:500 29px Figtree; color:#D6EBEE; }
  .zdjecia { position:absolute; right:60px; top:60px; display:grid; grid-template-columns:150px 150px; gap:14px; }
  .zdjecia img { width:150px; height:150px; object-fit:cover; border-radius:26px; border:4px solid rgba(255,255,255,.92); display:block; box-sizing:border-box; }
</style></head><body>
  <div class="marka">WE.LIFE</div>
  <h1>Obiady na<br>cały tydzień</h1>
  <div class="tagi"><span>jedna lista zakupów</span><span>przepis na każdy dzień</span></div>
  <div class="dol">Bezpłatnie, bez konta. Wybierasz dania i liczbę porcji.</div>
  <div class="zdjecia">${dane.domyslne.slice(0, 4).map((id) => `<img src="${foto(id)}" alt="">`).join("")}</div>
</body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(SITE, "tydzien/og.jpg"), type: "jpeg", quality: 90 });
  await b.close();
  console.log("zapisano site/tydzien/og.jpg,", Math.round(fs.statSync(path.join(SITE, "tydzien/og.jpg")).size / 1024), "kB");
})().catch((e) => { console.error("BŁĄD:", e.message); process.exit(1); });
