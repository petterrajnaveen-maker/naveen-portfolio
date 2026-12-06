
/* =========================================
   PORTFOLIO BTS SIO
   JavaScript pour plusieurs pages HTML
   ========================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    const burger = document.getElementById('nav-burger');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav__link');

    const themeButton = document.getElementById('theme-toggle');
    const html = document.documentElement;

    const backToTop = document.getElementById('back-to-top');

    // =====================================
    // MENU MOBILE
    // =====================================

    if (burger && menu) {

        burger.setAttribute('aria-expanded', 'false');

        burger.addEventListener('click', () => {

            const open = menu.classList.toggle('open');

            burger.classList.toggle('active', open);
            burger.setAttribute('aria-expanded', String(open));
        });

        links.forEach(link => {

            link.addEventListener('click', () => {

                menu.classList.remove('open');
                burger.classList.remove('active');

                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // =====================================
    // THÈME CLAIR / SOMBRE
    // =====================================

    try {
        const savedTheme = localStorage.getItem('portfolio-theme');

        if (savedTheme === 'light') {
            html.setAttribute('data-theme', 'light');
        }
    } catch (error) {
        // Le stockage local peut être indisponible
    }

    if (themeButton) {

        themeButton.addEventListener('click', () => {

            const isLight =
                html.getAttribute('data-theme') === 'light';

            if (isLight) {
                html.removeAttribute('data-theme');
            } else {
                html.setAttribute('data-theme', 'light');
            }

            try {
                localStorage.setItem(
                    'portfolio-theme',
                    isLight ? 'dark' : 'light'
                );
            } catch (error) {
                // Le thème fonctionne sans stockage
            }
        });
    }

    // =====================================
    // PAGE ACTIVE DANS LE MENU
    // =====================================

    const currentPage =
        window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {

        const active =
            link.getAttribute('href') === currentPage;

        link.classList.toggle('active', active);

        if (active) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    // =====================================
    // BOUTON RETOUR EN HAUT
    // =====================================

    function updateBackToTop() {

        if (!backToTop) return;

        const visible = window.scrollY > 400;

        backToTop.hidden = !visible;
        backToTop.classList.toggle('visible', visible);
    }

    if (backToTop) {

        backToTop.addEventListener('click', () => {
            window.scrollTo(0, 0);
        });
    }

    window.addEventListener(
        'scroll',
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

});
