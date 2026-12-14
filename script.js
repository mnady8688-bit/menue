import { validateEmail, showMessage } from "./utils.js";

import {
    setupMobileMenu,
    setupMenuFilter,
    setupGallery
} from "./ui.js";

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {

    // Start Mobile Menu
    setupMobileMenu();

    // Start Menu Filter
    setupMenuFilter();

    // Start Gallery
    setupGallery();

    // Contact Form Validation
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("form-message");

        if (name === "" || email === "" || message === "") {
            showMessage(
                formMessage,
                "Please fill in all fields!",
                false
            );
            return;
        }

        if (!validateEmail(email)) {
            showMessage(
                formMessage,
                "Please enter a valid email!",
                false
            );
            return;
        }

        showMessage(
            formMessage,
            "Your message has been sent successfully!",
            true
        );

        contactForm.reset();

    });

});