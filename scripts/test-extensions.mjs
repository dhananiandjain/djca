/* Tests for the extension detector, on real announcements and headlines. Run: node scripts/test-extensions.mjs */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { findExtensions } from './extensions.mjs';

const ctx = {}; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../assets/duedates.js', import.meta.url), 'utf8'), ctx);
const shift = (d, n) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
const FAST = { date: '2026-12-31', law: 'Income Tax', item: 'FAST-DS 2026 declaration (foreign assets)', period: 'One-time scheme' };
const off = (date, text) => ({ date, text, source: 'Official', link: 'x', official: true });
const press = (date, ...hs) => hs.map(h => { const i = h.lastIndexOf(' - '); return { date, text: h.slice(0, i), source: h.slice(i + 3), link: 'x', official: false }; });

const T = [
 // ---- must be detected ----
 ['CBDT circular 07/2026 (portal text)', '2026-09-29', [off('2026-09-29', 'As per Circular No.07/2026 dated 28th September,2026, the due dates for ITR and Audit Report are extended as below: Due date for filing of Income Tax Returns for AY 2026-27 is extended in the cases of persons mentioned at Sl.No.2 in the Table below Explanation2 to Sub-section (1) of Section 139 of Income Tax Act 1961 from 31st October 2026 to 21st November 2026" Accordingly, the Audit Reports for AY 2026-27 is extended in the cases of persons mentioned at Sl.No.2 from 30th September 2026 to 21st October 2026')],
   ['Income Tax Return (audit cases)|FY 2025-26|2026-11-21', 'Tax Audit Report|FY 2025-26|2026-10-21']],
 ['PIB title, ITR audit cases', '2026-09-29', [off('2026-09-28', 'CBDT extends due date for furnishing Return of Income for AY 2026-27 from 31st October, 2026 to 21st November, 2026 in respect of persons subject to audit under the Income-tax Act, 1961')], ['Income Tax Return (audit cases)|FY 2025-26|2026-11-21']],
 ['Portal, circular 15/2025', '2025-11-04', [off('2025-11-04', 'In view of Circular No. 15/2025 dated 29th October 2025, the due date for filing Income Tax returns has been extended from 31st October 2025 to 10th December 2025 for assessees specified in clause (a) of Explanation 2 to sub-section (1) of section 139 of the Income-tax Act, 1961.')], ['Income Tax Return (audit cases)|FY 2024-25|2025-12-10']],
 ['Portal, tax audit 2025', '2025-09-26', [off('2025-09-26', 'Due date of filing of audit report has been extended from 30th September, 2025 to 31st October, 2025 in the case of assessees referred in clause (a) of Explanation 2 to sub-section (1) of section 139 of the Act, 1961. Please refer to CBDT circular no.14/2025 dated 25th September, 2025.')], ['Tax Audit Report|FY 2024-25|2025-10-31']],
 ['GSTR-9 further extended', '2021-02-28', [off('2021-02-28', 'Due date for furnishing of GSTR-9 and GSTR-9C for the financial year 2019-20 extended further to 31.03.2021')], ['GSTR-9 / GSTR-9C (Annual Return)|FY 2019-20|2021-03-31']],
 ['MCA AOC-4 / MGT-7, press only', '2026-10-26', press('2026-10-25',
   'MCA Extends AOC-4 Filing to 31 December 2026 and MGT-7 to 31 January 2027 Without Additional Fees - TaxGuru',
   'MCA Extends FY 2025-26 Annual Filing Deadlines: AOC-4 Due by 31st Dec 2026, MGT-7 by 31st Jan 2027 - CAclubindia',
   'Big Relief For Companies: MCA Extends Annual Filing Deadlines For FY 2025-26 \u2014 AOC-4 Till December 31, 2026 And MGT-7/MGT-7A Till January 31, 2027 Without Additional Fees; No extension for holding Annual General Meetings (AGMs) - A2Z Taxcorp LLP',
   'MCA extends annual filing deadlines, waives extra fees for FY26 filings - Business Standard'), ['AOC-4 (Financial Statements)|FY 2025-26|2026-12-31', 'MGT-7 / MGT-7A (Annual Return)|FY 2025-26|2027-01-31']],
 ['EPFO September 2026 ECR, press only', '2026-10-15', press('2026-10-15',
   'EPFO extends September 2026 ECR filing and PF contribution deadline to 31 October - SCC Online',
   'EPFO Extends September 2026 ECR Filing and PF Payment Deadline to 31st October - CAclubindia',
   'EPFO Extends September 2026 ECR Filing and PF Payment Deadline to October 31 - StudyCafe'), ['PF contribution (ECR)|September 2026|2026-10-31']],
 ['GSTR-3B March 2026', '2026-04-21', [off('2026-04-21', 'Government Extends Due Date for Filing GSTR-3B for March 2026 to 21st April, 2026')], ['GSTR-3B (Monthly)|March 2026|2026-04-21']],
 ['FAST-DS, if CBDT does extend it', '2026-12-29', [off('2026-12-29', 'CBDT has issued Notification No. 170/2026 dated 28th December 2026, extending the last date for making declaration under the Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 from 31st December 2026 to 31st March 2027. Click here')], ['FAST-DS 2026 declaration (foreign assets)|One-time scheme|2027-03-31']],

 // ---- must be ignored ----
 ['Demand, not an extension', '2026-12-25', press('2026-12-24', ...['The Economic Times', 'Business Standard', 'TaxGuru', 'Livemint'].map(s => 'Extend Fast-DS 2026 deadline to March 31, 2027, demands Karnataka State CA Body as technical glitches persist - ' + s)), []],
 ['Question headlines', '2026-12-25', press('2026-12-24', ...['Livemint', 'Upstox', 'TaxGuru'].map(s => 'FAST-DS deadline extended to 31 March 2027? Check latest update - ' + s)), []],
 ['Only two publishers', '2026-12-25', press('2026-12-24', 'CBDT extends FAST-DS deadline to 31 March 2027 - TaxGuru', 'FAST-DS last date extended to 31 March 2027 - Taxscan'), []],
 ['Unknown publishers', '2026-12-25', press('2026-12-24', ...['Blog A', 'Blog B', 'Blog C', 'Blog D'].map(s => 'CBDT extends FAST-DS deadline to 31 March 2027 - ' + s)), []],
 ['One publisher repeated', '2026-12-25', press('2026-12-24', ...['TaxGuru', 'TaxGuru', 'TaxGuru'].map(s => 'CBDT extends FAST-DS deadline to 31 March 2027 - ' + s)), []],
 ['Some districts only', '2025-08-21', [off('2025-08-21', 'CBIC extends due date for filing GSTR-3B for July 2025 to 27th August 2025 for GST payers in Mumbai City, Mumbai Suburban, Thane, Raigad and Palghar Districts')], []],
 ['Old PIB release published again', '2026-08-08', [off('2026-08-08', 'CBDT extends date of filing of Income Tax Returns (ITRs) due for filing by 31st July 2025 to 15th September 2025')], []],
 ['Valuer registration', '2026-09-24', [off('2026-09-24', 'CBDT has issued Notification No. 120/2026 extending the registration deadline for Registered Valuers and Authorised Income-tax Practitioners to 31 March 2027 and introducing revised Forms 169 and 171. Click here')], []],
 ['TDS certificate, not return', '2026-04-01', [off('2026-04-01', 'CBDT issued an order under section 119 of the Income-tax Act, 1961 for extension of timeline for issuance of tax deducted at source (TDS) certificate under section 203 of the act for the quarter ending 31st December 2025.')], []],
 ['Rule 75 applicability', '2026-12-07', [off('2026-12-07', 'CBDT has notified the Income-tax (Removal of Difficulties) Second Order, 2026, extending the applicability of Rule 75 of the Income-tax Rules, 2026, for A.Y. 2026-27 and earlier assessment years')], []],
 ['Transfer pricing ITR only', '2026-11-25', [off('2026-11-25', 'CBDT extends due date for filing return of income in the case of an assessee with requirement to furnish report referred to in section 92E, for AY 2026-27 to 15th December 2026')], []],
 ['One TDS form only', '2027-01-29', [off('2027-01-29', 'CBDT extends due date for filing of TDS statement in Form 138 for the quarter ending 31st December 2026 to 15th February 2027')], []],
 ['ITR, category unclear', '2027-07-28', [off('2027-07-28', 'CBDT extends due date for filing Income Tax Returns for AY 2027-28 to 15th September 2027')], []],
 ['GST Council recommendation', '2026-12-20', [off('2026-12-20', 'GST Council recommended that due date of GSTR-9 for FY 2025-26 be extended to 31st January 2027')], []],
 ['No extension', '2026-12-20', [off('2026-12-20', 'The due date of GSTR-9 for FY 2025-26 has not been extended to 31st January 2027')], []],
 ['Earlier date', '2026-12-20', [off('2026-12-20', 'Due date for GSTR-9 for FY 2025-26 extended to 25th December 2026')], []]
];

let bad = 0;
for (const [name, today, notices, want] of T) {
    const rows = ctx.DUE.build(shift(today, -120), shift(today, 220)).concat(today >= '2026-08-16' && today < '2027-01-01' ? [FAST] : []);
    const got = findExtensions(notices, rows).map(e => [e.item, e.period, e.date].join('|')).sort();
    const ok = JSON.stringify(got) === JSON.stringify([...want].sort());
    if (!ok) bad++;
    console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : '\n   want ' + want.join('  ') + '\n   got  ' + got.join('  ')));
}
console.log(bad ? bad + ' FAILED' : 'All ' + T.length + ' passed');
process.exit(bad ? 1 : 0);
