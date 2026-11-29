
/* =========================================
   PORTFOLIO BTS SIO
   JavaScript simplifié sans animations
   ========================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // Récupération des éléments
    const burger = document.getElementById('nav-burger');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav__link');
    const themeButton = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // =====================================
    // MENU MOBILE
    // =====================================

    if (burger && menu) {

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
                // Le thème fonctionne même sans stockage
            }
        });
    }

    // =====================================
    // RUBRIQUE ACTIVE
    // =====================================

    const sections = document.querySelectorAll('main section[id]');
    const header = document.getElementById('header');

    function updateActiveSection() {

        if (!sections.length) return;

        const offset = (header ? header.offsetHeight : 0) + 100;

        let activeId = sections[0].id;

        sections.forEach(section => {
            if (window.scrollY + offset >= section.offsetTop) {
                activeId = section.id;
            }
        });

        links.forEach(link => {

            const active =
                link.getAttribute('href') === '#' + activeId;

            link.classList.toggle('active', active);

            if (active) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    // =====================================
    // BOUTON RETOUR EN HAUT
    // =====================================

    const backToTop = document.getElementById('back-to-top');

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

    // =====================================
    // ACTUALISATION AU DÉFILEMENT
    // =====================================

    window.addEventListener('scroll', () => {
        updateActiveSection();
        updateBackToTop();
    }, { passive: true });

    updateActiveSection();
    updateBackToTop();

});
