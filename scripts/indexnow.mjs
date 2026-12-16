// Tells Bing, Yandex, Seznam and Naver (via IndexNow) that pages changed.
// Run after a deploy:  node scripts/indexnow.mjs            (all sitemap URLs)
//                      node scripts/indexnow.mjs --recent 3 (pages whose sitemap date is in the last 3 days)
//                      node scripts/indexnow.mjs /contact    (specific paths)
const HOST = 'www.legalgroup.in';
const KEY = 'e3180ddefd27cc0411c483c459a1b287';
const args = process.argv.slice(2);
let urls;
const ri = args.indexOf('--recent');
const recent = ri >= 0 ? Number(args[ri + 1] || 3) : 0;
if (args.length && !recent) urls = args.map((p) => (p.startsWith('http') ? p : `https://${HOST}${p.startsWith('/') ? p : '/' + p}`));
else {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const since = Date.now() - recent * 86400000;
  urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({ loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1], mod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] }))
    .filter((u) => u.loc && (!recent || (u.mod && Date.parse(u.mod) >= since))).map((u) => u.loc);
}
if (!urls.length) { console.log('IndexNow: nothing changed recently'); process.exit(0); }
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
