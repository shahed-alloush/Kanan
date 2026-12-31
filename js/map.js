// ======خريطة الأكل (map.html) :: start======
(function () {
    function byId(id) { return document.getElementById(id); }
    var NS = 'http://www.w3.org/2000/svg';
    var pins = byId('mapPins'), route = byId('mapRoute'), tabs = byId('mapTabs'), card = byId('mapCard');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var ids = Object.keys(CITIES);
    var asked = new URLSearchParams(location.search).get('city');
    var at = '';

    // دبوس لكل مدينة على شكل قنطرة
    ids.forEach(function (c, i) {
        var t = CITIES[c], left = t.side === 'l';
        var g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'pin');
        g.setAttribute('data-city', c);
        g.style.setProperty('--i', i);
        g.innerHTML = '<g transform="translate(' + t.x + ' ' + t.y + ')"><circle class="hit" cy="-10" r="27"/><g class="mark">' +
            '<path class="arch" d="M0 0-11-12V-24a11 11 0 0 1 22 0V-12Z"/><circle class="dot" cy="-23" r="4.5"/></g>' +
            '<text x="' + (left ? -18 : 18) + '" y="-12" text-anchor="' + (left ? 'end' : 'start') + '" direction="ltr">' + t.name + '</text></g>';
        g.addEventListener('click', function () { go(c); });
        pins.appendChild(g);
    });
    // نفس المدن كأزرار، عشان الكيبورد وقارئ الشاشة
    tabs.innerHTML = ids.map(function (c) { return '<button type="button" data-v="' + c + '">' + CITIES[c].name + '</button>'; }).join('');
    tabs.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (b) go(b.dataset.v);
    });

    // خيط بيتخيّط من المدينة القديمة للجديدة
    function stitch(a, b) {
        var dx = b.x - a.x, dy = b.y - a.y;
        route.setAttribute('d', 'M' + a.x + ' ' + a.y + 'Q' + (a.x + dx / 2 - dy * 0.25) + ' ' + (a.y + dy / 2 + dx * 0.25) + ' ' + b.x + ' ' + b.y);
        if (calm.matches || !route.animate) return;
        var len = route.getTotalLength();
        // القناع بينرسم، فبيبيّن الخيط المقطّع غرزة غرزة
        var mask = byId('mapRouteMask');
        mask.setAttribute('d', route.getAttribute('d'));
        mask.style.strokeDasharray = len;
        mask.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 700, easing: 'ease-out', fill: 'both' });
    }
    function go(c, first) {
        if (c === at) return;
        if (at) stitch(CITIES[at], CITIES[c]);
        at = c;
        Array.prototype.forEach.call(pins.children, function (g) { g.classList.toggle('active', g.dataset.city === c); });
        Array.prototype.forEach.call(tabs.children, function (b) {
            b.classList.toggle('active', b.dataset.v === c);
            b.setAttribute('aria-pressed', b.dataset.v === c);
        });
        var list = Object.keys(DISHES).filter(function (id) { return DISHES[id].city === c; });
        // الأكلة اللي إلها صورة بتيجي أول
        list.sort(function (a, b) { return !!(DISHES[b].img || DISHES[b].src) - !!(DISHES[a].img || DISHES[a].src); });
        var d = DISHES[list[0]];
        card.innerHTML = '<a class="a1" href="dish.html?id=' + list[0] + '" tabindex="-1" aria-hidden="true">' + photo(d, 900, 760) + '</a>' +
            '<div class="a2"><h2 class="p1">' + CITIES[c].name + '</h2><p class="p2">' + CITIES[c].text + '</p><ul>' +
            list.map(function (id) {
                return '<li><div><h3><a href="dish.html?id=' + id + '">' + DISHES[id].name + '</a></h3><p>' + DISHES[id].short + '</p></div>' +
                    '<button type="button" data-add="' + id + '" aria-label="أضف ' + DISHES[id].name + ' للطلب">+</button></li>';
            }).join('') + '</ul></div>';
        card.classList.remove('in');
        void card.offsetWidth;
        card.classList.add('in');
        if (!first) { try { history.replaceState(null, '', '?city=' + c); } catch (e) {} }
    }
    go(CITIES.hasOwnProperty(asked) ? asked : 'jenin', true);
})();
// ======خريطة الأكل (map.html) :: end======
