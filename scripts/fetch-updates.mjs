/*
 * Fetches the latest official updates and writes data/news.js.
 * Runs automatically on GitHub (see .github/workflows/update-news.yml).
 * Run by hand:  node scripts/fetch-updates.mjs
 *
 * Sources
 *   GST        : GST portal news (gst.gov.in)
 *   Income Tax : e-filing portal latest news (incometax.gov.in)  -> TDS / TCS items are tagged "TDS"
 *   RBI / FEMA : RBI notifications RSS (rbi.org.in)              -> foreign exchange items are tagged "FEMA"
 *   SEBI       : SEBI RSS (sebi.gov.in), circulars / regulations / press releases only
 *   ROC / MCA  : MCA and PIB (Ministry of Corporate Affairs) news, via Google News RSS (mca.gov.in blocks robots)
 * If one source fails, its older items are kept, so the page never goes empty.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'data', 'news.js');
const KEEP_DAYS = 90;
const PER_CATEGORY = 25;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };

async function get(url, headers = {}, tries = 3, plain = false) {
    for (let n = 1; ; n++) {
        try {
            const res = await fetch(url, { headers: plain ? headers : { 'User-Agent': UA, 'Accept-Language': 'en-IN,en', ...headers }, signal: AbortSignal.timeout(30000) });
            if (!res.ok) throw new Error(res.status + ' ' + url.slice(0, 60));
            return await res.text();
        } catch (e) {
            if (n >= tries) throw e;
            await new Promise(r => setTimeout(r, 4000 * n));
        }
    }
}

const decode = s => String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&ndash;|&mdash;/g, '-')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/\s+/g, ' ').trim();

const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

// "21 Dec, 2026", "Mon, 21 Dec 2026 17:40:00", "16-Dec-2026", "21/12/2026"
function toDate(s) {
    s = String(s || '');
    let m = s.match(/(\d{1,2})[\s\-\/]+([A-Za-z]{3})[a-z]*[\s,\-\/]+(\d{4})/);
    if (m && MONTHS[m[2].toLowerCase()]) return m[3] + '-' + pad(MONTHS[m[2].toLowerCase()]) + '-' + pad(m[1]);
    m = s.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (m) return m[3] + '-' + pad(m[2]) + '-' + pad(m[1]);
    m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (m) return m[0];
    const d = new Date(s);
    return isNaN(d) ? null : iso(d);
}

function rssItems(xml) {
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => {
        const tag = t => (m[1].match(new RegExp('<' + t + '[^>]*>([\\s\\S]*?)<\\/' + t + '>')) || [])[1] || '';
        return { title: decode(tag('title')), link: decode(tag('link')), date: toDate(tag('pubDate')), source: decode(tag('source')) };
    });
}

const short = (t, n = 220) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '\u2026' : t);

// ---------------- sources ----------------
async function gst() {
    const json = JSON.parse(await get('https://www.gst.gov.in/fomessage/newsupdates', { Referer: 'https://www.gst.gov.in/newsandupdates' }, 3, true) /* this site resets the connection when extra headers are sent */);
    return (json.data || []).map(n => ({
        category: 'GST', source: 'GST Portal',
        date: toDate(n.date),
        title: decode(n.title),
        text: short(decode(n.content)),
        link: n.IsExternal === 'Y' && n.linkURl ? n.linkURl : 'https://www.gst.gov.in/newsandupdates/read/' + n.id
    }));
}

async function incomeTax() {
    const html = await get('https://www.incometax.gov.in/iec/foportal/latest-news');
    const rows = html.split('<div class="views-row">').slice(1);
    return rows.map(r => {
        const date = toDate((r.match(/class="up-date">([^<]+)</) || [])[1]);
        const body = (r.match(/gry-ft">([\s\S]*?)<\/div>/) || [])[1] || r;
        const text = decode(body);
        const href = (body.match(/href="([^"]+)"/) || [])[1];
        const isTds = /\b(TDS|TCS|tax deducted|tax collected|26Q|24Q|27Q|27EQ|Form 16|TRACES)\b/i.test(text);
        return {
            category: isTds ? 'TDS' : 'Income Tax', source: 'Income Tax Department',
            date, title: short(text, 160), text: short(text),
            link: href ? new URL(href.replace(/#+$/, ''), 'https://www.incometax.gov.in').href : 'https://www.incometax.gov.in/iec/foportal/latest-news'
        };
    });
}

async function rbi() {
    const items = rssItems(await get('https://www.rbi.org.in/notifications_rss.xml'));
    return items.map(i => {
        const fema = /(FEMA|Foreign Exchange|A\.P\. ?\(DIR|External Commercial|Overseas Investment|Foreign Investment|Liberalised Remittance|LRS|ECB|ODI|FDI|Export|Import|Rupee Drawing|Non-Resident)/i.test(i.title);
        return { category: fema ? 'FEMA' : 'RBI', source: 'Reserve Bank of India', date: i.date, title: i.title, text: '', link: i.link };
    });
}

async function sebi() {
    const items = rssItems(await get('https://www.sebi.gov.in/sebirss.xml'));
    return items
        .filter(i => /\/legal\/(circulars|regulations|master-circulars|guidelines)|\/media-and-notifications\/press-releases/i.test(i.link))
        .map(i => ({ category: 'SEBI', source: 'SEBI', date: i.date, title: i.title, text: '', link: i.link }));
}

async function mca() {
    const q = encodeURIComponent('(site:mca.gov.in OR "Ministry of Corporate Affairs" site:pib.gov.in) when:30d');
    let items;
    try {
        items = rssItems(await get('https://news.google.com/rss/search?q=' + q + '&hl=en-IN&gl=IN&ceid=IN:en'));
    } catch (e) {
        items = rssItems(await get('https://www.bing.com/news/search?format=rss&q=' + encodeURIComponent('"Ministry of Corporate Affairs" OR MCA ROC notification')));
    }
    const relevant = /\b(MCA|Corporate Affairs|Companies Act|Companies \(|LLP|Limited Liability|Registrar of Companies|ROC|IEPF|XBRL|CSR|DIR-3|AOC-4|MGT-7|e-?form|MCA21|Company Law|NFRA|Insolvency|IBBI|ICAI|Chartered Accountants)\b/i;
    return items.filter(i => relevant.test(i.title)).map(i => ({
        category: 'ROC / MCA', source: i.source || 'Ministry of Corporate Affairs', date: i.date,
        title: i.title.replace(/\s+-\s+[^-]+$/, ''), text: '', link: i.link
    }));
}

// ---------------- main ----------------
async function previous() {
    try {
        const txt = await readFile(OUT, 'utf8');
        return JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1));
    } catch { return []; }
}

const sources = { gst, incomeTax, rbi, sebi, mca };
const old = await previous();
const fresh = [];
const status = {};
for (const [name, fn] of Object.entries(sources)) {
    try {
        const got = (await fn()).filter(i => i.date && i.title);
        fresh.push(...got);
        status[name] = got.length;
    } catch (e) {
        status[name] = 'failed: ' + e.message;
    }
}

const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - KEEP_DAYS);
const seen = new Set();
const merged = [...fresh, ...old]
    .filter(i => i.date >= iso(cutoff))
    .filter(i => { const k = (i.link || '') + '|' + i.title; if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

const count = {};
const final = merged.filter(i => (count[i.category] = (count[i.category] || 0) + 1) <= PER_CATEGORY);

const out = '/* AUTO-GENERATED by scripts/fetch-updates.mjs. Do not edit by hand: it is overwritten every few hours.\n' +
    ' * Last run: ' + new Date().toISOString() + '\n * ' + JSON.stringify(status) + ' */\n' +
    'var NEWS_UPDATED = ' + JSON.stringify(new Date().toISOString()) + ';\n' +
    'var NEWS = ' + JSON.stringify(final, null, 1) + ';\n';
await writeFile(OUT, out);
console.log('news.js:', final.length, 'items', status);
