
/* =================================
   MASRY - CINEMATIC JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. ENABLE JAVASCRIPT STYLES
    document.body.classList.add("js-enabled");


    // 2. LOADING SCREEN
    const loader = document.getElementById("loader");

    function hideLoader() {
        if (loader) {
            loader.classList.add("loader-hidden");
        }
    }

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        window.addEventListener("load", hideLoader);
    }

    // Safety fallback
    setTimeout(hideLoader, 3000);


    // 3. SELECT ELEMENTS FOR REVEAL
    const revealElements = document.querySelectorAll(
        ".section-kicker, .section-title, " +
        ".section-description, .destination-card, " +
        ".experience-item, .section-heading, .text-link"
    );

    revealElements.forEach(function(element) {
        element.classList.add("reveal-item");
    });


    // 4. SCROLL REVEAL
    const observer = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(function(element) {
        observer.observe(element);
    });


    // 5. CINEMATIC HERO TEXT
    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {
        heroContent.classList.add("hero-active");
    }


    // 6. NAVIGATION ACTIVE EFFECT
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.forEach(function(item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    // 7. FOOTER YEAR
    console.log("MASRY Cinematic Experience Loaded");

});