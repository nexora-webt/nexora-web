```javascript
/* ==========================================================
   NEXORA WEB — SCRIPTS.JS
   FINAL MERGED VERSION
   Core / Navigation / Animations / Forms / UI / Utilities
   ========================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ======================================================
       NEXORA CONFIG
       ====================================================== */

    const Nexora = {

        config: {
            scrollOffset: 80,
            animationDuration: 600,
            mobileBreakpoint: 991,
            counterDuration: 1800,
        },

        selectors: {
            header: 'header, .site-header',
            navbar: '.navbar, .main-nav',
            navToggle: '.navbar-toggler, .menu-toggle',
            navMenu: '.navbar-collapse, .main-nav',
            scrollLinks: 'a[href^="#"]',
            backToTop: '#backToTop, #back-to-top, .back-to-top',
            lazyImages: 'img[data-src]',
            counters: '[data-counter], .counter',
            reveal: '[data-aos], .reveal, .fade-in, .animate-on-scroll, .service-card, .portfolio-card, .team-card, .review-card, .blog-card',
        },

        state: {
            isMobileMenuOpen: false,
            isScrolling: false,
            lastScrollY: window.scrollY,
        },

    };


    /* ======================================================
       UTILITY FUNCTIONS
       ====================================================== */

    const Utils = {

        exists(element) {
            return element !== null && element !== undefined;
        },


        getAll(selector, parent = document) {
            return Array.from(
                parent.querySelectorAll(selector)
            );
        },


        get(selector, parent = document) {
            return parent.querySelector(selector);
        },


        isMobile() {
            return window.innerWidth <= Nexora.config.mobileBreakpoint;
        },


        debounce(callback, delay = 150) {

            let timeout;

            return (...args) => {

                clearTimeout(timeout);

                timeout = setTimeout(() => {
                    callback(...args);
                }, delay);

            };

        },


        throttle(callback, limit = 100) {

            let waiting = false;

            return (...args) => {

                if (waiting) {
                    return;
                }

                callback(...args);

                waiting = true;

                setTimeout(() => {
                    waiting = false;
                }, limit);

            };

        },


        parseJSON(value, fallback = null) {

            if (!value) {
                return fallback;
            }

            try {

                return JSON.parse(value);

            } catch (error) {

                console.warn(
                    'Nexora: Invalid JSON value.',
                    error
                );

                return fallback;
            }

        },


        addClass(element, className) {

            if (!this.exists(element)) {
                return;
            }

            element.classList.add(className);
        },


        removeClass(element, className) {

            if (!this.exists(element)) {
                return;
            }

            element.classList.remove(className);
        },


        toggleClass(element, className, force = undefined) {

            if (!this.exists(element)) {
                return;
            }

            element.classList.toggle(
                className,
                force
            );
        },


        hasClass(element, className) {

            if (!this.exists(element)) {
                return false;
            }

            return element.classList.contains(
                className
            );
        },


        getCSRFToken() {

            const cookieValue = document.cookie
                .split('; ')
                .find(row =>
                    row.startsWith('csrftoken=')
                );

            if (!cookieValue) {
                return null;
            }

            return decodeURIComponent(
                cookieValue.split('=')[1]
            );
        },


        getCSRFTokenFromForm(form) {

            if (!this.exists(form)) {
                return null;
            }

            const input =
                form.querySelector(
                    'input[name="csrfmiddlewaretoken"]'
                );

            return input ? input.value : null;
        },


        escapeHTML(value) {

            if (
                value === null ||
                value === undefined
            ) {
                return '';
            }

            const div =
                document.createElement('div');

            div.textContent =
                String(value);

            return div.innerHTML;
        },


        scrollToElement(
            element,
            offset = Nexora.config.scrollOffset
        ) {

            if (!this.exists(element)) {
                return;
            }

            const elementTop =
                element.getBoundingClientRect().top +
                window.pageYOffset;

            window.scrollTo({

                top: Math.max(
                    elementTop - offset,
                    0
                ),

                behavior: 'smooth',

            });

        },

    };


    /* ======================================================
       SMOOTH SCROLL
       ====================================================== */

    const SmoothScroll = {

        init() {

            Utils.getAll(
                Nexora.selectors.scrollLinks
            ).forEach(link => {

                link.addEventListener(
                    'click',
                    this.handleClick
                );

            });

        },


        handleClick(event) {

            const link =
                event.currentTarget;

            const href =
                link.getAttribute('href');

            if (
                !href ||
                href === '#' ||
                href === 'javascript:void(0)'
            ) {
                return;
            }

            let target;

            try {

                target =
                    document.querySelector(href);

            } catch (error) {

                return;

            }

            if (!target) {
                return;
            }

            event.preventDefault();

            Utils.scrollToElement(target);

            Navigation.closeMobileMenu();

        },

    };


    /* ======================================================
       NAVIGATION
       ====================================================== */

    const Navigation = {

        header: null,
        toggle: null,
        menu: null,


        init() {

            this.header =
                Utils.get(
                    Nexora.selectors.header
                );

            this.toggle =
                Utils.get(
                    Nexora.selectors.navToggle
                );

            this.menu =
                Utils.get(
                    Nexora.selectors.navMenu
                );

            this.bindEvents();

            this.handleScroll();

        },


        bindEvents() {

            /* ----------------------------------------------
               Mobile Menu Toggle
               ---------------------------------------------- */

            if (this.toggle) {

                this.toggle.addEventListener(
                    'click',
                    event => {

                        event.preventDefault();

                        this.toggleMobileMenu();

                    }
                );

            }


            /* ----------------------------------------------
               Close Menu After Navigation Click
               ---------------------------------------------- */

            if (this.menu) {

                this.menu
                    .querySelectorAll('a')
                    .forEach(link => {

                        link.addEventListener(
                            'click',
                            () => {

                                this.closeMobileMenu();

                            }
                        );

                    });

            }


            /* ----------------------------------------------
               Close Menu Outside
               ---------------------------------------------- */

            document.addEventListener(
                'click',
                event => {

                    if (!Utils.isMobile()) {
                        return;
                    }

                    if (
                        !this.menu ||
                        !this.toggle
                    ) {
                        return;
                    }

                    const clickedInsideMenu =
                        this.menu.contains(
                            event.target
                        );

                    const clickedToggle =
                        this.toggle.contains(
                            event.target
                        );

                    if (
                        !clickedInsideMenu &&
                        !clickedToggle
                    ) {

                        this.closeMobileMenu();

                    }

                }
            );


            /* ----------------------------------------------
               Escape Key
               ---------------------------------------------- */

            document.addEventListener(
                'keydown',
                event => {

                    if (event.key === 'Escape') {

                        this.closeMobileMenu();

                        Dropdowns.closeAll();

                        Modals.closeAll();

                    }

                }
            );


            /* ----------------------------------------------
               Resize
               ---------------------------------------------- */

            window.addEventListener(
                'resize',
                Utils.debounce(
                    () => {

                        if (!Utils.isMobile()) {

                            this.closeMobileMenu();

                        }

                    },
                    150
                )
            );


            /* ----------------------------------------------
               Scroll
               ---------------------------------------------- */

            window.addEventListener(
                'scroll',
                Utils.throttle(
                    () => {

                        this.handleScroll();

                    },
                    50
                ),
                {
                    passive: true
                }
            );

        },


        toggleMobileMenu() {

            if (!this.menu) {
                return;
            }

            const isOpen =
                this.menu.classList.contains('active') ||
                this.menu.classList.contains('show');

            if (isOpen) {

                this.closeMobileMenu();

            } else {

                this.openMobileMenu();

            }

        },


        openMobileMenu() {

            if (!this.menu) {
                return;
            }

            this.menu.classList.add('active');
            this.menu.classList.add('show');

            if (this.toggle) {

                this.toggle.classList.add('active');

                this.toggle.setAttribute(
                    'aria-expanded',
                    'true'
                );

            }

            document.body.classList.add('menu-open');
            document.body.classList.add('mobile-menu-open');

            Nexora.state.isMobileMenuOpen = true;

        },


        closeMobileMenu() {

            if (this.menu) {

                this.menu.classList.remove('active');
                this.menu.classList.remove('show');

            }

            if (this.toggle) {

                this.toggle.classList.remove('active');

                this.toggle.setAttribute(
                    'aria-expanded',
                    'false'
                );

            }

            document.body.classList.remove(
                'menu-open'
            );

            document.body.classList.remove(
                'mobile-menu-open'
            );

            Nexora.state.isMobileMenuOpen = false;

        },


        handleScroll() {

            const currentScroll =
                window.scrollY;

            if (this.header) {

                if (currentScroll > 30) {

                    this.header.classList.add(
                        'scrolled'
                    );

                } else {

                    this.header.classList.remove(
                        'scrolled'
                    );

                }

            }

            Nexora.state.lastScrollY =
                currentScroll;

        },

    };


    /* ======================================================
       DROPDOWNS
       ====================================================== */

    const Dropdowns = {

        init() {

            Utils.getAll(
                '.dropdown-toggle'
            ).forEach(toggle => {

                toggle.addEventListener(
                    'click',
                    event => {

                        const parent =
                            toggle.closest(
                                '.dropdown'
                            );

                        if (!parent) {
                            return;
                        }

                        const menu =
                            parent.querySelector(
                                '.dropdown-menu'
                            );

                        if (!menu) {
                            return;
                        }

                        const isOpen =
                            parent.classList.contains(
                                'active'
                            );

                        this.closeAll(parent);

                        parent.classList.toggle(
                            'active',
                            !isOpen
                        );

                        toggle.setAttribute(
                            'aria-expanded',
                            !isOpen
                                ? 'true'
                                : 'false'
                        );

                        if (
                            Utils.isMobile() &&
                            toggle.getAttribute(
                                'href'
                            ) === '#'
                        ) {

                            event.preventDefault();

                        }

                    }
                );

            });


            document.addEventListener(
                'click',
                event => {

                    if (
                        !event.target.closest(
                            '.dropdown'
                        )
                    ) {

                        this.closeAll();

                    }

                }
            );

        },


        closeAll(except = null) {

            Utils.getAll(
                '.dropdown.active'
            ).forEach(dropdown => {

                if (dropdown === except) {
                    return;
                }

                dropdown.classList.remove(
                    'active'
                );

                const toggle =
                    dropdown.querySelector(
                        '.dropdown-toggle'
                    );

                if (toggle) {

                    toggle.setAttribute(
                        'aria-expanded',
                        'false'
                    );

                }

            });

        },

    };


    /* ======================================================
       BACK TO TOP
       ====================================================== */

    const BackToTop = {

        button: null,


        init() {

            this.button =
                Utils.get(
                    Nexora.selectors.backToTop
                );

            if (!this.button) {
                return;
            }

            this.bindEvents();

            this.update();

        },


        bindEvents() {

            this.button.addEventListener(
                'click',
                event => {

                    event.preventDefault();

                    window.scrollTo({

                        top: 0,

                        behavior: 'smooth',

                    });

                }
            );


            window.addEventListener(
                'scroll',
                Utils.throttle(
                    () => {

                        this.update();

                    },
                    100
                ),
                {
                    passive: true
                }
            );

        },


        update() {

            if (!this.button) {
                return;
            }

            this.button.classList.toggle(
                'show',
                window.scrollY > 400
            );

        },

    };


    /* ======================================================
       SCROLL PROGRESS
       ====================================================== */

    const ScrollProgress = {

        bar: null,


        init() {

            this.bar =
                Utils.get(
                    '.scroll-progress'
                );

            if (!this.bar) {
                return;
            }

            window.addEventListener(
                'scroll',
                Utils.throttle(
                    () => {

                        this.update();

                    },
                    50
                ),
                {
                    passive: true
                }
            );

            this.update();

        },


        update() {

            const scrollTop =
                window.scrollY ||
                document.documentElement.scrollTop;

            const documentHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            if (documentHeight <= 0) {

                this.bar.style.width = '0%';

                return;

            }

            const progress =
                (scrollTop / documentHeight) * 100;

            this.bar.style.width =
                `${Math.min(progress, 100)}%`;

        },

    };


    /* ======================================================
       SCROLL REVEAL
       ====================================================== */

    const ScrollReveal = {

        observer: null,


        init() {

            const elements =
                Utils.getAll(
                    Nexora.selectors.reveal
                );

            if (!elements.length) {
                return;
            }


            if (
                'IntersectionObserver'
                in window
            ) {

                this.observer =
                    new IntersectionObserver(
                        entries => {

                            entries.forEach(
                                entry => {

                                    if (
                                        entry.isIntersecting
                                    ) {

                                        entry.target.classList.add(
                                            'is-visible'
                                        );

                                        entry.target.classList.add(
                                            'visible'
                                        );

                                        this.observer.unobserve(
                                            entry.target
                                        );

                                    }

                                }
                            );

                        },
                        {
                            threshold: 0.12,
                            rootMargin:
                                '0px 0px -50px 0px',
                        }
                    );


                elements.forEach(
                    element => {

                        element.classList.add(
                            'reveal-ready'
                        );

                        this.observer.observe(
                            element
                        );

                    }
                );

            } else {

                elements.forEach(
                    element => {

                        element.classList.add(
                            'visible'
                        );

                        element.classList.add(
                            'is-visible'
                        );

                    }
                );

            }

        },

    };


    /* ======================================================
       COUNTERS
       ====================================================== */

    const Counters = {

        init() {

            const counters =
                Utils.getAll(
                    Nexora.selectors.counters
                );

            if (!counters.length) {
                return;
            }


            const animateCounter =
                element => {

                    if (
                        element.dataset.counterAnimated ===
                        'true'
                    ) {
                        return;
                    }

                    element.dataset.counterAnimated =
                        'true';

                    const targetText =
                        element.dataset.counter ||
                        element.textContent;

                    const target =
                        parseInt(
                            String(targetText).replace(
                                /[^\d]/g,
                                ''
                            ),
                            10
                        );

                    if (
                        Number.isNaN(target) ||
                        target < 0
                    ) {
                        return;
                    }

                    const duration =
                        Nexora.config.counterDuration;

                    const startTime =
                        performance.now();


                    const update =
                        currentTime => {

                            const elapsed =
                                currentTime -
                                startTime;

                            const progress =
                                Math.min(
                                    elapsed /
                                    duration,
                                    1
                                );

                            const eased =
                                1 -
                                Math.pow(
                                    1 - progress,
                                    3
                                );

                            const currentValue =
                                Math.floor(
                                    target * eased
                                );

                            element.textContent =
                                currentValue.toLocaleString(
                                    'fa-IR'
                                );


                            if (progress < 1) {

                                requestAnimationFrame(
                                    update
                                );

                            } else {

                                element.textContent =
                                    target.toLocaleString(
                                        'fa-IR'
                                    );

                            }

                        };


                    requestAnimationFrame(
                        update
                    );

                };


            if (
                'IntersectionObserver'
                in window
            ) {

                const observer =
                    new IntersectionObserver(
                        entries => {

                            entries.forEach(
                                entry => {

                                    if (
                                        entry.isIntersecting
                                    ) {

                                        animateCounter(
                                            entry.target
                                        );

                                        observer.unobserve(
                                            entry.target
                                        );

                                    }

                                }
                            );

                        },
                        {
                            threshold: 0.5
                        }
                    );


                counters.forEach(
                    counter => {

                        observer.observe(
                            counter
                        );

                    }
                );

            } else {

                counters.forEach(
                    animateCounter
                );

            }

        },

    };


    /* ======================================================
       LAZY IMAGES
       ====================================================== */

    const LazyImages = {

        observer: null,


        init() {

            const images =
                Utils.getAll(
                    Nexora.selectors.lazyImages
                );

            if (!images.length) {
                return;
            }


            const loadImage =
                image => {

                    const source =
                        image.getAttribute(
                            'data-src'
                        );

                    const srcset =
                        image.getAttribute(
                            'data-srcset'
                        );

                    if (source) {

                        image.src =
                            source;

                    }

                    if (srcset) {

                        image.srcset =
                            srcset;

                    }

                    image.removeAttribute(
                        'data-src'
                    );

                    image.removeAttribute(
                        'data-srcset'
                    );

                    image.addEventListener(
                        'load',
                        () => {

                            image.classList.add(
                                'loaded'
                            );

                        },
                        {
                            once: true
                        }
                    );

                };


            if (
                'IntersectionObserver'
                in window
            ) {

                this.observer =
                    new IntersectionObserver(
                        entries => {

                            entries.forEach(
                                entry => {

                                    if (
                                        !entry.isIntersecting
                                    ) {
                                        return;
                                    }

                                    loadImage(
                                        entry.target
                                    );

                                    this.observer.unobserve(
                                        entry.target
                                    );

                                }
                            );

                        },
                        {
                            rootMargin:
                                '200px 0px'
                        }
                    );


                images.forEach(
                    image => {

                        this.observer.observe(
                            image
                        );

                    }
                );

            } else {

                images.forEach(
                    loadImage
                );

            }

        },

    };


    /* ======================================================
       IMAGE ERROR HANDLER
       ====================================================== */

    const ImageErrors = {

        init() {

            Utils.getAll('img')
                .forEach(image => {

                    image.addEventListener(
                        'error',
                        function () {

                            this.classList.add(
                                'image-error'
                            );

                            this.setAttribute(
                                'data-image-error',
                                'true'
                            );

                        }
                    );

                });

        },

    };


    /* ======================================================
       FORMS
       ====================================================== */

    const Forms = {

        init() {

            this.preventDoubleSubmit();

            this.fileInputs();

            this.passwordVisibility();

            this.characterCounters();

        },


        preventDoubleSubmit() {

            Utils.getAll('form')
                .forEach(form => {

                    form.addEventListener(
                        'submit',
                        function () {

                            if (
                                form.dataset.submitting ===
                                'true'
                            ) {
                                return;
                            }

                            form.dataset.submitting =
                                'true';


                            const buttons =
                                form.querySelectorAll(
                                    'button[type="submit"], input[type="submit"]'
                                );


                            buttons.forEach(
                                button => {

                                    button.disabled =
                                        true;

                                    if (
                                        button.tagName ===
                                        'BUTTON'
                                    ) {

                                        button.dataset.originalText =
                                            button.innerHTML;

                                        button.innerHTML =
                                            `
                                            <span
                                                class="spinner"
                                                aria-hidden="true"
                                            ></span>
                                            در حال ارسال...
                                            `;

                                    }

                                }
                            );

                        }
                    );

                });

        },


        fileInputs() {

            Utils.getAll(
                'input[type="file"]'
            ).forEach(input => {

                input.addEventListener(
                    'change',
                    function () {

                        const fileName =
                            this.files &&
                            this.files.length
                                ? this.files[0].name
                                : '';

                        const wrapper =
                            this.closest(
                                '.file-upload, .form-group, .input-group'
                            );

                        if (!wrapper) {
                            return;
                        }

                        const label =
                            wrapper.querySelector(
                                '.file-name'
                            );

                        if (label) {

                            label.textContent =
                                fileName ||
                                'فایلی انتخاب نشده است';

                        }

                    }
                );

            });

        },


        passwordVisibility() {

            Utils.getAll(
                '.password-toggle, [data-password-toggle]'
            ).forEach(toggle => {

                toggle.addEventListener(
                    'click',
                    function () {

                        const targetSelector =
                            this.dataset.target;

                        let input = null;


                        if (targetSelector) {

                            input =
                                document.querySelector(
                                    targetSelector
                                );

                        } else {

                            const wrapper =
                                this.closest(
                                    '.password-field'
                                );

                            if (wrapper) {

                                input =
                                    wrapper.querySelector(
                                        'input[type="password"], input[type="text"]'
                                    );

                            }

                        }


                        if (!input) {
                            return;
                        }


                        const isPassword =
                            input.type ===
                            'password';


                        input.type =
                            isPassword
                                ? 'text'
                                : 'password';


                        this.setAttribute(
                            'aria-label',
                            isPassword
                                ? 'مخفی کردن رمز عبور'
                                : 'نمایش رمز عبور'
                        );


                        this.classList.toggle(
                            'active',
                            isPassword
                        );

                    }
                );

            });

        },


        characterCounters() {

            Utils.getAll(
                '[maxlength]'
            ).forEach(input => {

                const maxLength =
                    parseInt(
                        input.getAttribute(
                            'maxlength'
                        ),
                        10
                    );

                if (
                    Number.isNaN(maxLength) ||
                    maxLength <= 0
                ) {
                    return;
                }


                const counter =
                    input.parentElement?.querySelector(
                        '.character-counter'
                    );

                if (!counter) {
                    return;
                }


                const update =
                    () => {

                        const currentLength =
                            input.value.length;

                        counter.textContent =
                            `${currentLength} / ${maxLength}`;

                        counter.classList.toggle(
                            'limit-warning',
                            currentLength >=
                            maxLength * 0.8
                        );

                    };


                input.addEventListener(
                    'input',
                    update
                );

                update();

            });

        },

    };


    /* ======================================================
       TOAST NOTIFICATIONS
       ====================================================== */

    const Toast = {

        show(
            message,
            type = 'info',
            duration = 3500
        ) {

            let container =
                document.querySelector(
                    '.toast-container'
                );


            if (!container) {

                container =
                    document.createElement(
                        'div'
                    );

                container.className =
                    'toast-container';

                container.setAttribute(
                    'aria-live',
                    'polite'
                );

                document.body.appendChild(
                    container
                );

            }


            const toast =
                document.createElement(
                    'div'
                );

            toast.className =
                `toast toast-${type}`;

            toast.setAttribute(
                'role',
                'alert'
            );


            const messageElement =
                document.createElement(
                    'span'
                );

            messageElement.className =
                'toast-message';

            messageElement.textContent =
                message;


            const closeButton =
                document.createElement(
                    'button'
                );

            closeButton.type =
                'button';

            closeButton.className =
                'toast-close';

            closeButton.setAttribute(
                'aria-label',
                'بستن'
            );

            closeButton.innerHTML =
                '&times;';


            toast.appendChild(
                messageElement
            );

            toast.appendChild(
                closeButton
            );

            container.appendChild(
                toast
            );


            requestAnimationFrame(
                () => {

                    toast.classList.add(
                        'show'
                    );

                }
            );


            let timeout =
                setTimeout(
                    removeToast,
                    duration
                );


            function removeToast() {

                clearTimeout(
                    timeout
                );

                toast.classList.remove(
                    'show'
                );

                setTimeout(
                    () => {

                        if (
                            toast.parentNode
                        ) {

                            toast.parentNode.removeChild(
                                toast
                            );

                        }

                    },
                    300
                );

            }


            closeButton.addEventListener(
                'click',
                removeToast
            );


            return toast;

        },

    };


    window.showToast =
        (
            message,
            type = 'info',
            duration = 3500
        ) =>
            Toast.show(
                message,
                type,
                duration
            );


    /* ======================================================
       DJANGO MESSAGES
       ====================================================== */

    const DjangoMessages = {

        init() {

            Utils.getAll(
                '.messages .message, .django-message'
            ).forEach(message => {

                const text =
                    message.textContent.trim();

                if (!text) {
                    return;
                }


                let type =
                    'info';


                if (
                    message.classList.contains(
                        'success'
                    )
                ) {

                    type =
                        'success';

                } else if (
                    message.classList.contains(
                        'error'
                    ) ||
                    message.classList.contains(
                        'danger'
                    )
                ) {

                    type =
                        'error';

                } else if (
                    message.classList.contains(
                        'warning'
                    )
                ) {

                    type =
                        'warning';

                }


                Toast.show(
                    text,
                    type
                );

            });

        },

    };


    /* ======================================================
       COPY TO CLIPBOARD
       ====================================================== */

    const Clipboard = {

        init() {

            Utils.getAll(
                '[data-copy]'
            ).forEach(button => {

                button.addEventListener(
                    'click',
                    async function () {

                        const value =
                            this.dataset.copy;

                        if (!value) {
                            return;
                        }


                        try {

                            await navigator.clipboard.writeText(
                                value
                            );

                            Toast.show(
                                'با موفقیت کپی شد.',
                                'success'
                            );

                        } catch (error) {

                            const textarea =
                                document.createElement(
                                    'textarea'
                                );

                            textarea.value =
                                value;

                            textarea.style.position =
                                'fixed';

                            textarea.style.opacity =
                                '0';

                            document.body.appendChild(
                                textarea
                            );

                            textarea.select();


                            try {

                                document.execCommand(
                                    'copy'
                                );

                                Toast.show(
                                    'با موفقیت کپی شد.',
                                    'success'
                                );

                            } catch (
                                fallbackError
                            ) {

                                Toast.show(
                                    'کپی کردن انجام نشد.',
                                    'error'
                                );

                            }


                            document.body.removeChild(
                                textarea
                            );

                        }

                    }
                );

            });

        },

    };


    /* ======================================================
       CONFIRM ACTIONS
       ====================================================== */

    const ConfirmActions = {

        init() {

            Utils.getAll(
                '[data-confirm]'
            ).forEach(element => {

                element.addEventListener(
                    'click',
                    event => {

                        const message =
                            element.dataset.confirm ||
                            'آیا از انجام این عملیات مطمئن هستید؟';

                        if (
                            !window.confirm(
                                message
                            )
                        ) {

                            event.preventDefault();

                        }

                    }
                );

            });

        },

    };


    /* ======================================================
       MODALS
       ====================================================== */

    const Modals = {

        init() {

            this.openTriggers();

            this.closeTriggers();

            this.overlayClose();

        },


        openTriggers() {

            Utils.getAll(
                '[data-modal-open]'
            ).forEach(trigger => {

                trigger.addEventListener(
                    'click',
                    event => {

                        event.preventDefault();

                        const target =
                            trigger.dataset.modalOpen;

                        const modal =
                            document.querySelector(
                                target
                            );

                        if (!modal) {
                            return;
                        }


                        modal.classList.add(
                            'active'
                        );

                        modal.setAttribute(
                            'aria-hidden',
                            'false'
                        );

                        document.body.classList.add(
                            'modal-open'
                        );

                    }
                );

            });

        },


        closeTriggers() {

            Utils.getAll(
                '[data-modal-close]'
            ).forEach(button => {

                button.addEventListener(
                    'click',
                    () => {

                        const modal =
                            button.closest(
                                '.modal'
                            );

                        if (!modal) {
                            return;
                        }

                        this.close(
                            modal
                        );

                    }
                );

            });

        },


        overlayClose() {

            Utils.getAll(
                '.modal'
            ).forEach(modal => {

                modal.addEventListener(
                    'click',
                    event => {

                        if (
                            event.target ===
                            modal
                        ) {

                            this.close(
                                modal
                            );

                        }

                    }
                );

            });

        },


        close(modal) {

            if (!modal) {
                return;
            }

            modal.classList.remove(
                'active'
            );

            modal.setAttribute(
                'aria-hidden',
                'true'
            );

            if (
                !document.querySelector(
                    '.modal.active'
                )
            ) {

                document.body.classList.remove(
                    'modal-open'
                );

            }

        },


        closeAll() {

            Utils.getAll(
                '.modal.active'
            ).forEach(modal => {

                this.close(
                    modal
                );

            });

        },

    };


    /* ======================================================
       EXTERNAL LINKS
       ====================================================== */

    const ExternalLinks = {

        init() {

            Utils.getAll(
                'a[target="_blank"]'
            ).forEach(link => {

                const rel =
                    link.getAttribute(
                        'rel'
                    ) || '';


                if (
                    !rel.includes(
                        'noopener'
                    )
                ) {

                    link.setAttribute(
                        'rel',
                        `${rel} noopener noreferrer`.trim()
                    );

                }

            });

        },

    };


    /* ======================================================
       CURRENT YEAR
       ====================================================== */

    const CurrentYear = {

        init() {

            Utils.getAll(
                '[data-current-year]'
            ).forEach(element => {

                element.textContent =
                    new Date().getFullYear();

            });

        },

    };


    /* ======================================================
       PAGE LOADING
       ====================================================== */

    const PageLoader = {

        init() {

            window.addEventListener(
                'load',
                () => {

                    document.body.classList.add(
                        'page-loaded'
                    );


                    const loader =
                        document.querySelector(
                            '.page-loader'
                        );


                    if (loader) {

                        loader.classList.add(
                            'hidden'
                        );


                        setTimeout(
                            () => {

                                loader.remove();

                            },
                            500
                        );

                    }

                }
            );

        },

    };


    /* ======================================================
       INITIALIZE EVERYTHING
       ====================================================== */

    SmoothScroll.init();

    Navigation.init();

    Dropdowns.init();

    BackToTop.init();

    ScrollProgress.init();

    ScrollReveal.init();

    Counters.init();

    LazyImages.init();

    ImageErrors.init();

    Forms.init();

    DjangoMessages.init();

    Clipboard.init();

    ConfirmActions.init();

    Modals.init();

    ExternalLinks.init();

    CurrentYear.init();

    PageLoader.init();


    /* ======================================================
       GLOBAL ACCESS
       ====================================================== */

    window.Nexora =
        Nexora;

    window.NexoraUtils =
        Utils;

    window.NexoraNavigation =
        Navigation;


    /* ======================================================
       CONSOLE
       ====================================================== */

    console.log(
        '%cNexora Web',
        'font-size:18px;font-weight:700;'
    );

    console.log(
        '%cWebsite scripts initialized successfully.',
        'font-size:13px;'
    );

});
```
