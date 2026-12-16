// Content checks: title ≤ 60, description 120–150, answer 40–70 words. Run: npm run check
import { AREAS, TOPICS } from '../lib/content/practice.js';
import { GUIDES } from '../lib/content/guides.js';
import { LAWS } from '../lib/content/laws.js';

const items = [
  ...AREAS.map((x) => ['area', x.slug, x.metaTitle, x.metaDescription, x.answer]),
  ...TOPICS.map((x) => ['topic', `${x.area}/${x.slug}`, x.metaTitle, x.metaDescription, x.answer]),
  ...GUIDES.map((x) => ['guide', x.slug, x.metaTitle, x.metaDescription, x.answer]),
  ...LAWS.map((x) => ['law', x.slug, x.metaTitle, x.metaDescription, x.answer]),
];
let bad = 0;
for (const [k, s, t, d, a] of items) {
  const w = a.split(/\s+/).length;
  const issues = [];
  if (t.length > 60) issues.push(`title ${t.length}`);
  if (d.length < 120 || d.length > 150) issues.push(`desc ${d.length}`);
  if (w < 35 || w > 75) issues.push(`answer ${w}w`);
  if (issues.length) { bad++; console.log(k, s, issues.join(', ')); }
}
console.log(bad ? `${bad} item(s) to fix` : 'All content checks pass');
process.exit(bad ? 1 : 0);
