/* מפעיל את איסוף המחירים של "מה בסיר" שלוש פעמים ביום לפי שעון ישראל.
   Cron Trigger אחד: כל 10 דקות. סוד אחד: GH_TOKEN (הרשאת Actions בלבד, למאגר mabasir בלבד). */
const REPO = 'MASE101010/mabasir', FLOW = 'prices.yml';
const SLOTS = [[6, 30], [11, 40], [19, 30]]; // להשאיר זהה ל־pipeline/due.py

export function slotStart(now) { // תחילת החלון האחרון שעבר היום בשעון ישראל, או null לפני הבוקר
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jerusalem', hourCycle: 'h23', hour: '2-digit', minute: '2-digit' }).formatToParts(now).map(x => [x.type, x.value]));
  const m = +p.hour * 60 + +p.minute, s = SLOTS.map(([h, i]) => h * 60 + i).filter(x => x <= m).pop();
  return s === undefined ? null : new Date(Math.floor(now / 6e4) * 6e4 - (m - s) * 6e4);
}
export async function tick(now, token, get = fetch) {
  const from = slotStart(now);
  if (!from) return 'לפני הבוקר';
  if (!token) return 'חסר GH_TOKEN';
  const api = (p, o = {}) => get(`https://api.github.com/repos/${REPO}/${p}`, { ...o, headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'mabasir-prices', 'x-github-api-version': '2022-11-28' } });
  const d = await api(`commits/data`);
  if (!d.ok) return `GitHub ענה ${d.status}`;
  // הענף data נכתב מחדש בכל איסוף, לכן זמן הקומיט הוא זמן העדכון
  if (new Date((await d.json()).commit.committer.date) >= from) return 'כבר עודכן בחלון הזה';
  const q = await api(`actions/workflows/${FLOW}/runs?per_page=20`);
  if (!q.ok) return `GitHub ענה ${q.status}`;
  const busy = (await q.json()).workflow_runs.some(r => r.status !== 'completed' && now - new Date(r.created_at) < 90 * 6e4);
  if (busy) return 'איסוף כבר רץ';
  const r = await api(`actions/workflows/${FLOW}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { auto: 'true' } }) });
  return r.ok ? 'הופעל' : `ההפעלה נכשלה: ${r.status}`;
}
export default {
  async scheduled(e, env) { console.log(await tick(new Date(), env.GH_TOKEN)); },
  async fetch() { return new Response('mabasir-prices', { headers: { 'content-type': 'text/plain' } }); },
};
