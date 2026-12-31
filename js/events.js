// ======العزايم والمناسبات (events.html) :: start======
// الحسبة: كل كم شخص بيلزمهم سدر / جاط سلطة / صينية كنافة. عدّلي الأرقام حسب المطعم
var PER_SIDR = 10;
var PER_SALAD = 10;
var PER_KNAFEH = 25;

document.addEventListener('DOMContentLoaded', function () {
    function byId(id) { return document.getElementById(id); }
    var range = byId('evGuests'), hall = byId('evHall'), form = byId('evForm'), msg = byId('evMsg');
    var guests = 60, dish = 'musakhan', shown = 0;

    // 1 سدر، 2 سدرين، 3-10 سدور، 11+ سدر
    function count(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : n + ' ' + (n % 100 >= 3 && n % 100 <= 10 ? few : many); }
    function people(n) { return count(n, 'شخص', 'شخصين', 'أشخاص', 'شخص'); }

    byId('evDishes').innerHTML = ['musakhan', 'maqluba', 'qidreh'].map(function (id) {
        return '<label><input type="radio" name="evDish" value="' + id + '"' + (id === dish ? ' checked' : '') + '>' +
            '<span class="a1">' + photo(DISHES[id], 500, 620) + '</span><span class="p1">' + DISHES[id].name + '</span></label>';
    }).join('');

    // سدر حواليه الكراسي
    function tray(seats) {
        var s = '';
        for (var i = 0; i < PER_SIDR; i++) {
            var a = i / PER_SIDR * Math.PI * 2 - Math.PI / 2;
            s += '<circle class="' + (i < seats ? 'seat' : 'seat free') + '" cx="' + (50 + Math.cos(a) * 41).toFixed(1) + '" cy="' + (50 + Math.sin(a) * 41).toFixed(1) + '" r="6.5"/>';
        }
        return '<svg viewBox="0 0 100 100" aria-hidden="true">' + s + '<circle class="rim" cx="50" cy="50" r="28"/><circle class="food" cx="50" cy="50" r="22"/>' +
            '<path class="star" d="M50 34l4.500 11.500L66 50l-11.500 4.500L50 66l-4.500-11.500L34 50l11.500-4.500z"/></svg>';
    }
    function plan() {
        return [
            count(Math.ceil(guests / PER_SIDR), 'سدر', 'سدرين', 'سدور', 'سدر') + ' ' + DISHES[dish].name,
            count(Math.ceil(guests / PER_SALAD), 'جاط', 'جاطين', 'جاطات', 'جاط') + ' سلطة ولبن',
            count(Math.ceil(guests / PER_KNAFEH), 'صينية', 'صينيتين', 'صواني', 'صينية') + ' كنافة'
        ];
    }
    function draw() {
        guests = Number(range.value);
        range.style.setProperty('--p', (guests - range.min) / (range.max - range.min) * 100 + '%');
        range.setAttribute('aria-valuetext', people(guests));
        byId('evCount').textContent = guests;
        byId('evUnit').textContent = guests >= 3 && guests % 100 >= 3 && guests % 100 <= 10 ? 'أشخاص' : 'شخص';
        byId('evPlan').innerHTML = plan().map(function (t) { return '<li>' + t + '</li>'; }).join('');
        var n = Math.ceil(guests / PER_SIDR);
        while (hall.children.length > n) hall.lastElementChild.remove();
        for (var i = 0; i < n; i++) {
            var seats = Math.min(PER_SIDR, guests - i * PER_SIDR);
            var el = hall.children[i];
            if (!el) {
                el = document.createElement('span');
                el.style.setProperty('--i', Math.max(0, i - shown));
                hall.appendChild(el);
            }
            if (el.dataset.n !== String(seats)) { el.innerHTML = tray(seats); el.dataset.n = seats; }
        }
        shown = n;
        hall.dataset.size = n > 12 ? 's' : n > 6 ? 'm' : 'l';
    }
    range.addEventListener('input', draw);
    byId('evDishes').addEventListener('change', function (e) { dish = e.target.value; draw(); });
    draw();

    byId('evDay').min = Kanan.today();
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!Kanan.check(form)) {
            msg.className = 'm6 error';
            msg.textContent = 'اكتب الاسم ورقم الجوال واختار التاريخ عشان نكمّل.';
            return;
        }
        msg.className = 'm6 success';
        msg.textContent = 'فتحنا واتساب والرسالة جاهزة، بس اضغط إرسال.';
        var note = byId('evNote').value.trim();
        window.open(Kanan.waLink('مرحبا، عندي ' + byId('evType').value + ':\nالاسم: ' + byId('evName').value.trim() + '\nالجوال: ' + byId('evPhone').value.trim() +
            '\nالتاريخ: ' + byId('evDay').value + '\nالعدد: ' + people(guests) + '\nالاقتراح: ' + plan().join('، ') + (note ? '\nملاحظات: ' + note : '')), '_blank', 'noopener');
    });
});
// ======العزايم والمناسبات (events.html) :: end======
