// ======إتمام الطلب (checkout.html) :: start======
document.addEventListener('DOMContentLoaded', function () {
    function byId(id) { return document.getElementById(id); }
    var form = byId('payForm'), msg = byId('payMsg'), page = byId('payPage');
    var link = '', total = null;

    // حسب السلة: فاضية، أو تعبئة، أو جاهز
    function view(name) {
        page.dataset.view = name;
        byId('payEmpty').hidden = name !== 'empty';
        byId('payFill').hidden = name !== 'fill';
        byId('payDone').hidden = name !== 'done';
    }
    function draw() {
        var keys = Object.keys(Kanan.cart);
        if (page.dataset.view !== 'done' || !keys.length) view(keys.length ? 'fill' : 'empty');
        var sum = 0, missing = false; // إذا في أكلة بدون سعر ما بينحسب المجموع
        keys.forEach(function (k) {
            var p = readKey(k).price;
            if (p === null) { missing = true; } else { sum += p * Kanan.cart[k]; }
        });
        byId('payTotal').textContent = money(total = missing ? null : sum);
    }
    document.addEventListener('cart', draw);
    draw();

    // توصيل أو استلام
    function way() { return form.elements.way.value; }
    form.addEventListener('change', function () {
        var home = way() === 'delivery';
        byId('payAddressBox').hidden = !home;
        byId('payAddress').required = home;
        byId('payClockBox').hidden = form.elements.when.value !== 'later';
        byId('payClock').required = form.elements.when.value === 'later';
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!Kanan.check(form)) {
            msg.className = 'm6 error';
            msg.textContent = 'في خانات ناقصة أو رقم جوال مش صحيح. كمّلها عشان نجهّز الطلب.';
            return;
        }
        msg.textContent = '';
        var home = way() === 'delivery', note = byId('payNote').value.trim();
        var text = 'مرحبا، بدي أطلب:\n' + Object.keys(Kanan.cart).map(function (k) {
            var r = readKey(k);
            return Kanan.cart[k] + ' × ' + r.name + (r.note ? ' (' + r.note + ')' : '');
        }).join('\n') + '\n\nالاسم: ' + byId('payName').value.trim() + '\nالجوال: ' + byId('payPhone').value.trim() +
            '\n' + (home ? 'توصيل على: ' + byId('payAddress').value.trim() : 'استلام من المطعم') +
            '\nالوقت: ' + (form.elements.when.value === 'later' ? 'اليوم الساعة ' + byId('payClock').value : 'بأسرع وقت') +
            (total === null ? '' : '\nالمجموع: ' + byId('payTotal').textContent) + (note ? '\nملاحظات: ' + note : '');
        link = Kanan.waLink(text);
        byId('payAgain').href = link;
        view('done');
        scrollTo({ top: 0, behavior: 'auto' });
        byId('payDoneTitle').focus({ preventScroll: true });
        window.open(link, '_blank', 'noopener');
    });
    byId('payBack').addEventListener('click', function () { view('fill'); });
    byId('payClear').addEventListener('click', function () { Kanan.clear(); });
});
// ======إتمام الطلب (checkout.html) :: end======
