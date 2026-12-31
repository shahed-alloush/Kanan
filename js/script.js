// ======الوضع الليلي :: start======
document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;
    var btn = document.querySelector('nav .btn2');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        root.setAttribute('data-bs-theme', theme);
        btn.setAttribute('aria-label', theme === 'dark' ? 'تشغيل الوضع النهاري' : 'تشغيل الوضع الليلي');
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }

    btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

        // المتصفحات اللي ما بتدعم الحركة بتبدّل مباشرة
        if (!document.startViewTransition || calm.matches) {
            setTheme(next);
            return;
        }

        // الليل بينتشر على شكل دائرة من مكان الزر
        var box = btn.getBoundingClientRect();
        var x = box.left + box.width / 2;
        var y = box.top + box.height / 2;
        var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        document.startViewTransition(function () { setTheme(next); }).ready.then(function () {
            root.animate(
                { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] },
                { duration: 800, easing: 'cubic-bezier(0.6, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
            );
        }).catch(function () {});
    });
});
// ======الوضع الليلي :: end======
