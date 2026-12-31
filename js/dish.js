// ======صفحة الأكلة (dish.html?id=...) :: start======
(function () {
    function byId(id) { return document.getElementById(id); }
    var id = new URLSearchParams(location.search).get('id') || 'musakhan';
    if (!Object.prototype.hasOwnProperty.call(DISHES, id)) {
        byId('dishPage').hidden = true;
        byId('dishMissing').hidden = false;
        return;
    }
    var d = DISHES[id];
    var city = d.city && CITIES[d.city];
    var qty = 1;

    document.title = d.name + ' | كنعان';
    byId('dishName').textContent = d.name;
    byId('dishShort').textContent = d.short;
    byId('dishStory').textContent = d.story;
    byId('dishPhoto').innerHTML = photo(d, 1000, 1250);
    byId('dishSteam').hidden = !d.hot;
    if (city) {
        byId('dishCity').textContent = 'من ' + city.name;
        byId('dishCity').href = 'map.html?city=' + d.city;
    } else {
        byId('dishCity').hidden = true;
    }
    byId('dishIngredients').innerHTML = d.ingredients.map(function (n) { return '<li data-anim="row">' + n + '</li>'; }).join('');
    byId('dishWith').innerHTML = d.with.map(dishCard).join('');

    // ---------- الحجم والإضافات ----------
    var sizes = d.sizes || [{ name: 'حجم واحد' }];
    byId('dishSizes').innerHTML = sizes.map(function (s, i) {
        return '<label><input type="radio" name="size" value="' + i + '"' + (i ? '' : ' checked') + '><span>' + s.name + '</span></label>';
    }).join('');
    byId('dishExtras').innerHTML = (d.extras || []).map(function (x, i) {
        var plus = x.price === 0 ? '' : ' <small>' + (x.price ? '+' + money(x.price) : '') + '</small>';
        return '<label><input type="checkbox" value="' + i + '"><span>' + x.name + plus + '</span></label>';
    }).join('');

    var add = byId('dishAdd');
    function draw() {
        var size = Number(document.querySelector('#dishSizes input:checked').value);
        var extras = Array.prototype.map.call(document.querySelectorAll('#dishExtras input:checked'), function (i) { return i.value; });
        var key = makeKey(id, size, extras);
        var one = readKey(key).price;
        byId('dishQty').textContent = qty;
        byId('dishPrice').textContent = money(one === null ? null : one * qty);
        // custom.js بيقرأ هدول لما ينضغط الزر
        add.dataset.add = key;
        add.dataset.qty = qty;
    }
    byId('dishOptions').addEventListener('change', draw);
    byId('dishLess').addEventListener('click', function () { qty = Math.max(1, qty - 1); draw(); });
    byId('dishMore').addEventListener('click', function () { qty = Math.min(50, qty + 1); draw(); });
    add.addEventListener('click', function () {
        byId('dishAdded').hidden = false;
        byId('dishAdded').classList.remove('pop');
        void byId('dishAdded').offsetWidth;
        byId('dishAdded').classList.add('pop');
    });
    draw();

    // ---------- تقريب الصورة ----------
    // الماوس بيتحرك فوق الصورة وبتكبر مكانه، وعلى الجوال بتكبسي عليها
    var frame = byId('dishPhoto');
    function aim(e) {
        var b = frame.getBoundingClientRect();
        frame.style.setProperty('--zx', ((e.clientX - b.left) / b.width * 100).toFixed(1) + '%');
        frame.style.setProperty('--zy', ((e.clientY - b.top) / b.height * 100).toFixed(1) + '%');
    }
    if (d.img || d.src) {
        frame.classList.add('can-zoom');
        frame.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { aim(e); frame.classList.add('zoom'); } });
        frame.addEventListener('pointerleave', function () { frame.classList.remove('zoom'); });
        frame.addEventListener('click', function (e) { if (e.pointerType !== 'mouse') { aim(e); frame.classList.toggle('zoom'); } });
    }
})();
// ======صفحة الأكلة (dish.html?id=...) :: end======
