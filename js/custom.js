// رقم واتساب المطعم مع مقدمة الدولة وبدون +  مثال: '970590000000'
var WHATSAPP = '';

document.addEventListener('DOMContentLoaded', function () {
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    function byId(id) { return document.getElementById(id); }
    function all(q, root) { return Array.prototype.slice.call((root || document).querySelectorAll(q)); }
    function waLink(text) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text); }

    // ======النافبار :: start======
    // ظل النافبار + خيط التطريز اللي بيمشي مع السكرول
    var header = byId('siteHeader');
    var thread = byId('thread');
    var parallax = all('[data-parallax]');

    function onScroll() {
        var max = document.documentElement.scrollHeight - innerHeight;
        header.classList.toggle('scrolled', scrollY > 10);
        thread.style.setProperty('--p', max > 0 ? scrollY / max : 0);

        // الصور بتتحرك بهدوء جوا إطارها
        if (calm.matches) return;
        parallax.forEach(function (img) {
            var box = img.parentElement.getBoundingClientRect();
            if (box.bottom < 0 || box.top > innerHeight) return;
            var d = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
            img.style.setProperty('--y', (d * -9).toFixed(2) + '%');
        });
    }
    var waiting = false;
    addEventListener('scroll', function () {
        if (waiting) return;
        waiting = true;
        requestAnimationFrame(function () { waiting = false; onScroll(); });
    }, { passive: true });
    onScroll();

    // القائمة المنسدلة: بتسكّر لما تضغطي رابط أو برّا القائمة أو Esc
    var menu = byId('navbarSupportedContent');
    function closeMenu() {
        if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
    all('a', menu).forEach(function (l) { l.addEventListener('click', closeMenu); });
    byId('cartBtn').addEventListener('click', closeMenu);
    document.addEventListener('click', function (e) { if (!header.contains(e.target)) closeMenu(); });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !menu.classList.contains('show')) return;
        closeMenu();
        header.querySelector('.navbar-toggler').focus();
    });

    // تلوين رابط القسم اللي إحنا فيه (الصفحات الفرعية رابطها ملوّن من الـ HTML)
    var links = all('nav .container ul li a');
    if ('IntersectionObserver' in window && document.querySelector('.home')) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (l) {
                    var on = l.getAttribute('href') === '#' + entry.target.id;
                    l.classList.toggle('active', on);
                    if (on) { l.setAttribute('aria-current', 'true'); } else { l.removeAttribute('aria-current'); }
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        all('section[id], #visit').forEach(function (s) { spy.observe(s); });
    }
    // ======النافبار :: end======

    // ======العنوان الرئيسي :: start======
    var home = document.querySelector('.home');
    if (home) {
        // كل كلمة بتطلع لحالها من تحت
        var title = document.querySelector('.home .div1 .p1');
        var words = title.textContent.trim().split(/\s+/);
        title.setAttribute('aria-label', words.join(' '));
        title.innerHTML = words.map(function (w, i) {
            return '<span aria-hidden="true"><b style="--i:' + i + '">' + w + '</b></span>';
        }).join(' ');

        // القناطر بتتحرك مع الماوس كأنها ثلاثية الأبعاد
        var arches = all('.home [data-depth]');
        if (window.matchMedia('(hover: hover)').matches) {
            home.addEventListener('pointermove', function (e) {
                if (calm.matches) return;
                var x = e.clientX / innerWidth - 0.5;
                var y = e.clientY / innerHeight - 0.5;
                arches.forEach(function (a) {
                    a.style.setProperty('--mx', (x * a.dataset.depth).toFixed(1) + 'px');
                    a.style.setProperty('--my', (y * a.dataset.depth * 0.5).toFixed(1) + 'px');
                });
            });
        }
    }
    // ======العنوان الرئيسي :: end======

    // ======الظهور مع السكرول :: start======
    var items = all('[data-anim]');
    function countUp(el) {
        var to = Number(el.dataset.count), start = null;
        function step(now) {
            start = start || now;
            var t = Math.min((now - start) / 900, 1);
            el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }
    function show(el) {
        el.classList.add('show');
        if (!calm.matches) all('[data-count]', el).forEach(countUp);
    }
    // العناصر اللي جنب بعض بتظهر ورا بعض
    items.forEach(function (el) {
        var same = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.dataset.anim === el.dataset.anim; });
        el.style.setProperty('--d', same.indexOf(el));
    });
    // بنفحص مكان العنصر مع السكرول (العناصر المقصوصة ما بيلقطها IntersectionObserver)
    function reveal() {
        items = items.filter(function (el) {
            var box = el.getBoundingClientRect();
            if (box.top > innerHeight * 0.88) return true;
            show(el);
            return false;
        });
    }
    addEventListener('scroll', function () { if (items.length) requestAnimationFrame(reveal); }, { passive: true });
    addEventListener('resize', reveal);
    addEventListener('load', reveal);
    reveal();
    // ======الظهور مع السكرول :: end======

    // ======سلايدر الأكلات :: start======
    var track = byId('dishTrack');
    if (track) (function () {
        var slides = all('.slide', track);
        var tabs = all('button', byId('dishTabs'));
        var play = byId('playDish');
        var want = 1; // الأكلة اللي لازم تكون بالنص لما يتغيّر حجم الشاشة
        var at = 1, playing = !calm.matches, held = false, inView = false, timer;

        // بُعد الكرت عن نص الشاشة
        function offset(slide) {
            var a = slide.getBoundingClientRect(), b = track.getBoundingClientRect();
            return a.left + a.width / 2 - b.left - b.width / 2;
        }
        // الكرت اللي بالنص كبير، واللي على الجناب مايل بشكل 3D
        function paint() {
            var best = 0, min = Infinity;
            slides.forEach(function (s, i) {
                var d = offset(s) / s.offsetWidth;
                if (Math.abs(d) < min) { min = Math.abs(d); best = i; }
                s.style.setProperty('--d', Math.max(-1.4, Math.min(1.4, d)).toFixed(3));
                s.style.setProperty('--a', Math.min(1.4, Math.abs(d)).toFixed(3));
            });
            if (best !== at) { at = best; mark(); restart(); }
        }
        function mark() {
            tabs.forEach(function (t, i) {
                t.classList.toggle('active', i === at);
                t.setAttribute('aria-pressed', i === at);
            });
        }
        function go(i, now) {
            var n = (i + slides.length) % slides.length;
            want = n;
            var move = offset(slides[n]);
            if (Math.abs(move) < 2) return;
            track.scrollTo({ left: track.scrollLeft + move, behavior: now || calm.matches ? 'instant' : 'smooth' });
        }
        function restart() {
            clearTimeout(timer);
            var run = playing && !held && inView && !calm.matches;
            byId('dishTabs').classList.toggle('run', run);
            if (run) timer = setTimeout(function () { go(at + 1); restart(); }, 4500);
        }
        function hold(v) { return function () { held = v; restart(); }; }

        track.addEventListener('scroll', function () { requestAnimationFrame(paint); }, { passive: true });
        track.addEventListener('pointerenter', hold(true));
        track.addEventListener('pointerleave', hold(false));
        track.addEventListener('focusin', hold(true));
        track.addEventListener('focusout', hold(false));
        byId('prevDish').addEventListener('click', function () { go(at - 1); });
        byId('nextDish').addEventListener('click', function () { go(at + 1); });
        tabs.forEach(function (t, i) { t.addEventListener('click', function () { go(i); }); });
        function playIcon() {
            play.innerHTML = '<i class="bi ' + (playing ? 'bi-pause-fill' : 'bi-play-fill') + '"></i>';
            play.setAttribute('aria-label', playing ? 'وقّف الحركة' : 'شغّل الحركة');
        }
        play.addEventListener('click', function () { playing = !playing; playIcon(); restart(); });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (e) { inView = e[0].isIntersecting; restart(); }, { threshold: 0.3 }).observe(track);
        }
        function settle() { go(want === null ? at : want, true); paint(); }
        ['touchstart', 'wheel', 'pointerdown'].forEach(function (e) {
            track.addEventListener(e, function () { want = null; }, { passive: true });
        });
        addEventListener('resize', settle);
        addEventListener('load', settle);
        playIcon(); mark(); settle();
    })();
    // ======سلايدر الأكلات :: end======

    // ======الطلب :: start======
    // السلة محفوظة بالمتصفح، فبتضل معك بين الصفحات
    var cart = {};
    var cartBtn = byId('cartBtn');
    var list = byId('cartList');

    function load() {
        cart = {};
        try {
            var old = JSON.parse(localStorage.getItem('cart')) || {};
            Object.keys(old).forEach(function (k) { if (readKey(k) && old[k] > 0) cart[k] = Math.min(99, Math.floor(old[k])); });
        } catch (e) {}
        Kanan.cart = cart;
    }
    function draw() {
        var keys = Object.keys(cart);
        byId('cartCount').textContent = keys.reduce(function (t, k) { return t + cart[k]; }, 0);
        if (list) {
            list.innerHTML = keys.map(function (k) {
                var r = readKey(k);
                return '<li><p>' + r.name + (r.note ? '<small>' + r.note + '</small>' : '') + '</p>' +
                    '<button type="button" data-key="' + k + '" data-step="-1" aria-label="نقّص ' + r.name + '">−</button>' +
                    '<span>' + cart[k] + '</span>' +
                    '<button type="button" data-key="' + k + '" data-step="1" aria-label="زيد ' + r.name + '">+</button></li>';
            }).join('');
        }
        if (byId('cartEmpty')) {
            byId('cartEmpty').hidden = keys.length > 0;
            byId('cartFull').hidden = keys.length === 0;
        }
        // زر + بالمنيو بيصير فيه العدد (مع كل الأحجام)
        all('.menu .s4, .dish .s2').forEach(function (b) {
            var n = keys.reduce(function (t, k) { return k.split('|')[0] === b.dataset.add ? t + cart[k] : t; }, 0);
            b.textContent = n || '+';
            b.classList.toggle('on', !!n);
        });
        document.dispatchEvent(new CustomEvent('cart'));
    }
    function save() {
        try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) {}
        draw();
    }
    function change(key, step) {
        if (!readKey(key)) return;
        cart[key] = Math.min(99, (cart[key] || 0) + step);
        if (cart[key] < 1) delete cart[key];
        save();
    }
    // الأكلة بتطير من الزر للسلة
    function fly(from) {
        if (calm.matches || !from.animate) return;
        var a = from.getBoundingClientRect(), b = cartBtn.getBoundingClientRect();
        var dot = document.createElement('img');
        dot.src = 'image/logo-mark.svg';
        dot.alt = '';
        dot.className = 'fly';
        dot.style.left = a.left + a.width / 2 - 17 + 'px';
        dot.style.top = a.top + a.height / 2 - 17 + 'px';
        document.body.appendChild(dot);
        var x = b.left + b.width / 2 - a.left - a.width / 2;
        var y = b.top + b.height / 2 - a.top - a.height / 2;
        dot.animate([
            { transform: 'translate(0, 0) scale(0.4)' },
            { transform: 'translate(' + x * 0.45 + 'px, ' + (y * 0.5 - 90) + 'px) scale(1.3) rotate(200deg)', offset: 0.5 },
            { transform: 'translate(' + x + 'px, ' + y + 'px) scale(0.3) rotate(360deg)' }
        ], { duration: 750, easing: 'cubic-bezier(0.4, 0, 0.3, 1)' }).onfinish = function () {
            dot.remove();
            cartBtn.classList.remove('bump');
            void cartBtn.offsetWidth;
            cartBtn.classList.add('bump');
        };
    }
    // أي زر عليه data-add بيضيف للسلة، حتى لو انعمل بعدين
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-add]');
        if (!b) return;
        change(b.dataset.add, Number(b.dataset.qty) || 1);
        fly(b);
    });
    if (list) list.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var key = b.dataset.key, step = b.dataset.step;
        change(key, Number(step));
        // التركيز بيضل على نفس الزر بعد إعادة الرسم
        var same = all('button', list).filter(function (x) { return x.dataset.key === key && x.dataset.step === step; })[0];
        if (same) same.focus({ preventScroll: true });
    });
    // الأسعار من data.js بتنزل لحالها على الصفحة الرئيسية
    all('[data-price]').forEach(function (p) { p.textContent = money(readKey(p.dataset.price).price); });

    // أدوات بتستعملها باقي الصفحات
    window.Kanan = {
        cart: cart,
        waLink: waLink,
        clear: function () { cart = Kanan.cart = {}; save(); },
        today: function () { var n = new Date(); return new Date(n - n.getTimezoneOffset() * 60000).toISOString().slice(0, 10); },
        // بيفحص الخانات الظاهرة وبيرجع true إذا كلها تمام
        check: function (form) {
            var bad = all('input, textarea', form).filter(function (i) {
                var wrong = !!i.offsetParent && ((i.required && !i.value.trim()) || !i.checkValidity() || (i.type === 'tel' && !/^[+\d\u0660-\u0669][\d\u0660-\u0669\s-]{6,}$/.test(i.value.trim())));
                i.setAttribute('aria-invalid', wrong);
                return wrong;
            });
            if (bad.length) bad[0].focus();
            return !bad.length;
        }
    };
    load();
    draw();
    // إذا السلة تغيّرت بتبويب تاني، أو رجعنا بزر الرجوع
    addEventListener('storage', function (e) { if (e.key === 'cart') { load(); draw(); } });
    addEventListener('pageshow', function (e) { if (e.persisted) { load(); draw(); } });
    // ======الطلب :: end======

    // ======الحجز :: start======
    var form = byId('bookForm');
    if (form) (function () {
        var msg = byId('bookMsg');
        var guests = 4;
        byId('bookDay').min = Kanan.today();

        function setGuests(n) {
            guests = Math.min(30, Math.max(1, n));
            byId('guests').textContent = guests;
        }
        byId('guestsLess').addEventListener('click', function () { setGuests(guests - 1); });
        byId('guestsMore').addEventListener('click', function () { setGuests(guests + 1); });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!Kanan.check(form)) {
                msg.className = 'm6 error';
                msg.textContent = 'اكتب الاسم واختار يوم وساعة عشان نكمّل الحجز.';
                return;
            }
            msg.className = 'm6 success';
            msg.textContent = 'فتحنا واتساب والرسالة جاهزة، بس اضغط إرسال.';
            window.open(waLink('مرحبا، بدي أحجز طاولة:\nالاسم: ' + byId('bookName').value.trim() + '\nالعدد: ' + guests +
                '\nاليوم: ' + byId('bookDay').value + '\nالساعة: ' + byId('bookTime').value), '_blank', 'noopener');
        });
    })();
    // ======الحجز :: end======

    // ======الانتقال بين الصفحات :: start======
    // صورة الكرت بتكبر وبتصير صورة صفحة الأكلة (بالمتصفحات اللي بتدعمها)
    addEventListener('pageswap', function (e) {
        if (!e.viewTransition || !e.activation || !e.activation.entry) return;
        var id = new URL(e.activation.entry.url).searchParams.get('id');
        var img = id && document.querySelector('.dish[data-id="' + id + '"] .a1');
        if (img) img.style.viewTransitionName = 'dish-photo';
    });
    // ======الانتقال بين الصفحات :: end======

    // ======سنة الحقوق :: start======
    byId('year').textContent = new Date().getFullYear();
    // ======سنة الحقوق :: end======
});
