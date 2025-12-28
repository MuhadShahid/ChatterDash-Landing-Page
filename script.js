/**
 * ChatterDash Landing Page - JavaScript
 * Handles smooth scrolling, modal forms, FAQ accordion, and fade-in animations
 */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all functionality
    initNavigation();
    initModal();
    initFAQ();
    initScrollAnimations();
    initSmoothScroll();
});

/**
 * Navigation functionality
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');

            // Animate hamburger
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                span.style.transform = navMenu.classList.contains('active')
                    ? index === 0 ? 'rotate(45deg) translate(5px, 5px)'
                        : index === 1 ? 'opacity: 0'
                            : 'rotate(-45deg) translate(5px, -5px)'
                    : '';
            });
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('.navbar-link').forEach(link => {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
            });
        });
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });
}

/**
 * Modal functionality
 */
function initModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('demoModal');
    const modalClose = document.getElementById('modalClose');
    const demoForm = document.getElementById('demoForm');

    // Open modal buttons
    document.querySelectorAll('[data-action="book-demo"]').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            openModal();
        });
    });

    // Watch demo buttons (placeholder action)
    document.querySelectorAll('[data-action="watch-demo"]').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            // For now, also open the demo modal with a note
            openModal();
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Close on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Form submission
    if (demoForm) {
        demoForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Collect form data
            const formData = new FormData(demoForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Show success message (placeholder)
            showFormSuccess();
        });
    }

    function openModal() {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus first input
        setTimeout(() => {
            const firstInput = modal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 100);
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';

        // Reset form
        if (demoForm) {
            demoForm.reset();
            // Reset success state if shown
            const successMessage = modal.querySelector('.form-success');
            if (successMessage) {
                successMessage.remove();
                demoForm.style.display = '';
            }
        }
    }

    function showFormSuccess() {
        // Hide form
        demoForm.style.display = 'none';

        // Show success message
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.innerHTML = `
      <div style="text-align: center; padding: 40px 20px;">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" style="margin-bottom: 20px;">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="9,12 12,15 16,9"></polyline>
        </svg>
        <h3 style="font-size: 1.5rem; margin-bottom: 8px; color: #111827;">Thank you!</h3>
        <p style="color: #6b7280;">We'll be in touch within 24 hours to schedule your demo.</p>
        <button type="button" onclick="document.getElementById('modalOverlay').classList.remove('active'); document.body.style.overflow = ''; this.closest('.form-success').remove(); document.getElementById('demoForm').style.display = ''; document.getElementById('demoForm').reset();" 
                style="margin-top: 24px; padding: 12px 32px; background: #2563eb; color: white; border: none; border-radius: 8px; font-size: 1rem; cursor: pointer;">
          Close
        </button>
      </div>
    `;
        modal.insertBefore(successDiv, demoForm.nextSibling);
    }
}

/**
 * FAQ Accordion functionality
 */
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function () {
            const item = this.closest('.faq-item');
            const answer = item.querySelector('.faq-answer');
            const isOpen = this.getAttribute('aria-expanded') === 'true';

            // Close all other answers
            faqQuestions.forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    q.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
                }
            });

            // Toggle current answer
            this.setAttribute('aria-expanded', !isOpen);
            answer.classList.toggle('open');
        });
    });
}

/**
 * Scroll-triggered fade-in animations
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));
    } else {
        // Fallback: show all elements immediately
        fadeElements.forEach(el => el.classList.add('visible'));
    }
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}
