/*
 * Common header, footer and WhatsApp button for the inner pages
 * (updates.html, downloads.html, blog.html, post.html).
 * NOTE: If you change the menu here, also change it in index.html.
 */
(function () {
    var page = document.body.getAttribute('data-page') || '';

    var menu = [
        { href: 'index.html#home', label: 'Home' },
        { href: 'index.html#about', label: 'About Us' },
        { href: 'index.html#services', label: 'Services' },
        { href: 'index.html#industries', label: 'Industries' },
        { href: 'index.html#team', label: 'Our Team' },
        { href: 'updates.html', label: 'Updates', key: 'updates' },
        { href: 'downloads.html', label: 'Downloads', key: 'downloads' },
        { href: 'blog.html', label: 'Blog', key: 'blog' },
        { href: 'index.html#contact', label: 'Contact' }
    ];

    var links = menu.map(function (m) {
        var active = m.key && m.key === page ? ' active' : '';
        return '<li class="nav-item"><a class="nav-link' + active + '" href="' + m.href + '">' + m.label + '</a></li>';
    }).join('');

    var header =
        '<header class="header-section">' +
        '<div class="container d-flex justify-content-between align-items-center">' +
        '<a class="navbar-brand d-flex align-items-center" href="index.html" style="text-decoration:none;">' +
        '<img src="logo.png" alt="CA India Logo" style="height:65px;width:auto;margin-right:15px;">' +
        '<div class="d-flex flex-column justify-content-center">' +
        '<span style="display:block;line-height:1;font-weight:800;font-size:1.8rem;color:var(--primary-navy);letter-spacing:0.5px;">DHANANI &amp; JAIN</span>' +
        '<span class="icai-reg-tag" style="font-size:0.85rem;margin-top:5px;">Chartered Accountants | ICAI REG NO: 0152658W, RBI UCN REG NO: 1021281</span>' +
        '</div></a>' +
        '<nav class="navbar navbar-expand-xl">' +
        '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>' +
        '<div class="collapse navbar-collapse" id="navbarNav"><ul class="navbar-nav">' + links + '</ul></div>' +
        '</nav></div></header>';

    var footer =
        '<footer class="footer-section"><div class="container text-center">' +
        '<p class="mb-2 fw-bold" style="letter-spacing:0.5px;color:rgba(255,255,255,0.9);">&copy; ' + new Date().getFullYear() + ' DHANANI &amp; JAIN. All Rights Reserved.</p>' +
        '<p class="mb-1 small">"With a commitment to quality, compliance, and strategic insight, we strive to be a trusted partner in our clients\u2019 growth journey".</p>' +
        '</div></footer>' +
        '<a href="https://wa.me/919687167883" class="whatsapp-float" target="_blank" rel="noopener">' +
        '<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" width="50" height="50" alt="WhatsApp"></a>';

    var h = document.getElementById('site-header');
    var f = document.getElementById('site-footer');
    if (h) h.outerHTML = header;
    if (f) f.outerHTML = footer;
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
    filters: function (el, items, onPick) {
        var cats = ['All'];
        items.forEach(function (i) { if (cats.indexOf(i.category) < 0) cats.push(i.category); });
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
