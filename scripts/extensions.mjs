/*
 * Finds due date extensions in official announcements and news headlines.
 * Used by fetch-updates.mjs. Tests: node scripts/test-extensions.mjs
 *
 * A wrong date on a CA firm's website is worse than a missing one, so a date is changed only when:
 *   - the text says a date HAS BEEN extended (not demanded, expected, proposed, or a question);
 *   - it names a compliance in our calendar and gives the new date;
 *   - its period (FY / AY / month / quarter) or its old date matches exactly one calendar row;
 *   - it is for everyone, not for some districts or states;
 *   - it comes from an official source, or MIN_PRESS different known publishers report the same date.
 */
export const MIN_PRESS = 3;
const DAY = 86400000;
const MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH = '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const DATE = `(?:\\d{1,2}(?:st|nd|rd|th)?\\s*(?:of\\s+)?${MONTH}\\b\\.?,?(?:\\s*\\d{4})?|${MONTH}\\b\\.?\\s*\\d{1,2}(?:st|nd|rd|th)?\\b(?:,?\\s*\\d{4})?|\\d{1,2}[./-]\\d{1,2}[./-]\\d{4})`;

// Publishers whose reports count when no official text is available (mainly MCA, whose site blocks robots)
const PRESS = /^(taxguru|taxscan|taxmann|a2z taxcorp|caclubindia|studycafe|scc online|livelaw|bar and bench|(the )?economic times|et|business standard|business today|(the )?financial express|(the )?hindu ?business ?line|(the )?hindu|mint|livemint|moneycontrol|ndtv( profit)?|(the )?times of india|cnbc ?tv18|(the )?indian express|news18|zee business|upstox|cleartax|icai|sag infotech|india briefing|fortune india|deccan herald|(the )?tribune|ani( news)?|news on air|dd india)/i;

const NOT_DONE = /\?|\b(demand|demands|demanded|urge[sd]?|request(s|ed)?|seek(s|ing)?|sought|appeal(s|ed)?|petition|plea|representation|likely|may (be )?extend|might|expected|expect|will|should|could|whether|rumou?rs?|fake|fact ?check|no extension|not (been )?extend(ed)?|without extension|refuse[sd]?|reject(s|ed)?|recommend(s|ed)?|propose[sd]?|proposal|consider(s|ing)?|calls? for|hopes?|wants?|asks?|writes? to)\b/i;
const DONE = /\b(extends|extended|extending|extension of|relax(es|ed)|further extended|has extended)\b/i;
const REGIONAL = /\b(districts?|taxpayers? (located )?in|payers in|located in|state of|union territor(y|ies)|flood|cyclone|earthquake|Mumbai|Kerala|Jammu|Kashmir|Ladakh|Manipur|Tamil ?Nadu|Chennai|Assam|Tripura|Bihar|Punjab|Meghalaya|Uttarakhand|Himachal|Maharashtra|Gujarat|Telangana|Andhra|Odisha|West Bengal|Rajasthan|Karnataka|Delhi)\b/i;

/* Calendar rows and how announcements name them. `need`: extra word required; `not`: rules the match out. */
const ITEMS = [
    { item: 'GSTR-9 / GSTR-9C (Annual Return)', re: /GSTR[\s-]*9C?\b/i },
    { item: 'GSTR-3B (Monthly)', re: /GSTR[\s-]*3B/i, not: /quarter|QRMP/i },
    { item: 'GSTR-3B (QRMP - Gujarat, Maharashtra)', re: /GSTR[\s-]*3B/i, need: /quarter|QRMP/i },
    { item: 'GSTR-1 (Monthly)', re: /GSTR[\s-]*1\b/i, not: /quarter|QRMP/i },
    { item: 'GSTR-1 (Quarterly - QRMP)', re: /GSTR[\s-]*1\b/i, need: /quarter|QRMP/i },
    { item: 'GSTR-4 (Composition annual return)', re: /GSTR[\s-]*4\b/i },
    { item: 'GSTR-7 (TDS under GST)', re: /GSTR[\s-]*7\b/i },
    { item: 'GSTR-8 (TCS by e-commerce operators)', re: /GSTR[\s-]*8\b/i },
    { item: 'CMP-08 (Composition)', re: /CMP[\s-]*0?8\b/i },
    { item: 'PMT-06 tax payment (QRMP)', re: /PMT[\s-]*0?6\b/i },
    { item: 'IFF (QRMP, optional)', re: /\bIFF\b|invoice furnishing facility/i },
    { item: 'Quarterly TDS Return', re: /\bTDS (statements?|returns?)\b|statements? of (tax )?deduction/i, not: /\b(24Q|26Q|27Q)\b|form (no\.? ?)?(138|140|144)\b|certificate|correction/i },
    { item: 'Quarterly TCS Return', re: /\bTCS (statements?|returns?)\b|\b27EQ\b/i, not: /certificate|correction/i },
    { item: 'Tax Audit Report', re: /tax audit report|audit reports?|reports? of audit|tax audit (due date|deadline|date)/i, not: /92E|10B/i },
    { item: 'Belated Income Tax Return', re: /belated/i },
    { item: 'Revised Income Tax Return', re: /revised (income[\s-]*tax )?(return|ITR)/i },
    { item: 'Income Tax Return (audit cases)', re: /returns? of income|income[\s-]*tax returns?|\bITRs?\b/i, not: /belated|revised|92E|ITR-?7|updated/i, itr: true },
    { item: 'Income Tax Return (ITR-3 / ITR-4, non-audit)', re: /returns? of income|income[\s-]*tax returns?|\bITRs?\b/i, not: /belated|revised|92E|ITR-?7|updated/i, itr: true },
    { item: 'Income Tax Return (ITR-1 / ITR-2)', re: /returns? of income|income[\s-]*tax returns?|\bITRs?\b/i, not: /belated|revised|92E|ITR-?7|updated/i, itr: true },
    { item: 'FAST-DS 2026 declaration (foreign assets)', re: /FAST[\s-]*DS|foreign assets of small taxpayers|foreign assets? disclosure scheme/i },
    { item: 'AOC-4 (Financial Statements)', re: /AOC[\s-]*4\b/i },
    { item: 'MGT-7 / MGT-7A (Annual Return)', re: /MGT[\s-]*7A?\b/i },
    { item: 'ADT-1 (Auditor Appointment)', re: /ADT[\s-]*1\b/i },
    { item: 'DPT-3 (Return of Deposits)', re: /DPT[\s-]*3\b/i },
    { item: 'DIR-3 KYC Web (once in 3 years, if due)', re: /DIR[\s-]*3[\s-]*KYC/i },
    { item: 'MSME-1 (Half-yearly)', re: /MSME[\s-]*(form[\s-]*)?(1|I)\b/i },
    { item: 'LLP Form 11 (Annual Return)', re: /LLP[^.]{0,20}form[\s-]*11\b|form[\s-]*11\b[^.]{0,20}LLP/i },
    { item: 'LLP Form 8 (Statement of Account)', re: /LLP[^.]{0,20}form[\s-]*8\b|form[\s-]*8\b[^.]{0,20}LLP/i },
    { item: 'Annual General Meeting (Companies)', re: /\bAGMs?\b|annual general meeting/i, need: /hold/i },
    { item: 'PF contribution (ECR)', re: /\bECR\b|\b(E?PF|EPFO)\b[^.]{0,40}(contribution|dues|payment|filing|returns?)/i },
    { item: 'ESIC contribution', re: /\bESIC?\b[^.]{0,40}contribution/i },
    { item: 'FLA Return (Foreign Liabilities & Assets)', re: /\bFLA\b/i }
];

const p2 = n => String(n).padStart(2, '0');
const ms = s => Date.parse(s + 'T00:00:00Z');
const days = (a, b) => Math.round((ms(b) - ms(a)) / DAY);

/* "31st March, 2027" / "March 31, 2027" / "31.03.2027". No year: the first such date after `after`. */
export function parseDate(s, after) {
    let d, m, y, t;
    if ((t = s.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{4})/))) { d = +t[1]; m = +t[2]; y = +t[3]; }
    else {
        m = MON.indexOf((s.match(new RegExp(MONTH, 'i')) || [''])[0].slice(0, 3).toLowerCase()) + 1;
        y = +(s.match(/\b(20\d{2})\b/) || [])[1] || 0;
        d = +(s.replace(/\b20\d{2}\b/, '').match(/\d{1,2}/) || [])[0];
    }
    if (!m || !d || m > 12 || d > 31) return null;
    if (!y) { y = +after.slice(0, 4); if (y + '-' + p2(m) + '-' + p2(d) < after) y++; }
    const iso = y + '-' + p2(m) + '-' + p2(d);
    return new Date(ms(iso)).toISOString().slice(0, 10) === iso ? iso : null;
}

const fyLabel = (a, b) => 'FY ' + a + '-' + String(b).slice(-2);

/* Periods named in the text, in the calendar's own wording */
export function periods(text) {
    const out = new Set();
    let m;
    const fy2 = /\bFY\s?'?(\d{2})\b(?!\d|\s*-)/g;
    const yr = /\b(F\.?\s?Y\.?|financial year|tax year|A\.?\s?Y\.?|assessment year)s?\s*:?\s*(20\d{2})\s*[-\u2013\u2014/]\s*(20)?(\d{2})\b/gi;
    while ((m = yr.exec(text))) {
        const a = +m[2], isAy = /^a/i.test(m[1]);
        out.add(isAy ? fyLabel(a - 1, a) : fyLabel(a, a + 1));
    }
    while ((m = fy2.exec(text))) out.add(fyLabel(2000 + +m[1] - 1, 2000 + +m[1]));       // "FY26"
    const mon = new RegExp(`\\b(?:for|month of|wage month|tax period)\\s+(?:the\\s+)?(?:month\\s+(?:of\\s+)?|return\\s+period\\s+|wage\\s+month\\s+|tax\\s+period\\s+)?(${MONTH})\\b,?\\s*(20\\d{2})`, 'gi');
    const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    while ((m = mon.exec(text))) out.add(FULL[MON.indexOf(m[1].slice(0, 3).toLowerCase())] + ' ' + m[2]);
    const m2 = new RegExp(`\\b(${MONTH})\\s+(20\\d{2})\\s+(?:GSTR|ECR|EPF|PF|TDS|tax period|wage)`, 'gi');   // "September 2026 ECR"
    while ((m = m2.exec(text))) out.add(FULL[MON.indexOf(m[1].slice(0, 3).toLowerCase())] + ' ' + m[2]);
    const q = new RegExp(`quarter\\s+(?:ending|ended)\\s+(?:on\\s+)?(?:\\d{1,2}(?:st|nd|rd|th)?\\s+)?(${MONTH})\\b[^\\d]{0,8}(?:\\d{1,2},?\\s+)?(20\\d{2})`, 'gi');
    const Q = { 6: 'Q1: Apr - Jun', 9: 'Q2: Jul - Sep', 12: 'Q3: Oct - Dec', 3: 'Q4: Jan - Mar' };
    while ((m = q.exec(text))) { const k = Q[MON.indexOf(m[1].slice(0, 3).toLowerCase()) + 1]; if (k) out.add(k + ' ' + m[2]); }
    return [...out];
}

/* Splits on sentence ends, but not on "31.03.2027", "No. 14" or "w.e.f." */
const sentences = t => t.replace(/\b(No|Nos|Sl|Rs|dt|sec|vide|F|A|Y|FY|AY)\.\s*/gi, '$1 ').split(/(?<=[a-z0-9)"'\u201d\u2019])[.;]\s+(?=[A-Z("'\u201c])|(?=\b(?:Accordingly|Further|Similarly),)/);

/* What one announcement claims: [{ item, to, from, periods }]. Empty when it is not a clear, general extension. */
export function claims(text, announced) {
    const out = [];
    const all = periods(text);
    for (const s of sentences(text)) {
        if (!DONE.test(s) || NOT_DONE.test(s) || REGIONAL.test(s)) continue;
        const dates = [...s.matchAll(new RegExp(`\\b(?:to|till|until|up\\s*to|upto|(?<!filing )by)\\s+(?:the\\s+)?(${DATE})`, 'gi'))]
            .map(m => ({ at: m.index, date: parseDate(m[1], announced) })).filter(d => d.date);
        if (!dates.length) continue;
        const fromM = s.match(new RegExp(`\\bfrom\\s+(?:the\\s+)?(?:existing\\s+|earlier\\s+)?(${DATE})`, 'i')) || s.match(new RegExp(`due for filing by\\s+(${DATE})`, 'i'));
        const own = periods(s);
        for (const it of ITEMS) {
            const m = s.match(it.re);
            if (!m || (it.need && !it.need.test(s)) || (it.not && it.not.test(s))) continue;
            const next = dates.find(d => d.at > m.index) || (dates.length === 1 ? dates[0] : null);
            if (!next) continue;                                // two dates, and not clear which is this one's
            const to = next.date;
            if (to < announced) continue;                       // an old announcement published again
            out.push({ item: it.item, itr: it.itr, audit: /\baudit/i.test(s), to, from: fromM ? parseDate(fromM[1], announced.slice(0, 4) + '-01-01') : null, periods: own.length ? own : all });
        }
    }
    return out;
}

/* The one calendar row a claim is about, or null when unclear */
export function matchRow(c, rows, announced) {
    let r = rows.filter(x => x.item === c.item && c.to > x.date && days(x.date, c.to) <= 200);
    if (c.item.startsWith('FAST-DS')) return r.length === 1 ? r[0] : null;
    if (c.periods.length) r = r.filter(x => c.periods.includes(x.period));
    const byDate = c.from ? r.filter(x => x.date === c.from || x.base === c.from) : [];
    if (c.from) r = byDate;
    // Three kinds of income tax return share one name: the old date, or the word "audit", must tell them apart
    if (c.itr && !byDate.length && !(c.audit && c.item.includes('audit cases') && c.periods.length)) return null;
    if (!c.from && !c.periods.length) r = r.filter(x => Math.abs(days(announced, x.date)) <= 45 && days(x.date, c.to) <= 120);
    return r.length === 1 ? r[0] : null;
}

/*
 * notices : [{ date, text, source, link, official }]
 * rows    : calendar rows [{ date, law, item, period, lock }]
 * returns : [{ law, item, period, from, date, source, link, announced, official }]
 */
export function findExtensions(notices, rows) {
    const found = new Map();
    for (const n of notices) {
        if (!n.official && !PRESS.test(n.source || '')) continue;
        for (const c of claims(n.text, n.date)) {
            const row = matchRow(c, rows, n.date);
            if (!row || row.lock) continue;
            const k = row.law + '|' + row.item + '|' + row.period + '|' + c.to;
            if (!found.has(k)) found.set(k, { row, to: c.to, official: null, press: new Map() });
            const f = found.get(k);
            if (n.official) f.official = f.official || n; else if (!f.press.has(n.source.toLowerCase())) f.press.set(n.source.toLowerCase(), n);
        }
    }
    const best = new Map();
    for (const f of found.values()) {
        if (!f.official && f.press.size < MIN_PRESS) continue;
        const src = f.official || [...f.press.values()][0];
        const e = { law: f.row.law, item: f.row.item, period: f.row.period, from: f.row.date, date: f.to, source: f.official ? src.source : [...f.press.values()].slice(0, 3).map(p => p.source).join(', '), link: src.link, announced: src.date, official: !!f.official };
        const k = e.law + '|' + e.item + '|' + e.period, b = best.get(k);
        // official beats press; otherwise the newest announcement wins
        if (!b || (e.official && !b.official) || (e.official === b.official && e.announced > b.announced)) best.set(k, e);
    }
    return [...best.values()];
}
