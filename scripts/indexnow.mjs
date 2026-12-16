// Tells Bing, Yandex, Seznam and Naver (via IndexNow) that pages changed.
// Run after a deploy:  node scripts/indexnow.mjs            (all sitemap URLs)
//                      node scripts/indexnow.mjs /contact    (specific paths)
const HOST = 'www.legalgroup.in';
const KEY = 'e3180ddefd27cc0411c483c459a1b287';
const args = process.argv.slice(2);
let urls;
if (args.length) urls = args.map((p) => (p.startsWith('http') ? p : `https://${HOST}${p.startsWith('/') ? p : '/' + p}`));
else {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
