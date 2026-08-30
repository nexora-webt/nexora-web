/* ==========================================================
   NEXORA WEB — MAIN.JS
   Bootstrap / File Upload / Alerts
   ========================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ======================================================
       DRAG & DROP UPLOAD
       ====================================================== */

    const dropArea = document.getElementById('drop-area');

    if (dropArea) {

        const input = dropArea.querySelector('input[type="file"]');
        const fileName = document.getElementById('file-name');

        if (input) {

            /* ------------------------------------------------
               Open file picker
               ------------------------------------------------ */

            dropArea.addEventListener('click', (event) => {

                /*
                 * Prevent opening the picker twice when
                 * the user clicks directly on the input.
                 */

                if (event.target === input) {
                    return;
                }

                input.click();

            });


            /* ------------------------------------------------
               Update selected file name
               ------------------------------------------------ */

            const updateFileName = () => {

                if (!fileName) {
                    return;
                }

                if (input.files && input.files.length) {

                    fileName.textContent =
                        input.files[0].name;

                } else {

                    fileName.textContent =
                        'فایلی انتخاب نشده است';

                }

            };


            input.addEventListener(
                'change',
                updateFileName
            );


            /* ------------------------------------------------
               Drag Over
               ------------------------------------------------ */

            dropArea.addEventListener(
                'dragover',
                (event) => {

                    event.preventDefault();

                    dropArea.classList.add(
                        'drag-over'
                    );

                }
            );


            /* ------------------------------------------------
               Drag Leave
               ------------------------------------------------ */

            dropArea.addEventListener(
                'dragleave',
                (event) => {

                    /*
                     * Ignore dragleave events caused by
                     * moving between children of dropArea.
                     */

                    if (
                        event.relatedTarget &&
                        dropArea.contains(
                            event.relatedTarget
                        )
                    ) {
                        return;
                    }

                    dropArea.classList.remove(
                        'drag-over'
                    );

                }
            );


            /* ------------------------------------------------
               Drop
               ------------------------------------------------ */

            dropArea.addEventListener(
                'drop',
                (event) => {

                    event.preventDefault();

                    dropArea.classList.remove(
                        'drag-over'
                    );

                    const files =
                        event.dataTransfer.files;

                    if (
                        !files ||
                        !files.length
                    ) {
                        return;
                    }

                    /*
                     * FileList is normally read-only, but
                     * DataTransfer allows us to safely create
                     * a new FileList for the input.
                     */

                    try {

                        const dataTransfer =
                            new DataTransfer();

                        Array.from(files).forEach(
                            file => {
                                dataTransfer.items.add(
                                    file
                                );
                            }
                        );

                        input.files =
                            dataTransfer.files;

                    } catch (error) {

                        console.warn(
                            'Nexora: Unable to assign dropped files.',
                            error
                        );

                    }

                    updateFileName();

                }
            );


            /* ------------------------------------------------
               Prevent unwanted browser drop behavior
               ------------------------------------------------ */

            ['dragenter', 'dragover', 'dragleave', 'drop']
                .forEach(eventName => {

                    dropArea.addEventListener(
                        eventName,
                        event => {
                            event.stopPropagation();
                        }
                    );

                });

        }

    }


    /* ======================================================
       BOOTSTRAP ALERTS
       ====================================================== */

    const alerts =
        document.querySelectorAll(
            '.alert'
        );

    if (
        alerts.length &&
        typeof bootstrap !== 'undefined' &&
        bootstrap.Alert
    ) {

        alerts.forEach(alert => {

            setTimeout(() => {

                if (
                    !document.body.contains(
                        alert
                    )
                ) {
                    return;
                }

                try {

                    const bootstrapAlert =
                        bootstrap.Alert
                            .getOrCreateInstance(
                                alert
                            );

                    bootstrapAlert.close();

                } catch (error) {

                    console.warn(
                        'Nexora: Unable to close Bootstrap alert.',
                        error
                    );

                }

            }, 5000);

        });

    }


    /* ======================================================
       BOOTSTRAP NAVBAR — SAFE INTEGRATION
       ====================================================== */

    /*
     * Navigation itself is handled by scripts.js.
     *
     * This section only provides Bootstrap Collapse
     * integration when Bootstrap is actually available.
     */

    const navbarCollapse =
        document.getElementById(
            'navbarNav'
        );

    if (
        navbarCollapse &&
        typeof bootstrap !== 'undefined' &&
        bootstrap.Collapse
    ) {

        const navLinks =
            navbarCollapse.querySelectorAll(
                '.nav-link'
            );

        navLinks.forEach(link => {

            link.addEventListener(
                'click',
                () => {

                    if (
                        navbarCollapse.classList.contains(
                            'show'
                        )
                    ) {

                        try {

                            bootstrap.Collapse
                                .getOrCreateInstance(
                                    navbarCollapse
                                )
                                .hide();

                        } catch (error) {

                            console.warn(
                                'Nexora: Bootstrap navbar could not be closed.',
                                error
                            );

                        }

                    }

                }
            );

        });

    }


    /* ======================================================
       MAIN.JS READY
       ====================================================== */

    console.log(
        '%cNexora Web',
        'font-size:18px;font-weight:700;'
    );

    console.log(
        '%cMain scripts initialized successfully.',
        'font-size:12px;'
    );

});