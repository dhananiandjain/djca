/*
 * ============ UPDATES ============
 * Naya update daalne ke liye: niche UPDATES list mein sabse upar ek naya { ... }, block copy karke badal dijiye.
 *   date     : "YYYY-MM-DD" format mein (jaise "2026-12-21")
 *   category : jaise "GST", "Income Tax", "TDS", "ROC / MCA", "Firm News"
 *   title    : heading
 *   text     : 1-2 line detail
 *   link     : (optional) koi official link ya blog post, nahi ho to "" chhod dijiye
 * 15 din tak ke naye updates par apne aap "NEW" tag lagega.
 */
var UPDATES = [
    {
        date: "2026-12-25",
        category: "Income Tax",
        title: "FAST-DS 2026: last date for foreign asset disclosure is 31 December 2026",
        text: "The last date under the Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 is 31 December 2026 (Rule 2(4), CBDT Notification No. 114/2026). As on 25 December 2026, we have not found any official notification extending this date.",
        link: "https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-08/Notification%20114.pdf",
        extItem: "FAST-DS 2026 declaration (foreign assets)"   // hidden by itself once this date is extended
    },
    {
        date: "2026-12-21",
        category: "Firm News",
        title: "New Downloads and Blog sections on our website",
        text: "Clients can now download KYC forms and document checklists for ITR and GST registration directly from our website.",
        link: "downloads.html"
    },
    {
        date: "2026-12-20",
        category: "GST",
        title: "GSTR-9 / GSTR-9C for FY 2025-26 due on 31 December 2026",
        text: "Annual return and reconciliation statement for FY 2025-26 should be filed by the due date, unless extended by notification.",
        link: ""
    },
    {
        date: "2026-12-15",
        category: "Income Tax",
        title: "Third instalment of advance tax due on 15 December 2026",
        text: "Taxpayers liable to advance tax should have paid 75% of the estimated tax liability for FY 2026-27 by this date.",
        link: ""
    }
];

/*
 * ============ DUE DATE CALENDAR ============
 * Regular due dates (GST, TDS, Income Tax, ROC, FEMA, PF/ESIC) ab apne aap bante hain (assets/duedates.js).
 * Yahan sirf tab likhiye jab:
 *   - Government koi date EXTEND kare: wahi law, item aur period likhiye jo website par dikhta hai,
 *     aur nayi date. Aapki entry automatic wali ko replace kar degi.
 *     Example: { date: "2027-01-31", law: "GST", item: "GSTR-9 / GSTR-9C (Annual Return)", period: "FY 2025-26" },
 *   - Koi naya / one-time due date jodna ho.
 * Official news (GST, Income Tax, TDS, RBI, FEMA, SEBI, ROC) bhi apne aap aati hai: data/news.js
 */
var DUE_DATES = [
    { date: "2026-12-31", law: "Income Tax", item: "FAST-DS 2026 declaration (foreign assets)", period: "One-time scheme" },
    // MCA General Circular 05/2026 dated 24 Oct 2026: no additional fees up to these dates
    { date: "2026-12-31", law: "ROC / MCA", item: "AOC-4 (Financial Statements)", period: "FY 2025-26" },
    { date: "2027-01-31", law: "ROC / MCA", item: "MGT-7 / MGT-7A (Annual Return)", period: "FY 2025-26" }
];