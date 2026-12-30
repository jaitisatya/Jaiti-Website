// ==========================================
// JAITI FOUNDATION - JAVASCRIPT (MOBILE OPTIMIZED)
// ==========================================

// Copy to clipboard function
function copyToClipboard(text, e) {
    const evt = e || (typeof window !== 'undefined' && window.event ? window.event : null);
    const button = evt ? (evt.currentTarget || evt.target) : null;
    navigator.clipboard.writeText(text).then(() => {
        if (button) {
            const originalText = button.textContent;
            button.textContent = '✓ Copied!';
            setTimeout(() => {
                button.textContent = originalText;
            }, 2000);
        }
    }).catch(err => {
        console.warn('Failed to copy: ', err);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    
    // ========== MOBILE MENU TOGGLE ==========
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        const setMobileMenuOpen = function (isOpen) {
            navLinks.classList.toggle('active', isOpen);
            mobileMenuBtn.classList.toggle('active', isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        };

        mobileMenuBtn.addEventListener('click', function () {
            setMobileMenuOpen(!navLinks.classList.contains('active'));
        });
        
        document.addEventListener('click', function (e) {
            if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target)) {
                setMobileMenuOpen(false);
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                setMobileMenuOpen(false);
                mobileMenuBtn.focus();
            }
        });
        
        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function () {
                setMobileMenuOpen(false);
            });
        });
    }
    
    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.querySelector('.navbar');
    const updateNavbarScroll = throttle(function () {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    }, 100);
    window.addEventListener('scroll', updateNavbarScroll, { passive: true });
    

    // ========== FLOATING BUTTONS — SCROLL BEHAVIOR ==========
    // WA: shrinks after scroll 120px
    // Instagram (right, below WA): appears after WA shrinks
    // WhatsApp button scroll behavior
    const waBtn = document.querySelector('.whatsapp-float');

    if (waBtn) {
        window.addEventListener('scroll', () => {
            // Currently WhatsApp is always visible and doesn't change
            // Can add scroll-based behavior here if needed
        }, { passive: true });
    }

    // ========== SMOOTH SCROLLING ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#' || !targetId.startsWith('#')) return;
            try {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            } catch (err) {
                // Ignore invalid CSS selector syntax
            }
        });
    });
    
    // ========== IMPACT COUNTER ANIMATION ==========
    // FIX: Show final value immediately so "0" never flashes.
    // Animation plays once when element enters the viewport.

    const impactNumbers = document.querySelectorAll('.impact-number');

    if (impactNumbers.length > 0) {

        // Helper: read suffix (+, %) stored in data-suffix or detected from data-target text
        function getSuffix(el) {
            // data-suffix attribute takes priority
            if (el.dataset.suffix !== undefined) return el.dataset.suffix;
            // Otherwise detect from original HTML text
            const raw = el.getAttribute('data-target') || el.textContent;
            if (raw.includes('%')) return '%';
            if (raw.includes('+')) return '+';
            return '';
        }

        // Step 1 — Set final value IMMEDIATELY so page never shows "0"
        impactNumbers.forEach(function (el) {
            const target = parseInt(el.getAttribute('data-target'));
            const suffix = getSuffix(el);
            if (!isNaN(target)) {
                el.textContent = target + suffix;
            }
        });

        // Step 2 — Animate when scrolled into view (runs once per element)
        function animateCounter(element, target, suffix) {
            let current = 0;
            const duration = 1800;          // total ms
            const totalSteps = 60;
            const stepTime = duration / totalSteps;
            const increment = target / totalSteps;

            // Reset to 0 just before animation starts (already in view, so no flash)
            element.textContent = '0' + suffix;

            const timer = setInterval(function () {
                current += increment;
                if (current >= target) {
                    element.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + suffix;
                }
            }, stepTime);
        }

        const observerOptions = { threshold: 0.3, rootMargin: '0px' };

        const observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el     = entry.target;
                    const target = parseInt(el.getAttribute('data-target'));
                    const suffix = getSuffix(el);
                    if (!isNaN(target)) {
                        animateCounter(el, target, suffix);
                    }
                    obs.unobserve(el);
                }
            });
        }, observerOptions);

        impactNumbers.forEach(function (el) {
            observer.observe(el);
        });
    }
    
    // ========== SCROLL REVEAL - CARDS ==========
    const revealElements = document.querySelectorAll(
        '.value-card, .benefit-card, .contribute-card, .step-card, .info-card, .gallery-item'
    );
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(function () {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        revealElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            revealObserver.observe(element);
        });
    }

    // ========== SCROLL REVEAL - SECTIONS ==========
    const revealSections = document.querySelectorAll(
        '.section-header, .approach-text, .approach-image, .cta-content, ' +
        '.contact-info-wrapper, .contact-form-wrapper, ' +
        '.visitor-counter-box, .mvv-card, .difference-text, .difference-image, ' +
        '.program-detail-text, .program-detail-image, .requirements-text, .requirements-image, ' +
        '.story-text, .story-image, .volunteer-intro'
    );

    if (revealSections.length > 0) {
        const sectionObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    sectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

        revealSections.forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = (i % 3) * 0.1 + 's';
            sectionObserver.observe(el);
        });
    }

    // ========== BACK TO TOP BUTTON ==========
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="18 15 12 9 6 15"/>
        </svg>
    `;
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);

    function setBackToTopStyle(visible) {
        backToTopBtn.style.cssText = `
            position: fixed;
            bottom: 1rem;
            left: 50%;
            transform: translateX(-50%);
            width: 48px;
            height: 48px;
            background: transparent;
            color: var(--primary);
            border: none;
            border-radius: 0;
            cursor: pointer;
            display: ${visible ? 'flex' : 'none'};
            align-items: center;
            justify-content: center;
            box-shadow: none;
            transition: transform 0.3s ease, opacity 0.3s ease;
            z-index: 998;
            opacity: 0.7;
        `;
        backToTopBtn.onmouseover = () => { backToTopBtn.style.opacity = '1'; };
        backToTopBtn.onmouseout = () => { backToTopBtn.style.opacity = '0.7'; };
        backToTopBtn.querySelector('svg').style.cssText = 'width: 22px; height: 22px;';
    }

    setBackToTopStyle(false);

    window.addEventListener('scroll', throttle(function () {
        setBackToTopStyle(window.pageYOffset > 500);
    }, 100), { passive: true });

    window.addEventListener('resize', debounce(function () {
        if (backToTopBtn.style.display !== 'none') {
            setBackToTopStyle(true);
        }
    }, 150));

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    backToTopBtn.addEventListener('mouseenter', function () {
        this.style.transform = 'translateX(-50%) translateY(-5px)';
        this.style.boxShadow = '0 6px 25px rgba(30, 64, 175, 0.4)';
    });

    backToTopBtn.addEventListener('mouseleave', function () {
        this.style.transform = 'translateX(-50%) translateY(0)';
        this.style.boxShadow = '0 4px 20px rgba(30, 64, 175, 0.3)';
    });
    // Hero image carousel removed - using static background image

    // ========== CAROUSEL SLIDER (MOBILE OPTIMIZED) ==========
    function initCarousel(trackId, dotsContainerId, desktopVisibleCount = 3) {
        const track = document.getElementById(trackId);
        if (!track) return;

        const container    = track.closest('.carousel-container');
        const prevBtn      = container.querySelector('.carousel-prev');
        const nextBtn      = container.querySelector('.carousel-next');
        const dotsContainer = document.getElementById(dotsContainerId);
        const items        = Array.from(track.children);
        let current        = 0;
        let isTransitioning = false;

        function getVisibleCount() {
            return window.innerWidth <= 768 ? 1 : desktopVisibleCount;
        }

        function getMaxIndex() {
            return Math.max(0, items.length - getVisibleCount());
        }

        function buildDots() {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            for (let i = 0; i <= getMaxIndex(); i++) {
                const dot = document.createElement('button');
                dot.className = 'carousel-dot' + (i === current ? ' active' : '');
                dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
                dot.addEventListener('click', () => goTo(i));
                dotsContainer.appendChild(dot);
            }
        }

        function updateDots() {
            if (!dotsContainer) return;
            dotsContainer.querySelectorAll('.carousel-dot')
                .forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function updateButtons() {
            // Buttons always enabled for infinite loop
            prevBtn.style.opacity = '1';
            nextBtn.style.opacity = '1';
            prevBtn.style.pointerEvents = 'auto';
            nextBtn.style.pointerEvents = 'auto';
        }

        function goTo(index) {
            if (isTransitioning) return;
            isTransitioning = true;

            const max = getMaxIndex();
            // Enable infinite looping
            if (index < 0) {
                current = max;
            } else if (index > max) {
                current = 0;
            } else {
                current = index;
            }


            let itemWidth;
            if (window.innerWidth <= 768) {
                // On mobile, use viewport width for each slide
                itemWidth = window.innerWidth;
            } else {
                const gap = parseFloat(window.getComputedStyle(track).gap) || 32;
                itemWidth = items[0].offsetWidth + gap;
            }

            track.style.transition = 'transform 0.4s ease';
            track.style.transform  = `translateX(-${current * itemWidth}px)`;

            updateDots();
            updateButtonsForInfiniteLoop();
            setTimeout(() => { isTransitioning = false; }, 400);
        }

        prevBtn.addEventListener('click', () => goTo(current - 1));
        nextBtn.addEventListener('click', () => goTo(current + 1));
        
        // Update button visibility for infinite loop
        function updateButtonsForInfiniteLoop() {
            prevBtn.style.opacity = '1';
            nextBtn.style.opacity = '1';
            prevBtn.style.pointerEvents = 'auto';
            nextBtn.style.pointerEvents = 'auto';
        }

        let touchStartX = 0;
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        track.addEventListener('touchend', (e) => {
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
        }, { passive: true });

        window.addEventListener('resize', debounce(() => {
            current = Math.min(current, getMaxIndex());
            buildDots();
            goTo(current);
        }, 250));

        buildDots();
        updateButtonsForInfiniteLoop();
    }

    initCarousel('purposeTrack', 'purposeDots');
    initCarousel('workTrack',    'workDots');
    initCarousel('teamTrack',    'teamDots', 4);

    // ========== CONTACT FORM VALIDATION & SUBMISSION ==========
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {

        // --- Prefill subject from URL query param (e.g. ?subject=volunteer) ---
        const urlParams = new URLSearchParams(window.location.search);
        const subjectParam = urlParams.get('subject');
        const subjectSelect = document.getElementById('subject');
        if (subjectParam && subjectSelect) {
            const option = subjectSelect.querySelector(`option[value="${subjectParam}"]`);
            if (option) {
                subjectSelect.value = subjectParam;
            }
        }

        // --- Helper: show error under a field ---
        function showError(input, msg) {
            clearError(input);
            input.classList.add('field-error');
            const err = document.createElement('span');
            err.className = 'field-error-msg';
            err.textContent = msg;
            const container = input.closest('.form-group') || input.parentNode;
            container.appendChild(err);
        }

        // --- Helper: clear error from a field ---
        function clearError(input) {
            input.classList.remove('field-error');
            const container = input.closest('.form-group') || input.parentNode;
            const existing = container.querySelector('.field-error-msg');
            if (existing) existing.remove();
            const phoneErr = document.getElementById('phoneError');
            if (phoneErr && input.id === 'phone') {
                phoneErr.textContent = '';
                phoneErr.classList.remove('show');
            }
        }

        // --- Helper: show success popup ---
        function showSuccessPopup() {
            const overlay = document.createElement('div');
            overlay.className = 'success-popup-overlay';
            overlay.innerHTML = `
                <div class="success-popup">
                    <div class="success-popup-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                    </div>
                    <h4>Message Sent!</h4>
                    <p>Thank you for reaching out. We'll get back to you within 24-48 hours.</p>
                    <button class="success-popup-close">OK, Got it!</button>
                </div>`;
            document.body.appendChild(overlay);
            overlay.querySelector('.success-popup-close').addEventListener('click', function () {
                overlay.remove();
            });
            overlay.addEventListener('click', function (e) {
                if (e.target === overlay) overlay.remove();
            });
        }

        // --- Helper: show error popup ---
        function showErrorPopup(title, msg) {
            const overlay = document.createElement('div');
            overlay.className = 'success-popup-overlay';
            overlay.innerHTML = `
                <div class="success-popup">
                    <div class="success-popup-icon" style="background: rgba(239, 68, 68, 0.15); color: #ef4444;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                    </div>
                    <h4>${title}</h4>
                    <p>${msg}</p>
                    <button class="success-popup-close" style="background: #ef4444;">Close</button>
                </div>`;
            document.body.appendChild(overlay);
            overlay.querySelector('.success-popup-close').addEventListener('click', function () {
                overlay.remove();
            });
            overlay.addEventListener('click', function (e) {
                if (e.target === overlay) overlay.remove();
            });
        }

        // --- Validate full form, return true if valid ---
        function validateForm() {
            let valid = true;

            const name    = document.getElementById('name');
            const email   = document.getElementById('email');
            const phone   = document.getElementById('phone');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');

            // Name
            if (!name.value.trim()) {
                showError(name, 'Please enter your full name'); valid = false;
            } else { clearError(name); }

            // Email — strict validation
            const rawEmail = email.value.trim();
            const lowerEmail = rawEmail.toLowerCase();
            email.value = lowerEmail;

            let emailValid = true;
            if (!lowerEmail) {
                showError(email, 'Please enter your email address');
                valid = false;
                emailValid = false;
            } else if (
                lowerEmail.length > 254 ||
                /\s/.test(lowerEmail) ||
                lowerEmail.indexOf('@') === -1 ||
                lowerEmail.indexOf('@') !== lowerEmail.lastIndexOf('@') ||
                lowerEmail.startsWith('.') ||
                lowerEmail.endsWith('.') ||
                lowerEmail.includes('..')
            ) {
                emailValid = false;
            } else {
                const parts = lowerEmail.split('@');
                const local = parts[0];
                const domain = parts[1];
                if (!local || !domain || local.startsWith('.') || local.endsWith('.')) {
                    emailValid = false;
                } else if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {
                    emailValid = false;
                } else {
                    const domainParts = domain.split('.');
                    const tld = domainParts[domainParts.length - 1];
                    if (!/^[a-z]{2,}$/i.test(tld)) {
                        emailValid = false;
                    }
                }
            }
            if (!emailValid && lowerEmail) {
                showError(email, 'Enter a valid email like name@example.com');
                valid = false;
            } else if (emailValid) {
                clearError(email);
            }

            // Phone (optional) — country-wise validation
            const phoneVal = phone.value.trim();
            if (phoneVal !== '') {
                const digits = phoneVal.replace(/\D/g, '');
                const itiInstance = window.iti || (window.intlTelInputGlobals ? window.intlTelInputGlobals.getInstance(phone) : null);
                const countryData = itiInstance ? itiInstance.getSelectedCountryData() : { iso2: 'in', dialCode: '91' };
                const iso2 = (countryData.iso2 || 'in').toLowerCase();

                // Reject numbers where all digits are the same
                if (/^(\d)\1+$/.test(digits)) {
                    showError(phone, 'Enter a valid phone number for the selected country');
                    valid = false;
                } else if (iso2 === 'in') {
                    // India (+91): exactly 10 digits starting with 6, 7, 8 or 9
                    if (!/^[6-9]\d{9}$/.test(digits)) {
                        showError(phone, 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9');
                        valid = false;
                    } else {
                        clearError(phone);
                    }
                } else {
                    // Other countries: standard international phone length (7 to 15 digits)
                    if (digits.length < 7) {
                        showError(phone, 'Phone number is too short for the selected country');
                        valid = false;
                    } else if (digits.length > 15) {
                        showError(phone, 'Phone number is too long for the selected country');
                        valid = false;
                    } else {
                        clearError(phone);
                    }
                }
            } else {
                clearError(phone);
            }

            // Subject
            if (!subject.value) {
                showError(subject, 'Please select a subject'); valid = false;
            } else { clearError(subject); }

            // Message — minimum 2 words
            const words = message.value.trim().split(/\s+/).filter(w => w.length > 0);
            if (words.length === 0) {
                showError(message, 'Please write your message'); valid = false;
            } else if (words.length < 2) {
                showError(message, 'Your message must have at least 2 words'); valid = false;
            } else { clearError(message); }

            return valid;
        }

        // --- Clear error on input/change ---
        ['name','email','phone','subject','message'].forEach(function(id) {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', function () { clearError(el); });
                el.addEventListener('change', function () { clearError(el); });
            }
        });

        // Email blur validation
        const emailEl = document.getElementById('email');
        if (emailEl) {
            emailEl.addEventListener('blur', function () {
                const val = emailEl.value.trim().toLowerCase();
                emailEl.value = val;
                if (!val) return;
                let isValid = true;
                if (
                    val.length > 254 ||
                    /\s/.test(val) ||
                    val.indexOf('@') === -1 ||
                    val.indexOf('@') !== val.lastIndexOf('@') ||
                    val.startsWith('.') ||
                    val.endsWith('.') ||
                    val.includes('..')
                ) {
                    isValid = false;
                } else {
                    const parts = val.split('@');
                    const local = parts[0];
                    const domain = parts[1];
                    if (!local || !domain || local.startsWith('.') || local.endsWith('.')) {
                        isValid = false;
                    } else if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {
                        isValid = false;
                    } else {
                        const domainParts = domain.split('.');
                        const tld = domainParts[domainParts.length - 1];
                        if (!/^[a-z]{2,}$/i.test(tld)) {
                            isValid = false;
                        }
                    }
                }
                if (!isValid) {
                    showError(emailEl, 'Enter a valid email like name@example.com');
                } else {
                    clearError(emailEl);
                }
            });
        }

        // Phone blur validation
        const phoneEl = document.getElementById('phone');
        if (phoneEl) {
            phoneEl.addEventListener('blur', function () {
                const val = phoneEl.value.trim();
                if (!val) {
                    clearError(phoneEl);
                    return;
                }
                const digits = val.replace(/\D/g, '');
                const itiInstance = window.iti || (window.intlTelInputGlobals ? window.intlTelInputGlobals.getInstance(phoneEl) : null);
                const countryData = itiInstance ? itiInstance.getSelectedCountryData() : { iso2: 'in', dialCode: '91' };
                const iso2 = (countryData.iso2 || 'in').toLowerCase();

                if (/^(\d)\1+$/.test(digits)) {
                    showError(phoneEl, 'Enter a valid phone number for the selected country');
                    return;
                }
                if (iso2 === 'in') {
                    if (!/^[6-9]\d{9}$/.test(digits)) {
                        showError(phoneEl, 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9');
                    } else {
                        clearError(phoneEl);
                    }
                } else {
                    if (digits.length < 7) {
                        showError(phoneEl, 'Phone number is too short for the selected country');
                    } else if (digits.length > 15) {
                        showError(phoneEl, 'Phone number is too long for the selected country');
                    } else {
                        clearError(phoneEl);
                    }
                }
            });
        }

        // --- Form submit ---
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!validateForm()) return;

            // Sync Formspree _replyto field with email
            const emailInput = document.getElementById('email');
            const replyToInput = contactForm.querySelector('input[name="_replyto"]');
            if (replyToInput && emailInput) {
                replyToInput.value = emailInput.value.trim().toLowerCase();
            }

            // Sync hidden E.164 phone into #phoneHidden
            const phoneInput = document.getElementById('phone');
            const hiddenPhone = document.getElementById('phoneHidden');
            if (hiddenPhone) {
                const pVal = phoneInput ? phoneInput.value.trim() : '';
                if (!pVal) {
                    hiddenPhone.value = '';
                } else {
                    const itiInstance = window.iti || (window.intlTelInputGlobals ? window.intlTelInputGlobals.getInstance(phoneInput) : null);
                    let synced = false;
                    if (itiInstance && typeof itiInstance.getNumber === 'function') {
                        try {
                            hiddenPhone.value = itiInstance.getNumber();
                            synced = true;
                        } catch (err) {}
                    }
                    if (!synced && itiInstance) {
                        const dial = itiInstance.getSelectedCountryData().dialCode || '';
                        hiddenPhone.value = dial ? '+' + dial + pVal.replace(/\D/g, '') : '+' + pVal.replace(/\D/g, '');
                    }
                }
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';

            const formData = new FormData(contactForm);

            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
            .then(function (response) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                if (response.ok) {
                    contactForm.reset();
                    showSuccessPopup();
                } else {
                    showErrorPopup('Submission Failed', 'Something went wrong while sending your message. Please try again or email us directly at jaitifoundation@gmail.com.');
                }
            })
            .catch(function () {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                showErrorPopup('Connection Error', 'Network error detected. Please check your internet connection and try again.');
            });
        });
    }
    
    // ========== FAQ ACCORDION ==========
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', function () {
    document.body.classList.add('loaded');
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeIn 1s ease-out';
    }
});

// ========== ENHANCED GALLERY LIGHTBOX ==========
let currentLightboxIndex = 0;
let galleryImages = [];
let lightboxTriggerEl = null;
let lightboxHistoryPushed = false;

function getFullResImageSrc(item, img) {
    if (item.dataset.highres) {
        return item.dataset.highres;
    }
    const srcset = img.getAttribute('srcset');
    if (srcset) {
        const candidates = srcset.split(',').map(part => {
            const tokens = part.trim().split(/\s+/);
            const url = tokens[0] || '';
            const descriptor = tokens[1] || '0w';
            const width = parseInt(descriptor, 10) || 0;
            return { url, width };
        }).filter(c => c.url);
        if (candidates.length > 0) {
            candidates.sort((a, b) => b.width - a.width);
            return candidates[0].url;
        }
    }
    return img.currentSrc || img.src;
}

function triggerGalleryItemOpen(galleryItem) {
    const galleryGrid = galleryItem.closest('.gallery-grid');
    if (!galleryGrid) return;

    const items = Array.from(galleryGrid.querySelectorAll('.gallery-item')).filter(item => {
        return window.getComputedStyle(item).display !== 'none';
    });

    galleryImages = items.map(item => {
        const img = item.querySelector('img');
        const titleEl = item.querySelector('.gallery-caption h3') || item.querySelector('h3');
        const descEl = item.querySelector('.gallery-caption p') || item.querySelector('p');
        return {
            src: getFullResImageSrc(item, img),
            alt: img.alt || '',
            title: item.dataset.title || (titleEl ? titleEl.textContent.trim() : ''),
            desc: item.dataset.desc || (descEl ? descEl.textContent.trim() : '')
        };
    });

    const foundIndex = items.indexOf(galleryItem);
    currentLightboxIndex = foundIndex !== -1 ? foundIndex : 0;
    lightboxTriggerEl = galleryItem;
    openLightbox(currentLightboxIndex);
}

document.addEventListener('click', function(e) {
    const galleryItem = e.target.closest('.gallery-item');
    if (galleryItem) {
        triggerGalleryItemOpen(galleryItem);
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const galleryItem = e.target.closest('.gallery-item');
    if (galleryItem) {
        e.preventDefault();
        triggerGalleryItemOpen(galleryItem);
    }
});

window.addEventListener('popstate', function() {
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    if (lightboxOverlay && lightboxOverlay.classList.contains('active')) {
        lightboxHistoryPushed = false;
        closeLightbox(true);
    }
});

function openLightbox(index) {
    if (index < 0) return;
    if (index >= galleryImages.length) return;

    currentLightboxIndex = index;

    let lightboxOverlay = document.getElementById('lightbox-overlay');
    const wasAlreadyOpen = !!(lightboxOverlay && lightboxOverlay.classList.contains('active'));

    if (!lightboxOverlay) {
        lightboxOverlay = document.createElement('div');
        lightboxOverlay.id = 'lightbox-overlay';
        lightboxOverlay.className = 'lightbox-overlay';
        lightboxOverlay.setAttribute('role', 'dialog');
        lightboxOverlay.setAttribute('aria-modal', 'true');
        lightboxOverlay.setAttribute('aria-label', 'Gallery photo viewer');
        lightboxOverlay.innerHTML = `
            <div class="lightbox-modal">
                <button type="button" class="lightbox-close" aria-label="Close photo viewer" title="Close (ESC)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <button type="button" class="lightbox-prev" aria-label="Previous photo" title="Previous">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <div class="lightbox-image-container">
                    <img class="lightbox-image" src="" alt="">
                </div>
                <button type="button" class="lightbox-next" aria-label="Next photo" title="Next">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
                <div class="lightbox-caption-box" id="lightboxCaptionBox" style="display:none">
                    <h4 id="lightboxTitle"></h4>
                    <p id="lightboxDesc"></p>
                </div>
                <div class="lightbox-counter" aria-live="polite">
                    <span class="current">1</span> / <span class="total">1</span>
                </div>
            </div>
        `;
        document.body.appendChild(lightboxOverlay);

        // Event listeners
        lightboxOverlay.querySelector('.lightbox-close').addEventListener('click', () => closeLightbox(false));
        lightboxOverlay.querySelector('.lightbox-prev').addEventListener('click', () => showPrevious());
        lightboxOverlay.querySelector('.lightbox-next').addEventListener('click', () => showNext());

        lightboxOverlay.addEventListener('click', function(e) {
            if (e.target === lightboxOverlay) {
                closeLightbox(false);
            }
        });

        // Single-finger touch swipe support (pinch-zoom safe)
        let touchStartX = 0;
        let touchStartY = 0;
        let isSingleTouchSwipe = false;

        lightboxOverlay.addEventListener('touchstart', function(e) {
            if (e.touches.length === 1) {
                isSingleTouchSwipe = true;
                touchStartX = e.touches[0].screenX;
                touchStartY = e.touches[0].screenY;
            } else {
                isSingleTouchSwipe = false;
            }
        }, { passive: true });

        lightboxOverlay.addEventListener('touchmove', function(e) {
            if (e.touches.length > 1) {
                isSingleTouchSwipe = false;
            }
        }, { passive: true });

        lightboxOverlay.addEventListener('touchend', function(e) {
            if (!isSingleTouchSwipe || e.touches.length > 0 || e.changedTouches.length !== 1) {
                isSingleTouchSwipe = false;
                return;
            }
            const diffX = e.changedTouches[0].screenX - touchStartX;
            const diffY = e.changedTouches[0].screenY - touchStartY;
            isSingleTouchSwipe = false;

            if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.2) {
                if (diffX < 0) {
                    showNext();
                } else {
                    showPrevious();
                }
            }
        }, { passive: true });
    }

    // Ensure keyboard listener is active whenever lightbox opens
    document.removeEventListener('keydown', handleLightboxKeyboard);
    document.addEventListener('keydown', handleLightboxKeyboard);

    // Update image, caption and counter
    const img = lightboxOverlay.querySelector('.lightbox-image');
    const currentItem = galleryImages[index];
    img.src = currentItem.src;
    img.alt = currentItem.alt;

    const captionBox = lightboxOverlay.querySelector('#lightboxCaptionBox');
    const titleEl = lightboxOverlay.querySelector('#lightboxTitle');
    const descEl = lightboxOverlay.querySelector('#lightboxDesc');

    if (captionBox && (currentItem.title || currentItem.desc)) {
        if (titleEl) titleEl.textContent = currentItem.title || '';
        if (descEl) descEl.textContent = currentItem.desc || '';
        captionBox.style.display = 'block';
    } else if (captionBox) {
        captionBox.style.display = 'none';
    }

    lightboxOverlay.querySelector('.current').textContent = index + 1;
    lightboxOverlay.querySelector('.total').textContent = galleryImages.length;

    // Update nav buttons state
    const prevBtn = lightboxOverlay.querySelector('.lightbox-prev');
    const nextBtn = lightboxOverlay.querySelector('.lightbox-next');
    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) nextBtn.disabled = index >= galleryImages.length - 1;

    lightboxOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Push history entry once on initial open so phone Back button closes lightbox
    if (!wasAlreadyOpen) {
        try {
            if (!history.state || !history.state.jaitiLightboxOpen) {
                history.pushState({ jaitiLightboxOpen: true }, '');
                lightboxHistoryPushed = true;
            }
        } catch (err) {
            lightboxHistoryPushed = false;
        }
        const closeBtn = lightboxOverlay.querySelector('.lightbox-close');
        if (closeBtn) closeBtn.focus();
    }
}

function closeLightbox(fromPopState) {
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    if (lightboxOverlay) {
        lightboxOverlay.classList.remove('active');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleLightboxKeyboard);

        if (!fromPopState && lightboxHistoryPushed) {
            lightboxHistoryPushed = false;
            try {
                if (history.state && history.state.jaitiLightboxOpen) {
                    history.back();
                }
            } catch (err) {
                // Ignore history errors in restricted contexts
            }
        }

        if (lightboxTriggerEl && typeof lightboxTriggerEl.focus === 'function') {
            lightboxTriggerEl.focus();
            lightboxTriggerEl = null;
        }
    }
}

function showNext() {
    if (currentLightboxIndex < galleryImages.length - 1) {
        openLightbox(currentLightboxIndex + 1);
    }
}

function showPrevious() {
    if (currentLightboxIndex > 0) {
        openLightbox(currentLightboxIndex - 1);
    }
}

function handleLightboxKeyboard(e) {
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    if (!lightboxOverlay || !lightboxOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeLightbox(false);
    } else if (e.key === 'ArrowRight') {
        showNext();
    } else if (e.key === 'ArrowLeft') {
        showPrevious();
    } else if (e.key === 'Tab') {
        const focusables = Array.from(
            lightboxOverlay.querySelectorAll('button:not([disabled])')
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
}


// ========== UTILITY FUNCTIONS ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => { clearTimeout(timeout); func(...args); };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args    = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================================
// FLIPKART-STYLE NETWORK CONNECTIVITY UX MANAGER
// ==========================================================
(function initFlipkartStyleOfflineManager() {
    let offlineBanner = null;
    let offlineToast = null;
    let toastTimer = null;
    let onlineRestoreTimer = null;
    let isCurrentlyOffline = false;

    function createBannerElements() {
        if (!document.getElementById('jaiti-offline-banner')) {
            offlineBanner = document.createElement('div');
            offlineBanner.id = 'jaiti-offline-banner';
            offlineBanner.className = 'state-offline';
            offlineBanner.setAttribute('role', 'alert');
            offlineBanner.setAttribute('aria-live', 'assertive');
            offlineBanner.innerHTML = `
                <span class="banner-pulse"></span>
                <span class="banner-icon">📡</span>
                <span class="banner-text">You are offline. Reconnect to load new updates.</span>
            `;
            document.body.appendChild(offlineBanner);
        } else {
            offlineBanner = document.getElementById('jaiti-offline-banner');
        }

        if (!document.getElementById('jaiti-offline-toast')) {
            offlineToast = document.createElement('div');
            offlineToast.id = 'jaiti-offline-toast';
            offlineToast.textContent = "⚡ You're offline. Reconnect to navigate.";
            document.body.appendChild(offlineToast);
        } else {
            offlineToast = document.getElementById('jaiti-offline-toast');
        }
    }

    function showOfflineToast(message) {
        if (!offlineToast) return;
        if (message) offlineToast.textContent = message;
        offlineToast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            offlineToast.classList.remove('visible');
        }, 2200);
    }

    function setOfflineState(offline, notifyUser = true) {
        isCurrentlyOffline = offline;
        createBannerElements();

        if (offline) {
            // Apply grayscale to HTML and Body
            document.documentElement.classList.add('app-offline-active');
            document.body.classList.add('app-offline-active');

            if (offlineBanner && notifyUser) {
                clearTimeout(onlineRestoreTimer);
                offlineBanner.className = 'state-offline visible';
                offlineBanner.innerHTML = `
                    <span class="banner-pulse"></span>
                    <span class="banner-icon">📡</span>
                    <span class="banner-text">You are offline. Reconnect to load new updates.</span>
                `;
            }
        } else {
            // Remove grayscale
            document.documentElement.classList.remove('app-offline-active');
            document.body.classList.remove('app-offline-active');

            if (offlineBanner && notifyUser) {
                offlineBanner.className = 'state-online visible';
                offlineBanner.innerHTML = `
                    <span class="banner-pulse"></span>
                    <span class="banner-icon">⚡</span>
                    <span class="banner-text">Back online! Reconnected</span>
                `;

                clearTimeout(onlineRestoreTimer);
                onlineRestoreTimer = setTimeout(() => {
                    offlineBanner.classList.remove('visible');
                }, 2600);
            }
        }
    }

    // Intercept clicks on links, buttons, and form submits while offline
    function interceptOfflineClicks(e) {
        if (!isCurrentlyOffline) return;

        // Check if user clicked an interactive link or button
        const target = e.target.closest('a, button, input[type="submit"], input[type="button"], [role="button"], form');
        if (target) {
            // Stop navigation & prevent network request failure
            e.preventDefault();
            e.stopPropagation();
            showOfflineToast("⚡ You're offline. Reconnect to navigate.");
        }
    }

    // Window network event listeners
    window.addEventListener('offline', () => {
        setOfflineState(true, true);
    });

    window.addEventListener('online', () => {
        setOfflineState(false, true);
    });

    // Capture-phase listener for clicks
    document.addEventListener('click', interceptOfflineClicks, true);

    // Initial check on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (navigator.onLine === false) {
                setOfflineState(true, true);
            }
        });
    } else {
        if (navigator.onLine === false) {
            setOfflineState(true, true);
        }
    }
})();

// ==========================================================
// COOKIE-FREE, DPDP-COMPLIANT DAILY VISITOR COUNTER
// Stores only aggregated daily counts (no cookies, no IPs, no PII)
// ==========================================================
(function initPrivacyFriendlyVisitorCounter() {
    const rawPath = (window.location.pathname || '/').toLowerCase();
    const host = (window.location.hostname || '').toLowerCase();
    const ADMIN_EXCLUDE_KEY = 'jaiti_exclude_admin_device';

    // Never track admin pages; auto-mark admin dashboard browsers as excluded by default
    if (/admin-dashboard|admin-login/.test(rawPath)) {
        if (/admin-dashboard/.test(rawPath)) {
            try {
                if (localStorage.getItem(ADMIN_EXCLUDE_KEY) === null) {
                    localStorage.setItem(ADMIN_EXCLUDE_KEY, '1');
                }
            } catch (e) {}
        }
        return;
    }

    // Track ONLY live production domain (ignore localhost, preview URLs, staging)
    if (host !== 'jaiti.in' && host !== 'www.jaiti.in') return;

    // Never track browsers marked as Admin Device
    try {
        if (localStorage.getItem(ADMIN_EXCLUDE_KEY) === '1') return;
    } catch (e) {}

    // Skip offline browsers and automated crawlers, social previewers, and headless browsers
    if (navigator.onLine === false) return;
    const ua = navigator.userAgent || '';
    if (
        navigator.webdriver ||
        /bot|crawl|spider|slurp|mediapartners|headless|lighthouse|pagespeed|preview|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|applebot|yandex|baiduspider|duckduckbot|puppeteer|playwright/i.test(ua)
    ) {
        return;
    }

    function getIstDayKey() {
        try {
            const parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Kolkata',
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }).formatToParts(new Date());
            const y = parts.find(p => p.type === 'year')?.value;
            const m = parts.find(p => p.type === 'month')?.value;
            const d = parts.find(p => p.type === 'day')?.value;
            if (y && m && d) return `${y}-${m}-${d}`;
        } catch (e) {}
        return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
    }

    function getPageSlug(pathname) {
        const file = pathname.split('/').pop() || 'index.html';
        const map = {
            '': 'home',
            'index.html': 'home',
            'about.html': 'about',
            'programs.html': 'programs',
            'gallery.html': 'gallery',
            'volunteer.html': 'volunteer',
            'contact.html': 'contact',
            'support.html': 'support',
            'youtube.html': 'youtube',
            'sadak-kinare-wala-school.html': 'story_en',
            'sadak-kinare-wala-school-hindi.html': 'story_hi',
            'privacy-policy.html': 'privacy',
            'terms-and-conditions.html': 'terms',
            'child-safety-policy.html': 'child_safety'
        };
        return map[file] || 'other';
    }

    function getDeviceField() {
        const w = window.innerWidth || screen.width || 1024;
        if (/ipad|tablet|playbook|silk/i.test(ua) || (w >= 640 && w <= 1024 && /android/i.test(ua))) {
            return 'deviceTablet';
        }
        if (/mobi|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua) || w < 640) {
            return 'deviceMobile';
        }
        return 'deviceDesktop';
    }

    function getReferrerField() {
        const ref = document.referrer || '';
        if (!ref) return 'refDirect';
        try {
            const refHost = new URL(ref).hostname.toLowerCase();
            if (!refHost || refHost === host || refHost.endsWith('jaiti.in')) {
                return 'refDirect';
            }
            if (/google\.|bing\.|duckduckgo\.|yahoo\.|search\./.test(refHost)) {
                return 'refGoogle';
            }
            if (/instagram\.|facebook\.|fb\.|youtube\.|youtu\.be|whatsapp\.|wa\.me|linkedin\.|twitter\.|x\.com|t\.co/.test(refHost)) {
                return 'refSocial';
            }
            return 'refOther';
        } catch (e) {
            return 'refDirect';
        }
    }

    function recordVisit() {
        if (document.visibilityState === 'prerender') return;

        const dayKey = getIstDayKey();
        const pageSlug = getPageSlug(rawPath);
        const now = Date.now();
        const docPath = `projects/jaiti-foundation-3b174/databases/(default)/documents/daily-updates/visitor_day_${dayKey}`;

        // 60-second rapid-refresh debounce per page (prevents accidental F5/reload spikes)
        try {
            const cooldownKey = `jaiti_pv_ts_${pageSlug}`;
            const lastTs = Number(localStorage.getItem(cooldownKey) || 0);
            if (lastTs && now - lastTs < 60 * 1000) {
                return;
            }
            localStorage.setItem(cooldownKey, String(now));
        } catch (e) {}

        // Persistent cross-tab daily unique flag (counts max 1 unique visit per browser per IST day)
        let isNewDailyVisitor = true;
        try {
            const lastDayKey = 'jaiti_visitor_last_day';
            if (localStorage.getItem(lastDayKey) === dayKey) {
                isNewDailyVisitor = false;
            } else {
                localStorage.setItem(lastDayKey, dayKey);
            }
        } catch (e) {
            try {
                const sessionFlagKey = `jaiti_visit_session_${dayKey}`;
                if (sessionStorage.getItem(sessionFlagKey)) {
                    isNewDailyVisitor = false;
                } else {
                    sessionStorage.setItem(sessionFlagKey, '1');
                }
            } catch (err) {
                isNewDailyVisitor = false;
            }
        }

        const fieldTransforms = [
            { fieldPath: 'totalViews', increment: { integerValue: '1' } },
            { fieldPath: `page_${pageSlug}`, increment: { integerValue: '1' } }
        ];

        if (isNewDailyVisitor) {
            fieldTransforms.push(
                { fieldPath: 'uniqueSessions', increment: { integerValue: '1' } },
                { fieldPath: getDeviceField(), increment: { integerValue: '1' } },
                { fieldPath: getReferrerField(), increment: { integerValue: '1' } }
            );
        }

        const commitPayload = {
            writes: [
                {
                    update: {
                        name: docPath,
                        fields: {
                            recordType: { stringValue: 'site_visitor_daily' },
                            dayKey: { stringValue: dayKey },
                            updatedAtMs: { integerValue: String(now) }
                        }
                    },
                    updateMask: {
                        fieldPaths: ['recordType', 'dayKey', 'updatedAtMs']
                    },
                    updateTransforms: fieldTransforms
                }
            ]
        };

        fetch('https://firestore.googleapis.com/v1/projects/jaiti-foundation-3b174/databases/(default)/documents:commit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(commitPayload),
            keepalive: true
        }).catch(() => {});
    }

    function scheduleVisitRecord() {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => recordVisit(), { timeout: 2500 });
        } else {
            setTimeout(recordVisit, 1200);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', scheduleVisitRecord, { once: true });
    } else {
        scheduleVisitRecord();
    }
})();

// ==========================================================
// MOBILE RIGHT-EDGE SOCIAL DOCK (Pratham-style, <=960px only)
// ==========================================================
(function () {
    function mountMobileSocialDock() {
        if (document.querySelector('.mobile-social-dock')) return;

        const dock = document.createElement('aside');
        dock.className = 'mobile-social-dock';
        dock.setAttribute('aria-label', 'Social media links');

        const links = [
            {
                href: 'https://www.facebook.com/profile.php?id=61584517470665',
                label: 'Facebook',
                path: 'M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73z'
            },
            {
                href: 'https://www.linkedin.com/company/jaiti-foundation/',
                label: 'LinkedIn',
                path: 'M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.37 8.22 13.36 9.16 12.88 9.93V8.5H9.5C9.54 9.45 9.5 19.5 9.5 19.5H12.88V13.36C12.88 13.02 12.91 12.69 13.01 12.45C13.28 11.78 13.9 11.09 14.93 11.09C16.29 11.09 17.06 12.13 17.06 13.65V19.5H20.44V13.02Z'
            },
            {
                href: 'https://www.youtube.com/@foundationjaiti',
                label: 'YouTube',
                path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
            },
            {
                href: 'https://www.instagram.com/jaitifoundation/',
                label: 'Instagram',
                path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
            }
        ];

        dock.innerHTML = links.map(item =>
            `<a href="${item.href}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}">` +
            `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${item.path}"/></svg>` +
            `</a>`
        ).join('');

        document.body.appendChild(dock);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountMobileSocialDock, { once: true });
    } else {
        mountMobileSocialDock();
    }
})();

// ==========================================================
// COOKIE / BROWSER STORAGE NOTICE BANNER (Desktop + Mobile)
// ==========================================================
(function () {
    const STORAGE_KEY = 'jaiti_storage_notice_accepted';

    function isAccepted() {
        try {
            return localStorage.getItem(STORAGE_KEY) === '1';
        } catch (e) {
            return false;
        }
    }

    function updateBannerOffset(banner) {
        if (!banner || !document.body.classList.contains('cookie-banner-open')) return;
        const height = Math.ceil(banner.getBoundingClientRect().height);
        if (height > 0) {
            document.documentElement.style.setProperty('--cookie-banner-height', height + 'px');
        }
    }

    function mountCookieBanner() {
        if (isAccepted() || document.querySelector('.cookie-notice-banner')) return;

        const banner = document.createElement('div');
        banner.className = 'cookie-notice-banner';
        banner.setAttribute('role', 'region');
        banner.setAttribute('aria-label', 'Cookie and browser storage notice');
        banner.innerHTML =
            '<p class="cookie-notice-text">' +
            'We use essential browser storage (no tracking or ad cookies). See our Cookie Guidelines.' +
            '</p>' +
            '<div class="cookie-notice-actions">' +
            '<button type="button" class="cookie-btn-accept">Accept</button>' +
            '<a href="cookie-guidelines.html" class="cookie-btn-learn">Learn more</a>' +
            '</div>';

        const acceptBtn = banner.querySelector('.cookie-btn-accept');
        const onResize = () => updateBannerOffset(banner);

        acceptBtn.addEventListener('click', function () {
            try {
                localStorage.setItem(STORAGE_KEY, '1');
            } catch (e) {}
            window.removeEventListener('resize', onResize);
            document.body.classList.remove('cookie-banner-open');
            document.documentElement.style.removeProperty('--cookie-banner-height');
            banner.remove();
        });

        document.body.appendChild(banner);
        document.body.classList.add('cookie-banner-open');
        updateBannerOffset(banner);
        window.addEventListener('resize', onResize, { passive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountCookieBanner, { once: true });
    } else {
        mountCookieBanner();
    }
})();
