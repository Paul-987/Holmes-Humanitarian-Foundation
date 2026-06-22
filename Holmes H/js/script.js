document.addEventListener('DOMContentLoaded', () => {

    /* ===================== NAVBAR HIDE ON SCROLL ===================== */
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        let lastScroll = window.scrollY;

        window.addEventListener('scroll', () => {
            // Keep navbar visible on small screens so the toggler is always accessible
            if (window.innerWidth <= 991.98) {
                navbar.classList.remove('hide');
                lastScroll = window.scrollY;
                return;
            }

            const currentScroll = window.scrollY;

            if (currentScroll > lastScroll && currentScroll > 120) {
                navbar.classList.add('hide');
            } else if (currentScroll < lastScroll) {
                navbar.classList.remove('hide');
            }

            lastScroll = currentScroll;
        });

        // Ensure navbar is visible when resizing to small widths
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 991.98) navbar.classList.remove('hide');
        });
    }

    /* ===================== TOAST HELPER ===================== */
    function showToast(message) {
        let toast = document.querySelector('.toast-msg');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast-msg';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
    }
    window.showToast = showToast;

    /* ===================== GALLERY PREVIEW CAROUSEL ===================== */
    const galleryTrack = document.querySelector('.gallery-track');
    if (galleryTrack) {
        const originalCards = Array.from(galleryTrack.children);
        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            galleryTrack.appendChild(clone);
        });
    }

    /* ===================== GENERIC MODAL OPEN/CLOSE ===================== */
    function openModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
        const closeBtn = overlay.querySelector('.modal-close');
        if (closeBtn) closeBtn.addEventListener('click', () => closeModal(overlay));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
        }
    });

    /* ===================== CONTACT MODAL ===================== */
    const contactSubjectSelect = document.getElementById('contactSubject');

    function openContactModal(subject) {
        if (subject && contactSubjectSelect) {
            const optionExists = Array.from(contactSubjectSelect.options).some(o => o.value === subject);
            if (optionExists) contactSubjectSelect.value = subject;
        }
        const successMsg = document.querySelector('#contactModal .form-success-msg');
        if (successMsg) successMsg.classList.remove('show');
        const form = document.getElementById('contactForm');
        if (form) form.style.display = 'block';
        openModal('contactModal');
    }
    window.openContactModal = openContactModal;

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successMsg = document.querySelector('#contactModal .form-success-msg');
            contactForm.style.display = 'none';
            if (successMsg) successMsg.classList.add('show');
            showToast('Message ready — thank you for reaching out!');
        });
    }

    /* ===================== DONATE MODAL ===================== */

    /* --- Currency preset amounts map --- */
    const CURRENCY_PRESETS = {
        NGN: [
            { label: '₦5,000',  value: 5000 },
            { label: '₦10,000', value: 10000 },
            { label: '₦25,000', value: 25000 },
            { label: '₦50,000', value: 50000 },
        ],
        USD: [
            { label: '$25',  value: 25 },
            { label: '$50',  value: 50 },
            { label: '$100', value: 100 },
            { label: '$250', value: 250 },
        ],
        GBP: [
            { label: '£20',  value: 20 },
            { label: '£50',  value: 50 },
            { label: '£100', value: 100 },
            { label: '£200', value: 200 },
        ],
        EUR: [
            { label: '€25',  value: 25 },
            { label: '€50',  value: 50 },
            { label: '€100', value: 100 },
            { label: '€250', value: 250 },
        ],
    };

    const purposePills = document.querySelectorAll('.donate-purpose-pills button');
    const donatePurposeInput = document.getElementById('donatePurposeValue');
    const currencyValueInput = document.getElementById('donateCurrencyValue');
    const amountSymbol = document.getElementById('amountSymbol');
    const bankCards = document.querySelectorAll('.bank-details-card');
    const donateAmountInput = document.getElementById('donateAmount');
    const donateAmountPresetsEl = document.getElementById('donateAmountPresets');

    /* --- Render preset amount buttons for a given currency --- */
    function renderPresets(currencyCode) {
        if (!donateAmountPresetsEl) return;
        const presets = CURRENCY_PRESETS[currencyCode] || CURRENCY_PRESETS['NGN'];
        donateAmountPresetsEl.innerHTML = '';

        presets.forEach((preset, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'amount-preset-btn' + (idx === 2 ? ' active' : ''); // default 3rd option active
            btn.dataset.amount = preset.value;
            btn.textContent = preset.label;

            btn.addEventListener('click', () => {
                donateAmountPresetsEl.querySelectorAll('.amount-preset-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (donateAmountInput) donateAmountInput.value = preset.value;
            });

            donateAmountPresetsEl.appendChild(btn);
        });

        /* Set default amount to the 3rd preset */
        if (donateAmountInput) donateAmountInput.value = presets[2].value;
    }

    /* --- Typing a custom amount deselects presets --- */
    if (donateAmountInput) {
        donateAmountInput.addEventListener('input', () => {
            if (donateAmountPresetsEl) {
                donateAmountPresetsEl.querySelectorAll('.amount-preset-btn').forEach(b => b.classList.remove('active'));
            }
        });
    }

    /* --- Purpose pills --- */
    purposePills.forEach(btn => {
        btn.addEventListener('click', () => {
            purposePills.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (donatePurposeInput) donatePurposeInput.value = btn.dataset.purpose;
        });
    });

    /* --- Frequency toggle --- */
    const donateTogglePills = document.querySelectorAll('.donate-toggle button');
    donateTogglePills.forEach(btn => {
        btn.addEventListener('click', () => {
            donateTogglePills.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    /* --- Currency selection: swap bank card + symbol + presets --- */
    const currencyPills = document.querySelectorAll('#currencyPills button');

    function setCurrency(code, symbol) {
        bankCards.forEach(card => {
            card.style.display = (card.dataset.currencyDetails === code) ? '' : 'none';
        });
        if (amountSymbol) amountSymbol.textContent = symbol;
        if (currencyValueInput) currencyValueInput.value = code;
        renderPresets(code);
    }

    currencyPills.forEach(btn => {
        btn.addEventListener('click', () => {
            currencyPills.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setCurrency(btn.dataset.currency, btn.dataset.symbol);
        });
    });

    /* --- Open donate modal --- */
    function openDonateModal(purpose) {
        if (purpose && donatePurposeInput) {
            const target = Array.from(purposePills).find(b => b.dataset.purpose === purpose);
            if (target) {
                purposePills.forEach(b => b.classList.remove('active'));
                target.classList.add('active');
                donatePurposeInput.value = purpose;
            }
        }

        /* Reset to NGN */
        const defaultCurrencyBtn = document.querySelector('#currencyPills button[data-currency="NGN"]');
        if (defaultCurrencyBtn) {
            currencyPills.forEach(b => b.classList.remove('active'));
            defaultCurrencyBtn.classList.add('active');
            setCurrency('NGN', '₦');
        }

        const successMsg = document.querySelector('#donateModal .form-success-msg');
        if (successMsg) successMsg.classList.remove('show');
        const donateBody = document.getElementById('donateModalBody');
        if (donateBody) donateBody.style.display = 'block';
        const donateForm = document.getElementById('donateForm');
        if (donateForm) donateForm.style.display = 'block';

        openModal('donateModal');
    }
    window.openDonateModal = openDonateModal;

    /* --- Donate form submit --- */
    const donateForm = document.getElementById('donateForm');
    if (donateForm) {
        donateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successMsg = document.querySelector('#donateModal .form-success-msg');
            const donateBody = document.getElementById('donateModalBody');
            if (donateBody) donateBody.style.display = 'none';
            if (successMsg) successMsg.classList.add('show');
            showToast('Thank you! Your generosity changes lives.');
        });
    }

    /* --- Copy bank details --- */
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const text = btn.dataset.copy || '';
            navigator.clipboard.writeText(text).then(() => {
                showToast('Copied: ' + text);
            }).catch(() => {
                showToast('Copy this: ' + text);
            });
        });
    });

    /* ===================== NEWSLETTER FORM ===================== */
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const msg = document.querySelector('.footer-newsletter-msg');
            if (msg) msg.textContent = "You're subscribed — thank you!";
            newsletterForm.reset();
            showToast('Subscribed to the newsletter!');
        });
    }

    /* ===================== ANIMATED IMPACT COUNTERS ===================== */
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (counters.length) {
        const animateCounter = (el) => {
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            const duration = 1400;
            const start = performance.now();

            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const value = Math.floor(progress * target);
                el.textContent = value.toLocaleString() + suffix;
                if (progress < 1) requestAnimationFrame(tick);
                else el.textContent = target.toLocaleString() + suffix;
            }
            requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        counters.forEach(c => observer.observe(c));
    }

    /* ===================== SCROLL REVEAL ===================== */
    const revealEls = document.querySelectorAll('.about-glass-card, .our-programs-card, .gallery-card, .impact-stat');
    if (revealEls.length && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealEls.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            revealObserver.observe(el);
        });
    }

    /* ===================== INIT: render default NGN presets ===================== */
    renderPresets('NGN');

    /* ===================== NAV: close mobile menu on link click ===================== */
    const navbarCollapse = document.getElementById('navbarNavDropdown');
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarCollapse && navbarToggler) {
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    // trigger the toggler to close the collapse (Bootstrap will handle aria states)
                    navbarToggler.click();
                }
            });
        });
    }

});