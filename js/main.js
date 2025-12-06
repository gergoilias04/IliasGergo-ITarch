// js/main.js
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const navToggle = document.querySelector(".nav-toggle");
    const backToTopBtn = document.querySelector(".back-to-top");
    const navLinks = document.querySelectorAll(".main-nav a");

    // Mobil menü nyit/zár
    if (navToggle) {
        navToggle.addEventListener("click", () => {
            body.classList.toggle("nav-open");
        });
    }

    // Aktív menüpont jelölése data-page alapján
    const currentPage = body.dataset.page;
    if (currentPage) {
        navLinks.forEach((link) => {
            const page = link.dataset.page;
            if (page === currentPage) {
                link.classList.add("active");
            }
        });
    }

    // Vissza az elejére gomb megjelenítés
    window.addEventListener("scroll", () => {
        if (!backToTopBtn) return;
        if (window.scrollY > 260) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    // Görgetés tetejére
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
