/* EduSphere enquiries: create a WhatsApp draft from a validated form.
   The visitor reviews the draft in WhatsApp and presses Send themselves. */
(function () {
    "use strict";

    const whatsappNumber = "918586861324";
    const forms = document.querySelectorAll(".contact-form");

    forms.forEach(function (form) {
        const feedback = form.querySelector(".whatsapp-feedback");
        const draftLink = form.querySelector(".whatsapp-draft-link");
        const submitButton = form.querySelector('button[type="submit"]');

        // Clear an old draft and any custom error when the visitor edits a field.
        form.addEventListener("input", function (event) {
            if (typeof event.target.setCustomValidity === "function") {
                event.target.setCustomValidity("");
            }
            feedback.hidden = true;
            draftLink.removeAttribute("href");
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameInput = form.elements.namedItem("full-name");
            const emailInput = form.elements.namedItem("email");
            const subjectInput = form.elements.namedItem("subject");
            const messageInput = form.elements.namedItem("message");
            const selectionInput = form.elements.namedItem("selection");

            // Native HTML validation handles email and required fields.
            // These checks also reject whitespace-only and padded short entries.
            nameInput.setCustomValidity(nameInput.value.trim().length < 2
                ? "Please enter your name using at least 2 characters." : "");
            subjectInput.setCustomValidity(subjectInput.value.trim().length < 3
                ? "Please enter a subject using at least 3 characters." : "");
            messageInput.setCustomValidity(messageInput.value.trim().length < 10
                ? "Please write a message using at least 10 characters." : "");

            if (!form.reportValidity()) {
                return;
            }

            const lines = [
                "Hello EduSphere, I have a learning enquiry.",
                "",
                "Name: " + nameInput.value.trim(),
                "Email: " + emailInput.value.trim()
            ];

            if (selectionInput) {
                lines.push("Course / Plan: " + selectionInput.value.trim());
            }

            lines.push(
                "Subject: " + subjectInput.value.trim(),
                "",
                "Message:",
                messageInput.value.trim()
            );

            // Encoding keeps line breaks, Hindi, +, & and other characters intact.
            const whatsappUrl = "https://wa.me/" + whatsappNumber
                + "?text=" + encodeURIComponent(lines.join("\n"));

            draftLink.href = whatsappUrl;
            feedback.hidden = false;

            // Keep the form available in this tab. The visible link is a fallback
            // if the browser blocks the new tab or the visitor needs to retry.
            window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        });

        // With JavaScript off, the noscript link offers a direct WhatsApp chat.
        // Keep form values off the site's URL by enabling submit only when ready.
        submitButton.disabled = false;
    });
}());
