// Advocates with the matters assigned to them in lib/firm.js (FIRM.assignments), so the site
// shows one consistent picture: the advocate named on a page also lists that matter on /advocates.
import { FIRM } from './firm';
import { TOPICS } from './content/practice';

export function advocatesWithMatters() {
  return FIRM.advocates.map((a) => {
    const matters = TOPICS
      .filter((t) => FIRM.assignments[`${t.area}/${t.slug}`] === a.slug)
      .map((t) => ({ name: t.name, href: `/${t.area}/${t.slug}` }));
    return { ...a, matters };
  });
}

export const hasProfiles = () => advocatesWithMatters().some((a) => a.matters.length || a.barCouncil || a.qualifications || a.courts?.length || a.photo);
