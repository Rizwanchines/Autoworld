
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");

    if (form) {
        form.addEventListener("submit", event => {
            event.preventDefault();

            feedback.textContent =
                "Thank you. This demonstration form is front-end only; no message has been sent.";

            form.reset();
        });
    }
});
