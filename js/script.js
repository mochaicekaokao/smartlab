// ===== Mobile Navigation Toggle =====
document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.querySelector('.navbar__toggle');
    const navLinks = document.querySelector('.navbar__links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', function () {
            toggle.classList.toggle('navbar__toggle--active');
            navLinks.classList.toggle('navbar__links--open');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('.navbar__link, .navbar__login').forEach(function (link) {
            link.addEventListener('click', function () {
                toggle.classList.remove('navbar__toggle--active');
                navLinks.classList.remove('navbar__links--open');
            });
        });
    }

    // ===== Scroll-based navbar shadow =====
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 10) {
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.07)';
            } else {
                navbar.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.04)';
            }
        });
    }

    // ===== Password toggle visibility =====
    const toggleButtons = document.querySelectorAll('.form-group__toggle-password');
    toggleButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const input = btn.parentElement.querySelector('input');
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // ===== Auto-dismiss alerts after 5 seconds =====
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(function (alert) {
        setTimeout(function () {
            alert.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            alert.style.opacity = '0';
            alert.style.transform = 'translateY(-10px)';
            setTimeout(function () {
                alert.remove();
            }, 400);
        }, 5000);
    });

    // ===== Feature cards fade-in on scroll =====
    const featureCards = document.querySelectorAll('.feature-card');
    if (featureCards.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.15
        };

        const cardObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        featureCards.forEach(function (card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease ' + (index * 0.15) + 's, transform 0.6s ease ' + (index * 0.15) + 's';
            cardObserver.observe(card);
        });
    }
});
