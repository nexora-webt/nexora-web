document.addEventListener("DOMContentLoaded", function () {
    // ===========================
    // Smooth Scroll
    // ===========================
    document
        .querySelectorAll('a[href^="#"]')
        .forEach(function (anchor) {
            anchor.addEventListener("click", function (e) {
                const targetId = this.getAttribute("href");
                if (!targetId || targetId === "#") {
                    return;
                }
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            });
        });
    // ===========================
    // Nexora Web
    // ===========================
    console.log(
        "%cNexora Web - Loaded Successfully",
        "color: #00ff88; font-size: 14px;"
    );
});