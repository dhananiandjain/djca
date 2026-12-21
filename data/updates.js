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
 * Ye table Updates page par dikhta hai. Purani tareekh wale rows apne aap grey ho jaate hain.
 * Har mahine naye due dates jod dijiye. Govt. extension aaye to date badal dijiye.
 */
var DUE_DATES = [
    { date: "2026-12-31", law: "GST", item: "GSTR-9 / GSTR-9C (Annual Return)", period: "FY 2025-26" },
    { date: "2027-01-07", law: "TDS / TCS", item: "Deposit of TDS / TCS", period: "December 2026" },
    { date: "2027-01-11", law: "GST", item: "GSTR-1 (Monthly)", period: "December 2026" },
    { date: "2027-01-13", law: "GST", item: "GSTR-1 (Quarterly - QRMP)", period: "Oct - Dec 2026" },
    { date: "2027-01-20", law: "GST", item: "GSTR-3B (Monthly)", period: "December 2026" },
    { date: "2027-01-31", law: "TDS / TCS", item: "TDS Return (24Q / 26Q / 27Q)", period: "Q3: Oct - Dec 2026" },
    { date: "2027-03-15", law: "Income Tax", item: "Advance Tax - 4th Instalment (100%)", period: "FY 2026-27" }
];
