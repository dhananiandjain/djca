/*
 * Common top bar, header, footer and WhatsApp button for every page.
 * The menu is set here only once: change it here and every page changes.
 */

(function () {
    var page = document.body.getAttribute('data-page') || '';
    var home = page === 'home' ? '' : 'index.html';

    var menu = [
        { href: home + '#home', label: 'Home' },
        { href: home + '#about', label: 'About Us' },
        { href: 'services.html', label: 'Services', key: 'services' },
        { href: home + '#industries', label: 'Industries' },
        { href: home + '#team', label: 'Our Team' },
        { href: 'updates.html', label: 'Updates', key: 'updates' },
        { href: 'downloads.html', label: 'Downloads', key: 'downloads' },
        { href: 'blog.html', label: 'Blog', key: 'blog' },
        { href: home + '#contact', label: 'Contact' }
    ];

    var ico = {
        phone: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>'
    };

    var links = menu.map(function (m) {
        var active = m.key && m.key === page ? ' active' : '';
        return '<li><a class="nav-link' + active + '" href="' + m.href + '">' + m.label + '</a></li>';
    }).join('');

    var header =
        '<div class="topbar"><div class="container">' +
        '<div class="tb-left">ICAI Reg. No. 0152658W &nbsp;&middot;&nbsp; RBI UCN Reg. No. 1021281 &nbsp;&middot;&nbsp; Surat &amp; Mumbai</div>' +
        '<div class="tb-right">' +
        '<a href="careers.html">Careers</a>' +
        '<a href="tel:+919687167883">' + ico.phone + '+91 9687167883</a>' +
        '<a class="tb-mail" href="mailto:info@djca.in">' + ico.mail + 'info@djca.in</a>' +
        '</div></div></div>' +
        '<header class="header-section" id="site-top"><div class="container">' +
        '<a class="brand" href="' + (home || '#home') + '">' +
        '<img src="logo.png" alt="CA India Logo">' +
        '<span class="brand-text"><span class="brand-name">DHANANI &amp; JAIN</span>' +
        '<span class="brand-kicker">Chartered Accountants</span>' +
        '<span class="brand-reg">ICAI REG NO: 0152658W, RBI UCN REG NO: 1021281</span></span></a>' +
        '<button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false"><span></span></button>' +
        '<nav class="main-nav"><ul>' + links + '</ul>' +
        '<a class="btn-gold btn-sm-pill nav-cta" href="appointment.html">Book Appointment <span class="arrow">&rarr;</span></a>' +
        '</nav></div></header>';

    var footer =
        '<footer class="site-footer"><div class="container"><div class="row g-5">' +
        '<div class="col-lg-4"><div class="f-brand"><img src="logo.png" alt="CA India Logo"><span>DHANANI &amp; JAIN</span></div>' +
        '<p class="mb-1">Chartered Accountants | ICAI REG NO: 0152658W, RBI UCN REG NO: 1021281</p>' +
        '<p class="f-quote">"With a commitment to quality, compliance, and strategic insight, we strive to be a trusted partner in our clients\u2019 growth journey".</p></div>' +
        '<div class="col-6 col-lg-2"><h6>Firm</h6><ul>' +
        '<li><a href="' + home + '#about">About Us</a></li><li><a href="services.html">Services</a></li>' +
        '<li><a href="' + home + '#industries">Industries</a></li><li><a href="' + home + '#team">Our Team</a></li>' +
        '<li><a href="careers.html">Careers &amp; Articleship</a></li></ul></div>' +
        '<div class="col-6 col-lg-2"><h6>Resources</h6><ul>' +
        '<li><a href="updates.html">Updates &amp; Due Dates</a></li><li><a href="downloads.html">Downloads</a></li>' +
        '<li><a href="blog.html">Blog</a></li><li><a href="appointment.html">Book Appointment</a></li>' +
        '<li><a href="useful-links.html">Useful Links</a></li><li><a href="sitemap.html">Sitemap</a></li></ul></div>' +
        '<div class="col-lg-4"><h6>Contact</h6><ul>' +
        '<li><b style="color:#fff;font-weight:600;">Head Office (Surat):</b><br>4054, Trade House, Opp. Man Darwaja, Ring Road, Surat- 395002, Gujarat, India.</li>' +
        '<li><b style="color:#fff;font-weight:600;">Branch Office (Mumbai):</b><br>901 A Wing, Minerva Heights, Nahur Gaon, Mulund West, Mumbai \u2013 400080, Maharashtra, India.</li>' +
        '<li><a href="tel:+919687167883">+91 9687167883</a> / <a href="tel:+919712744487">+91 9712744487</a></li>' +
        '<li><a href="mailto:info@djca.in">info@djca.in</a></li></ul></div>' +
        '</div><div class="f-bottom"><span>&copy; 2026 DHANANI &amp; JAIN. All Rights Reserved.</span>' +
        '<span class="visit-count" id="visit-count" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Total visits: <b id="visit-num"></b></span>' +
        '<span class="f-links"><a href="useful-links.html">Useful Links</a><a href="sitemap.html">Sitemap</a><a href="disclaimer.html">Disclaimer &amp; Privacy</a><a href="#site-top">Back to top &uarr;</a></span></div></div></footer>' +
        '<a href="https://wa.me/919687167883" class="whatsapp-float" target="_blank" rel="noopener" aria-label="WhatsApp">' +
        '<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp"></a>';

    var h = document.getElementById('site-header');
    var f = document.getElementById('site-footer');
    if (h) h.outerHTML = header;
    if (f) f.outerHTML = footer;

    // WhatsApp button: a short menu, each choice opening a chat with a message already written for that page.
    // Without JavaScript the button is still a plain link to the chat.
    (function () {
        var OFFICE = '919687167883';      // enquiries
        var DOCS = '912613637519';        // automated document service, for registered clients only
        var SERVICES = ['GST', 'Income Tax / ITR', 'TDS / TCS', 'Audit', 'Company / LLP (ROC)', 'Accounting', 'Trademark / IPR', 'Other'];
        var btn = document.querySelector('.whatsapp-float');
        if (!btn) return;
        var panel = document.createElement('div');
        panel.className = 'wa-panel'; panel.id = 'wa-panel'; panel.hidden = true;
        panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Chat on WhatsApp');
        btn.parentNode.insertBefore(panel, btn);
        btn.setAttribute('role', 'button'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'wa-panel');

        function chat(msg) {
            return 'https://wa.me/' + OFFICE + '?text=' + encodeURIComponent('Hello DHANANI & JAIN,\n' + msg + '\n\nName: \nCity: ');
        }
        function row(title, note, href) {
            var out = /^https:/.test(href);
            return '<a class="wa-opt" href="' + DJ.esc(href) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '><b>' + DJ.esc(title) + '</b><small>' + DJ.esc(note) + '</small></a>';
        }
        // The choice that fits what the visitor is reading
        function here() {
            var post = document.getElementById('post-title');
            if (post && post.textContent !== 'Article not found') return row('Ask about this article', post.textContent, chat('I read this article on your website and have a question: "' + post.textContent + '"'));
            if (page === 'services') {
                var now = null;
                document.querySelectorAll('.svc-block').forEach(function (b) { if (!now || b.getBoundingClientRect().top < window.innerHeight * 0.5) now = b; });
                var name = now && now.querySelector('h2').textContent;
                if (name) return row('Ask about ' + name, 'The service you are reading about', chat('I would like to know more about your service: ' + name + '.'));
            }
            if (page === 'careers') return row('Careers / articleship', 'Ask about working with us', chat('I would like to ask about careers / articleship.'));
            if (page === 'downloads') return row('Help with a form or checklist', 'Ask about the documents you need', chat('I need help with a form or checklist on your website.'));
            return '';
        }
        function menu() {
            panel.innerHTML = '<div class="wa-head"><b>Chat on WhatsApp</b><button type="button" class="wa-x" aria-label="Close">&times;</button></div>' +
                '<div class="wa-body">' + here() +
                '<button type="button" class="wa-opt" data-go="services"><b>New enquiry</b><small>Choose a service and message our team</small></button>' +
                row('Book an appointment', 'Surat, Mumbai, video or phone call', 'appointment.html') +
                row('Get my documents', 'Registered clients: message from your registered mobile number', 'https://wa.me/' + DOCS) +
                row('Question on a due date', 'GST, Income Tax, TDS, ROC and more', chat('I have a question about a due date.')) +
                '</div><p class="wa-note">Please do not send passwords or OTPs on WhatsApp.</p>';
        }
        function services() {
            panel.innerHTML = '<div class="wa-head"><button type="button" class="wa-x" data-go="menu" aria-label="Back">&larr;</button><b>What is it about?</b><button type="button" class="wa-x" aria-label="Close">&times;</button></div>' +
                '<div class="wa-body wa-chips">' + SERVICES.map(function (s) {
                    return '<a href="' + DJ.esc(chat(s === 'Other' ? 'I have an enquiry.' : 'I have an enquiry about ' + s + '.')) + '" target="_blank" rel="noopener">' + DJ.esc(s) + '</a>';
                }).join('') + '</div><p class="wa-note">Your message opens ready to send. Add your name and city.</p>';
        }
        function show(open, focusBtn) {
            if (open) menu();
            panel.hidden = !open;
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open) panel.querySelector('.wa-opt').focus({ preventScroll: true });
            else if (focusBtn) btn.focus({ preventScroll: true });
        }
        btn.addEventListener('click', function (e) { e.preventDefault(); show(panel.hidden, true); });
        btn.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); show(panel.hidden, true); } });
        panel.addEventListener('click', function (e) {
            e.stopPropagation();
            var b = e.target.closest('button');
            if (b && b.getAttribute('data-go') === 'services') { services(); panel.querySelector('.wa-chips a').focus({ preventScroll: true }); }
            else if (b && b.getAttribute('data-go') === 'menu') show(true);
            else if (b || e.target.closest('a')) show(false, !!b);
        });
        document.addEventListener('click', function (e) { if (!panel.hidden && !btn.contains(e.target)) show(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) show(false, true); });
    })();

    // Visitor counter (free Abacus counter, no account). Each browser is counted once a day.
    // Visits from a local preview (localhost) only read the number and do not add to it.
    (function () {
        var box = document.getElementById('visit-count');
        if (!box || !window.fetch) return;
        var url = 'https://abacus.jasoncameron.dev/';
        var key = 'djca-in/site-visits';
        var today = new Date().toDateString(), seen = null;
        try { seen = localStorage.getItem('djca-visit-day'); } catch (e) {}
        var local = /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:';
        var add = !local && seen !== today;
        fetch(url + (add ? 'hit/' : 'get/') + key)
            .then(function (r) { return r.ok ? r.json() : r.status === 404 ? { value: 0 } : null; })
            .then(function (d) {
                if (!d || typeof d.value !== 'number') return;
                if (add) { try { localStorage.setItem('djca-visit-day', today); } catch (e) {} }
                document.getElementById('visit-num').textContent = d.value.toLocaleString('en-IN');
                box.hidden = false;
            })
            .catch(function () {});
    })();

    // Mobile menu
    var hdr = document.querySelector('.header-section');
    var btn = document.querySelector('.nav-toggle');
    if (hdr && btn) {
        btn.addEventListener('click', function () {
            var open = hdr.classList.toggle('nav-open');
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        hdr.querySelectorAll('.main-nav a').forEach(function (a) {
            a.addEventListener('click', function () { hdr.classList.remove('nav-open'); btn.setAttribute('aria-expanded', 'false'); });
        });
        var onScroll = function () { hdr.classList.toggle('scrolled', window.scrollY > 10); };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Fade-in on scroll
    document.addEventListener('DOMContentLoaded', function () {
        var els = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
        }, { threshold: 0.12 });
        els.forEach(function (e) { io.observe(e); });
    });
})();

/* Small helpers used by the pages */
var DJ = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    parse: function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); },
    fmt: function (s) { var d = DJ.parse(s); return d.getDate() + ' ' + DJ.months[d.getMonth()] + ' ' + d.getFullYear(); },
    today: function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); },
    isNew: function (s) { return (DJ.today() - DJ.parse(s)) / 86400000 <= 15; },
    esc: function (t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; },
    byDateDesc: function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; },
    /* Firm updates (data/updates.js) + automatic official news (data/news.js), newest first */
    allUpdates: function () {
        var firm = (typeof UPDATES !== 'undefined' ? UPDATES : []).map(function (u) { return Object.assign({ source: 'DHANANI & JAIN' }, u); });
        var news = typeof NEWS !== 'undefined' ? NEWS : [];
        var ext = typeof AUTO_EXT !== 'undefined' ? AUTO_EXT : [];
        // an update written about the old date (extItem) goes once that date is extended
        firm = firm.filter(function (u) { return !u.extItem || !ext.some(function (e) { return e.item === u.extItem; }); });
        var extended = ext.map(function (e) {
            return {
                date: e.announced, category: e.law === 'TDS / TCS' ? 'TDS' : e.law, source: e.source, link: e.link, press: !e.official,
                title: 'Due date extended to ' + DJ.fmt(e.date) + ': ' + e.item + (/^\D+$/.test(e.period) ? '' : ', ' + e.period),
                text: 'Earlier due date: ' + DJ.fmt(e.from) + '.' + (e.official ? '' : ' As reported in the press; please check the official notification.')
            };
        });
        return extended.concat(firm, news).sort(DJ.byDateDesc);
    },
    /* Blog = articles written by the firm (data/blog.js) + an automatic weekly digest built from
       the official news (data/news.js). A new digest post appears by itself every week. */
    weeklyDigests: function (maxWeeks) {
        if (typeof NEWS === 'undefined' || !NEWS.length) return [];
        var weeks = {};
        NEWS.forEach(function (n) {
            var d = DJ.parse(n.date);
            var mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
            var k = mon.getFullYear() + '-' + ('0' + (mon.getMonth() + 1)).slice(-2) + '-' + ('0' + mon.getDate()).slice(-2);
            (weeks[k] = weeks[k] || []).push(n);
        });
        var order = ['GST', 'Income Tax', 'TDS', 'ROC / MCA', 'RBI', 'FEMA', 'SEBI'];
        return Object.keys(weeks).sort().reverse().slice(0, maxWeeks || 8).map(function (k) {
            var items = weeks[k];
            var start = DJ.parse(k), end = new Date(start); end.setDate(start.getDate() + 6);
            var range = start.getDate() + ' ' + DJ.months[start.getMonth()] + ' \u2013 ' + DJ.fmt(DJ.iso(end));
            var latest = items.map(function (i) { return i.date; }).sort().pop();
            var cats = order.filter(function (c) { return items.some(function (i) { return i.category === c; }); });
            var body = '<p>A summary of the official updates published during the week of ' + DJ.esc(range) +
                '. Each item links to the original notification or announcement.</p>' +
                cats.map(function (c) {
                    return '<h2>' + DJ.esc(c) + '</h2><ul>' + items.filter(function (i) { return i.category === c; }).map(function (i) {
                        return '<li><a href="' + DJ.esc(i.link) + '" target="_blank" rel="noopener">' + DJ.esc(i.title) + '</a> <small>(' + DJ.fmt(i.date) + ', ' + DJ.esc(i.source) + ')</small></li>';
                    }).join('') + '</ul>';
                }).join('');
            return {
                slug: 'weekly-update-' + k,
                title: 'Weekly Regulatory Update: ' + range,
                date: latest,
                author: 'DHANANI & JAIN',
                category: 'Weekly Update',
                summary: items.length + ' official update' + (items.length > 1 ? 's' : '') + ' on ' + cats.join(', ') + '.',
                body: body,
                auto: true
            };
        });
    },
    /* An article's own page if it has one (data/articles.js), otherwise the general article page */
    postUrl: function (p) {
        var own = typeof ARTICLE_PAGES !== 'undefined' && ARTICLE_PAGES.indexOf(p.slug) >= 0;
        return own ? 'article-' + p.slug + '.html' : 'post.html?p=' + encodeURIComponent(p.slug);
    },
    allPosts: function () {
        var own = typeof POSTS !== 'undefined' ? POSTS : [];
        return own.concat(DJ.weeklyDigests(8)).sort(DJ.byDateDesc);
    },
    /* Send a form to Formspree without leaving the page */
    ajaxForm: function (formId, boxId, btnId, okText) {
        var form = document.getElementById(formId), box = document.getElementById(boxId), btn = document.getElementById(btnId);
        var label = btn.innerHTML;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            box.className = 'form-msg';
            if (!form.checkValidity()) { form.reportValidity(); return; }
            btn.disabled = true; btn.textContent = 'Sending...';
            fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
                .then(function (r) {
                    if (!r.ok) throw new Error();
                    box.className = 'form-msg ok'; box.textContent = okText; form.reset();
                })
                .catch(function () {
                    box.className = 'form-msg err';
                    box.textContent = 'Sorry, this could not be sent. Please call us on +91 9687167883 or email info@djca.in.';
                })
                .then(function () { btn.disabled = false; btn.innerHTML = label; });
        });
    },
    iso: function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); },
    newsStamp: function () {
        if (typeof NEWS_UPDATED === 'undefined') return '';
        var d = new Date(NEWS_UPDATED);
        return isNaN(d) ? '' : d.getDate() + ' ' + DJ.months[d.getMonth()] + ' ' + d.getFullYear() + ', ' +
            d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    },
    filters: function (el, items, onPick, order) {
        var cats = ['All'];
        items.forEach(function (i) { if (cats.indexOf(i.category) < 0) cats.push(i.category); });
        if (order) cats.sort(function (a, b) {
            var x = order.indexOf(a), y = order.indexOf(b);
            return (x < 0 ? 99 : x) - (y < 0 ? 99 : y);
        });
        el.innerHTML = cats.map(function (c, n) {
            return '<button type="button" class="filter-btn' + (n === 0 ? ' active' : '') + '" data-cat="' + DJ.esc(c) + '">' + DJ.esc(c) + '</button>';
        }).join('');
        el.addEventListener('click', function (e) {
            var b = e.target.closest('.filter-btn');
            if (!b) return;
            el.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
            onPick(b.getAttribute('data-cat'));
        });
    }
};
