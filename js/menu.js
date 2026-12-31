// ======صفحة المنيو الكامل (menu.html) :: start======
(function () {
    var grid = document.getElementById('menuGrid');
    var search = document.getElementById('menuSearch');
    var count = document.getElementById('menuCount');
    var empty = document.getElementById('menuEmpty');
    var cats = document.getElementById('menuCats');
    var towns = document.getElementById('menuCities');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var ids = Object.keys(DISHES);

    // الفلتر الحالي بيضل بالرابط، مثال: menu.html?cat=lunch&city=gaza
    var url = new URLSearchParams(location.search);
    var state = {
        cat: CATS.some(function (c) { return c.id === url.get('cat'); }) ? url.get('cat') : '',
        city: CITIES.hasOwnProperty(url.get('city')) ? url.get('city') : '',
        q: url.get('q') || ''
    };

    function chip(id, name) { return '<button type="button" data-v="' + id + '">' + name + '</button>'; }
    cats.innerHTML = chip('', 'الكل') + CATS.map(function (c) { return chip(c.id, c.name); }).join('');
    towns.innerHTML = chip('', 'كل المدن') + Object.keys(CITIES).map(function (c) { return chip(c, CITIES[c].name); }).join('');
    grid.innerHTML = ids.map(dishCard).join('');
    search.value = state.q;
    var cards = Array.prototype.slice.call(grid.children);

    // البحث ما بيفرق معه الهمزات والتشكيل: "مسخن" بتلاقي "مسخّن"
    function plain(t) {
        return t.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase().trim();
    }
    function match(id) {
        var d = DISHES[id];
        if (state.cat && d.cat !== state.cat) return false;
        if (state.city && d.city !== state.city) return false;
        var text = plain([d.name, d.short, d.city ? CITIES[d.city].name : ''].concat(d.ingredients).join(' '));
        return plain(state.q).split(/\s+/).every(function (w) { return text.indexOf(w) > -1; });
    }
    function mark(box, v) {
        Array.prototype.forEach.call(box.children, function (b) {
            b.classList.toggle('active', b.dataset.v === v);
            b.setAttribute('aria-pressed', b.dataset.v === v);
        });
    }
    function plural(n) {
        if (!n) return '';
        return n === 1 ? 'أكلة وحدة' : n === 2 ? 'أكلتين' : n <= 10 ? n + ' أكلات' : n + ' أكلة';
    }
    function apply(first) {
        // الكروت بتزحلق لمكانها الجديد بدل ما تنط
        var move = !first && !calm.matches && grid.animate;
        var old = cards.map(function (c) { return c.hidden ? null : c.getBoundingClientRect(); });
        var n = 0;
        cards.forEach(function (c) {
            c.hidden = !match(c.dataset.id);
            if (!c.hidden) n++;
        });
        if (move) {
            cards.forEach(function (c, i) {
                if (c.hidden) return;
                var b = c.getBoundingClientRect(), a = old[i];
                var from = a ? { transform: 'translate(' + (a.left - b.left) + 'px, ' + (a.top - b.top) + 'px)' } : { opacity: 0, transform: 'scale(0.8)' };
                c.animate([from, { opacity: 1, transform: 'none' }], { duration: 550, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
            });
        }
        count.textContent = plural(n);
        empty.hidden = n > 0;
        mark(cats, state.cat);
        mark(towns, state.city);
        var q = new URLSearchParams();
        ['cat', 'city', 'q'].forEach(function (k) { if (state[k]) q.set(k, state[k]); });
        try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '')); } catch (e) {}
    }
    function pick(box, key) {
        box.addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            state[key] = b.dataset.v;
            apply();
        });
    }
    pick(cats, 'cat');
    pick(towns, 'city');
    search.addEventListener('input', function () { state.q = search.value; apply(); });
    document.getElementById('menuReset').addEventListener('click', function () {
        state = { cat: '', city: '', q: '' };
        search.value = '';
        apply();
        search.focus();
    });
    apply(true);
})();
// ======صفحة المنيو الكامل (menu.html) :: end======
