// ======حكايتنا (about.html) :: start======
// المشهد بيضل ثابت، والسما بتتغيّر مع السكرول من الفجر لليل
(function () {
    var day = document.getElementById('day');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (calm.matches) { day.classList.add('still'); return; }
    var skies = Array.prototype.slice.call(day.querySelectorAll('.sky'));
    var parts = Array.prototype.slice.call(day.querySelectorAll('.part'));
    var photos = Array.prototype.slice.call(day.querySelectorAll('.photo'));
    var dots = Array.prototype.slice.call(day.querySelectorAll('.dots span'));
    var sun = day.querySelector('.sun'), moon = day.querySelector('.moon');
    var now = -1;

    function place(el, t) {
        // t من 0 (الشرق) لـ 1 (الغرب)، والحركة قوس
        el.style.left = 100 - t * 100 + '%';
        el.style.top = 74 - Math.sin(Math.PI * t) * 50 + '%';
        el.style.opacity = t > 0.01 && t < 0.99 ? 1 : 0;
    }
    function draw() {
        var box = day.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
        var s = p * (parts.length - 1);
        skies.forEach(function (k, i) { k.style.opacity = i ? Math.min(1, Math.max(0, s - i + 1)) : 1; });
        place(sun, Math.min(1, Math.max(0, (p + 0.04) / 0.82)));
        place(moon, Math.min(1, Math.max(0, (p - 0.74) / 0.52)));
        day.style.setProperty('--night', Math.min(1, Math.max(0, s - 2)).toFixed(2));
        var i = Math.round(s);
        if (i === now) return;
        now = i;
        [parts, dots].forEach(function (l) { l.forEach(function (e, n) { e.classList.toggle('on', n === i); }); });
        photos.forEach(function (e, n) { e.classList.toggle('on', n <= i); });
    }
    var waiting = false;
    function ask() {
        if (waiting) return;
        waiting = true;
        requestAnimationFrame(function () { waiting = false; draw(); });
    }
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    draw();
})();
// ======حكايتنا (about.html) :: end======
