// js/form-validation.js
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const hikeDate = document.getElementById("hikeDate");
    const topic = document.getElementById("topic");
    const message = document.getElementById("message");
    const privacy = document.getElementById("privacy");
    const formSuccess = document.getElementById("formSuccess");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const dateError = document.getElementById("dateError");
    const topicError = document.getElementById("topicError");
    const experienceError = document.getElementById("experienceError");
    const messageError = document.getElementById("messageError");
    const privacyError = document.getElementById("privacyError");

    const clearErrors = () => {
        [
            nameError,
            emailError,
            phoneError,
            dateError,
            topicError,
            experienceError,
            messageError,
            privacyError,
        ].forEach((el) => {
            if (el) el.textContent = "";
        });

        [fullName, email, phone, hikeDate, topic, message].forEach((input) => {
            if (input) input.classList.remove("form-error-border");
        });
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\s()-]{7,}$/;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearErrors();
        let isValid = true;

        // Név – min. 5 karakter
        if (!fullName.value.trim() || fullName.value.trim().length < 5) {
            nameError.textContent = "Kérlek, add meg a teljes neved (legalább 5 karakter).";
            fullName.classList.add("form-error-border");
            isValid = false;
        }

        // Email
        if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
            emailError.textContent = "Kérlek, érvényes e-mail címet adj meg.";
            email.classList.add("form-error-border");
            isValid = false;
        }

        // Telefonszám – opcionális, de ha megadja, legyen formailag érvényes
        if (phone.value.trim() && !phonePattern.test(phone.value.trim())) {
            phoneError.textContent = "A telefonszám formátuma nem tűnik érvényesnek.";
            phone.classList.add("form-error-border");
            isValid = false;
        }

        // Dátum – ne legyen múltban
        if (hikeDate.value) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const selected = new Date(hikeDate.value);
            if (selected < today) {
                dateError.textContent = "A túra dátuma nem lehet a múltban.";
                hikeDate.classList.add("form-error-border");
                isValid = false;
            }
        }

        // Téma – ha nem választ
        if (!topic.value) {
            topicError.textContent = "Kérlek, válassz egy témát.";
            topic.classList.add("form-error-border");
            isValid = false;
        }

        // Tapasztalat – radio
        const experience = form.querySelector("input[name='experience']:checked");
        if (!experience) {
            experienceError.textContent = "Kérlek, jelöld be a tapasztalatod szintjét.";
            isValid = false;
        }

        // Üzenet – min. 20 karakter
        if (!message.value.trim() || message.value.trim().length < 20) {
            messageError.textContent = "Kérlek, írd le részletesebben az üzeneted (legalább 20 karakter).";
            message.classList.add("form-error-border");
            isValid = false;
        }

        // Adatkezelés elfogadása
        if (!privacy.checked) {
            privacyError.textContent = "Az üzenet elküldéséhez el kell fogadnod az adatkezelési tájékoztatót.";
            isValid = false;
        }

        if (!isValid) {
            if (formSuccess) {
                formSuccess.style.display = "none";
            }
            return;
        }

        // Ha minden rendben
        if (formSuccess) {
            formSuccess.style.display = "block";
        }
        form.reset();
    });
});
