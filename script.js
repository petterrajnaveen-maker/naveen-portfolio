/* ============================================================
   PORTFOLIO — Naveen Petter Raj — BTS SIO SLAM
   script.js — Interactivité et fonctionnalités JavaScript
   ============================================================
   Ce fichier gère toutes les interactions du site :
   menu burger, thème clair/sombre, scroll, animations, formulaire.
   ============================================================ */

'use strict';

// Attendre que toute la page HTML soit chargée avant d'exécuter le code
document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================
       GESTION DU MENU BURGER (navigation mobile)
       Ouvre et ferme le menu sur les petits écrans
       ======================================================== */
    const navBurger = document.getElementById('nav-burger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Clic sur le bouton burger → ouvrir ou fermer le menu
    navBurger.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        navBurger.classList.toggle('active');
        // Attribut accessibilité : indique si le menu est ouvert
        navBurger.setAttribute('aria-expanded', isOpen);
    });

    // Fermer le menu automatiquement quand on clique sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navBurger.classList.remove('active');
            navBurger.setAttribute('aria-expanded', 'false');
        });
    });


    /* ========================================================
       MODE SOMBRE / CLAIR
       Permet de basculer entre le thème sombre et clair
       Le choix est sauvegardé dans le navigateur (localStorage)
       ======================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Charger le thème sauvegardé lors d'une visite précédente
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        html.setAttribute('data-theme', 'light');
    }

    // Clic sur le bouton soleil/lune → changer de thème
    themeToggle.addEventListener('click', () => {
        const isLight = html.getAttribute('data-theme') === 'light';

        if (isLight) {
            // Passer en mode sombre (thème par défaut)
            html.removeAttribute('data-theme');
            localStorage.setItem('portfolio-theme', 'dark');
        } else {
            // Passer en mode clair
            html.setAttribute('data-theme', 'light');
            localStorage.setItem('portfolio-theme', 'light');
        }
    });


    /* ========================================================
       DÉFILEMENT FLUIDE (smooth scroll)
       Quand on clique sur un lien #section, la page défile en douceur
       ======================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');

            // Ignorer les liens vides (#)
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    /* ========================================================
       SURBRILLANCE DE LA SECTION ACTIVE DANS LE MENU
       Le lien du menu correspondant à la section visible est mis en surbrillance
       ======================================================== */
    const sections = document.querySelectorAll('section[id]');
    const header = document.getElementById('header');

    function highlightActiveSection() {
        // Position de scroll + marge pour le header fixe
        const scrollPos = window.scrollY + header.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            // Si on est dans cette section, activer le lien correspondant
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }


    /* ========================================================
       BOUTON RETOUR EN HAUT
       Apparaît après 400px de scroll, remonte la page en douceur
       ======================================================== */
    const backToTop = document.getElementById('back-to-top');

    function toggleBackToTop() {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
            backToTop.hidden = false;
        } else {
            backToTop.classList.remove('visible');
            backToTop.hidden = true;
        }
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    /* ========================================================
       OMBRE DU HEADER AU SCROLL
       Ajoute une ombre au menu quand on descend dans la page
       ======================================================== */
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }


    /* ========================================================
       ANIMATION AU SCROLL (apparition progressive)
       Les éléments .fade-in apparaissent quand ils entrent dans l'écran
       ======================================================== */
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));


    /* ========================================================
       VALIDATION DU FORMULAIRE DE CONTACT
       Vérifie les champs côté client avant envoi simulé
       ======================================================== */
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    // Règles de validation pour chaque champ
    const validators = {
        name: (value) => {
            if (!value.trim()) return 'Le nom est obligatoire.';
            if (value.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
            return '';
        },
        email: (value) => {
            if (!value.trim()) return 'L\'e-mail est obligatoire.';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value.trim())) return 'Veuillez entrer une adresse e-mail valide.';
            return '';
        },
        subject: (value) => {
            if (!value.trim()) return 'Le sujet est obligatoire.';
            if (value.trim().length < 3) return 'Le sujet doit contenir au moins 3 caractères.';
            return '';
        },
        message: (value) => {
            if (!value.trim()) return 'Le message est obligatoire.';
            if (value.trim().length < 10) return 'Le message doit contenir au moins 10 caractères.';
            return '';
        }
    };

    // Afficher un message d'erreur sous un champ
    function showError(fieldId, message) {
        const input = document.getElementById(fieldId);
        const errorSpan = document.getElementById(`${fieldId}-error`);
        input.classList.add('error');
        errorSpan.textContent = message;
    }

    // Effacer le message d'erreur d'un champ
    function clearError(fieldId) {
        const input = document.getElementById(fieldId);
        const errorSpan = document.getElementById(`${fieldId}-error`);
        input.classList.remove('error');
        errorSpan.textContent = '';
    }

    // Valider un seul champ et retourner true/false
    function validateField(fieldId) {
        const input = document.getElementById(fieldId);
        const error = validators[fieldId](input.value);

        if (error) {
            showError(fieldId, error);
            return false;
        }
        clearError(fieldId);
        return true;
    }

    // Validation en temps réel : quand l'utilisateur quitte un champ (blur)
    ['name', 'email', 'subject', 'message'].forEach(fieldId => {
        const input = document.getElementById(fieldId);
        input.addEventListener('blur', () => validateField(fieldId));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(fieldId);
            }
        });
    });

    // Soumission du formulaire
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Valider tous les champs d'un coup
        let isValid = true;
        ['name', 'email', 'subject', 'message'].forEach(fieldId => {
            if (!validateField(fieldId)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Pas de backend : afficher un message de confirmation simulé
        formSuccess.hidden = false;
        contactForm.reset();

        // Masquer le message après 5 secondes
        setTimeout(() => {
            formSuccess.hidden = true;
        }, 5000);
    });


    /* ========================================================
       ÉCOUTEUR DE SCROLL OPTIMISÉ
       Regroupe toutes les fonctions liées au scroll pour de meilleures performances
       Utilise requestAnimationFrame pour éviter de surcharger le navigateur
       ======================================================== */
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                highlightActiveSection();
                toggleBackToTop();
                handleHeaderScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Exécuter une première fois au chargement de la page
    highlightActiveSection();
    toggleBackToTop();
    handleHeaderScroll();

});
