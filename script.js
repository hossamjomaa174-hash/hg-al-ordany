// Show website sections when page loads
document.addEventListener("DOMContentLoaded", function () {

    // Reveal all elements
    const revealElements = document.querySelectorAll(".reveal");

    revealElements.forEach(function (element) {
        element.classList.add("show");
    });

    // Mobile menu
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });
        });
    }

    // Current year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
