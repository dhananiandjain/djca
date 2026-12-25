/*
 * Automatic compliance calendar.
 * Recurring due dates (GST, TDS / TCS, Income Tax, ROC / MCA, FEMA, PF / ESIC) are worked out
 * here from the normal statutory dates, so the calendar moves forward by itself every day.
 *
 * Extensions are found automatically every 3 hours (data/extensions.js) and applied here.
 * To set a date yourself, add it to DUE_DATES in data/updates.js with the SAME law, item and
 * period as shown on the website: it replaces the automatic one. With lock: true, it also
 * overrules any extension found automatically. You can add one-off due dates there too.
 */
var DUE = (function () {
    var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var SH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function ds(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }          // m = 1..12
    function next(y, m) { return m === 12 ? [y + 1, 1] : [y, m + 1]; }
    function fy(y, m) { var s = m >= 4 ? y : y - 1; return 'FY ' + s + '-' + String(s + 1).slice(2); }
    function qLabel(y, m) {                                                    // m = quarter-end month
        var map = { 6: 'Q1: Apr - Jun', 9: 'Q2: Jul - Sep', 12: 'Q3: Oct - Dec', 3: 'Q4: Jan - Mar' };
        return map[m] + ' ' + y;
    }

    function build(fromIso, toIso) {
        var out = [];
        function add(date, law, item, period) { if (date >= fromIso && date <= toIso) out.push({ date: date, law: law, item: item, period: period, auto: true }); }

        var y0 = +fromIso.slice(0, 4) - 1, y1 = +toIso.slice(0, 4) + 1;
        for (var y = y0; y <= y1; y++) {
            for (var m = 1; m <= 12; m++) {
                var n = next(y, m), ny = n[0], nm = n[1];
                var per = MON[m - 1] + ' ' + y;
                var qEnd = m % 3 === 0;

                // ---- Monthly ----
                add(m === 3 ? ds(ny, 4, 30) : ds(ny, nm, 7), 'TDS / TCS', 'Deposit of TDS / TCS', per);
                add(ds(ny, nm, 10), 'GST', 'GSTR-7 (TDS under GST)', per);
                add(ds(ny, nm, 10), 'GST', 'GSTR-8 (TCS by e-commerce operators)', per);
                add(ds(ny, nm, 11), 'GST', 'GSTR-1 (Monthly)', per);
                add(ds(ny, nm, 15), 'PF / ESIC', 'PF contribution (ECR)', per);
                add(ds(ny, nm, 15), 'PF / ESIC', 'ESIC contribution', per);
                add(ds(ny, nm, 20), 'GST', 'GSTR-3B (Monthly)', per);
                if (!qEnd) {
                    add(ds(ny, nm, 13), 'GST', 'IFF (QRMP, optional)', per);
                    add(ds(ny, nm, 25), 'GST', 'PMT-06 tax payment (QRMP)', per);
                }

                // ---- Quarterly ----
                if (qEnd) {
                    var q = qLabel(y, m);
                    add(ds(ny, nm, 13), 'GST', 'GSTR-1 (Quarterly - QRMP)', q);
                    add(ds(ny, nm, 18), 'GST', 'CMP-08 (Composition)', q);
                    add(ds(ny, nm, 22), 'GST', 'GSTR-3B (QRMP - Gujarat, Maharashtra)', q);
                    var tdsRet = { 6: [y, 7, 31], 9: [y, 10, 31], 12: [y + 1, 1, 31], 3: [y, 5, 31] }[m];
                    var tcsRet = tdsRet;   // Rule 219(4), Income-tax Rules, 2026: TCS return now has the same dates as TDS
                    add(ds(tdsRet[0], tdsRet[1], tdsRet[2]), 'TDS / TCS', 'Quarterly TDS Return', q);
                    add(ds(tcsRet[0], tcsRet[1], tcsRet[2]), 'TDS / TCS', 'Quarterly TCS Return', q);
                }
            }

            // ---- Yearly (y = calendar year in which the date falls) ----
            var cur = 'FY ' + y + '-' + String(y + 1).slice(2);         // FY starting in April of y
            var prev = 'FY ' + (y - 1) + '-' + String(y).slice(2);      // FY that ended in March of y
            add(ds(y, 6, 15), 'Income Tax', 'Advance Tax - 1st Instalment (15%)', cur);
            add(ds(y, 9, 15), 'Income Tax', 'Advance Tax - 2nd Instalment (45%)', cur);
            add(ds(y, 12, 15), 'Income Tax', 'Advance Tax - 3rd Instalment (75%)', cur);
            add(ds(y, 3, 15), 'Income Tax', 'Advance Tax - 4th Instalment (100%)', fy(y, 3));
            add(ds(y, 7, 31), 'Income Tax', 'Income Tax Return (ITR-1 / ITR-2)', prev);
            add(ds(y, 8, 31), 'Income Tax', 'Income Tax Return (ITR-3 / ITR-4, non-audit)', prev);
            add(ds(y, 9, 30), 'Income Tax', 'Tax Audit Report', prev);
            add(ds(y, 10, 31), 'Income Tax', 'Income Tax Return (audit cases)', prev);
            add(ds(y, 12, 31), 'Income Tax', 'Belated Income Tax Return', prev);
            // Revised return: 12 months from the end of the year (Finance Act, 2026), so it is for the FY before
            add(ds(y, 3, 31), 'Income Tax', 'Revised Income Tax Return', 'FY ' + (y - 2) + '-' + String(y - 1).slice(2));
            add(ds(y, 6, 30), 'GST', 'GSTR-4 (Composition annual return)', prev);   // 30 June from FY 2024-25 (Notification 12/2024-CT)
            add(ds(y, 12, 31), 'GST', 'GSTR-9 / GSTR-9C (Annual Return)', prev);
            add(ds(y, 4, 30), 'ROC / MCA', 'MSME-1 (Half-yearly)', 'Oct ' + (y - 1) + ' - Mar ' + y);
            add(ds(y, 10, 31), 'ROC / MCA', 'MSME-1 (Half-yearly)', 'Apr - Sep ' + y);
            add(ds(y, 5, 30), 'ROC / MCA', 'LLP Form 11 (Annual Return)', prev);
            add(ds(y, 6, 30), 'ROC / MCA', 'DPT-3 (Return of Deposits)', prev);
            add(ds(y, 6, 30), 'ROC / MCA', 'DIR-3 KYC Web (once in 3 years, if due)', prev);   // 3-year cycle from 31 March 2026
            add(ds(y, 9, 30), 'ROC / MCA', 'Annual General Meeting (Companies)', prev);
            add(ds(y, 10, 14), 'ROC / MCA', 'ADT-1 (Auditor Appointment)', prev);
            add(ds(y, 10, 30), 'ROC / MCA', 'AOC-4 (Financial Statements)', prev);
            add(ds(y, 10, 30), 'ROC / MCA', 'LLP Form 8 (Statement of Account)', prev);
            add(ds(y, 11, 29), 'ROC / MCA', 'MGT-7 / MGT-7A (Annual Return)', prev);
            add(ds(y, 7, 15), 'FEMA', 'FLA Return (Foreign Liabilities & Assets)', prev);
        }
        return out;
    }

    /* Upcoming due dates: automatic ones, with manual DUE_DATES entries added or replacing them. */
    function upcoming(manual, daysBack, daysAhead) {
        var t = new Date(); t.setHours(0, 0, 0, 0);
        var from = new Date(t); from.setDate(from.getDate() - (daysBack || 0));
        var to = new Date(t); to.setDate(to.getDate() + (daysAhead || 120));
        var iso = function (d) { return ds(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
        var key = function (r) { return (r.law + '|' + r.item + '|' + r.period).toLowerCase(); };
        var list = build(iso(from), iso(to));
        (manual || []).forEach(function (r) {
            var k = key(r);
            list = list.filter(function (x) { return key(x) !== k; });
            if (r.date >= iso(from) && r.date <= iso(to)) list.push(r);
        });
        // Extensions found automatically, unless your own entry is locked or already as late
        (typeof AUTO_EXT !== 'undefined' ? AUTO_EXT : []).forEach(function (e) {
            var k = key(e);
            var mine = (manual || []).filter(function (r) { return key(r) === k; })[0];
            if (mine && (mine.lock || mine.date >= e.date)) return;
            list = list.filter(function (x) { return key(x) !== k; });
            if (e.date >= iso(from) && e.date <= iso(to)) list.push({ date: e.date, law: e.law, item: e.item, period: e.period, was: e.from, link: e.link, official: e.official });
        });
        return list.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.law < b.law ? -1 : 1; });
    }

    return { build: build, upcoming: upcoming, short: SH };
})();
