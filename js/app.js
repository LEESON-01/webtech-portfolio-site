// Select form elements from the DOM
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

// Select form elements from the DOM
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

// Add event listener to the form
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    // Basic validation
    if (name === "" || email === "") {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!email.includes("@")) {
        message.style.color = "red";
        message.textContent = "Please enter a valid email address.";
        return;
    }

    // Success message
    message.style.color = "green";
    message.textContent = "Form submitted successfully!";
});
// Add event listener to the form
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    // Basic validation
    if (name === "" || email === "") {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!email.includes("@")) {
        message.style.color = "red";
        message.textContent = "Please enter a valid email address.";
        return;
    }

    // Success message
    message.style.color = "green";
    message.textContent = "Form submitted successfully!";
});

