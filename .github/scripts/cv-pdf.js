// Opens the live CV page and saves its print version as a PDF.
// Usage: node .github/scripts/cv-pdf.js <url> <output.pdf>
const puppeteer = require('puppeteer');

const [url, out] = process.argv.slice(2);

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  // The ?v= part skips GitHub Pages' cache so we always get the newest version.
  await page.goto(`${url}?v=${Date.now()}`, { waitUntil: 'networkidle0', timeout: 90000 });
  await page.emulateMediaType('print');
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: out,
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log(`Saved ${out}`);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
