// ---------- Countdown Timer ----------

// Hackathon starting date
const eventDate = new Date("October 10, 2026 09:00:00").getTime();

const countdownTimer = setInterval(function () {

    const now = new Date().getTime();

    const distance = eventDate - now;


    // Calculate time
    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );


    // Display values
    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");


    // When countdown finishes
    if (distance < 0) {

        clearInterval(countdownTimer);

        document.getElementById("countdown").innerHTML =
            "<h3>The Hackathon Has Begun!</h3>";
    }

}, 1000);

// ---------- Registration Form Validation ----------

const registrationForm = document.getElementById("registration-form");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const university = document.getElementById("university");
const graduationYear = document.getElementById("graduation-year");
const experience = document.getElementById("experience");
const teamName = document.getElementById("team-name");
const teamSize = document.getElementById("team-size");
const github = document.getElementById("github");
const motivation = document.getElementById("motivation");
const terms = document.getElementById("terms");

const characterCount = document.getElementById("character-count");

const successModal = document.getElementById("success-modal");
const modalClose = document.getElementById("modal-close");
const modalButton = document.getElementById("modal-button");


// ---------- Character Counter ----------

motivation.addEventListener("input", function () {

    characterCount.textContent =
        `${motivation.value.length} / 300`;

});


// ---------- Error Functions ----------

function showError(input, message) {

    const formGroup = input.closest(".form-group");

    formGroup.classList.remove("success");
    formGroup.classList.add("error");

    const errorMessage =
        formGroup.querySelector(".error-message");

    errorMessage.textContent = message;
}


function showSuccess(input) {

    const formGroup = input.closest(".form-group");

    formGroup.classList.remove("error");
    formGroup.classList.add("success");

    const errorMessage =
        formGroup.querySelector(".error-message");

    errorMessage.textContent = "";
}


// ---------- Email Validation ----------

function isValidEmail(emailValue) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(emailValue);
}


// ---------- Phone Validation ----------

function isValidPhone(phoneValue) {

    const cleanedPhone =
        phoneValue.replace(/[\s+-]/g, "");

    return /^[0-9]{10,13}$/.test(cleanedPhone);
}


// ---------- URL Validation ----------

function isValidURL(urlValue) {

    try {

        const url = new URL(urlValue);

        return url.protocol === "http:" ||
               url.protocol === "https:";

    } catch {

        return false;
    }
}


// ---------- Main Validation ----------

function validateForm() {

    let isValid = true;


    // Full Name

    if (fullName.value.trim().length < 3) {

        showError(
            fullName,
            "Please enter your full name."
        );

        isValid = false;

    } else {

        showSuccess(fullName);
    }


    // Email

    if (!isValidEmail(email.value.trim())) {

        showError(
            email,
            "Please enter a valid email address."
        );

        isValid = false;

    } else {

        showSuccess(email);
    }


    // Phone

    if (!isValidPhone(phone.value.trim())) {

        showError(
            phone,
            "Enter a valid phone number."
        );

        isValid = false;

    } else {

        showSuccess(phone);
    }


    // University

    if (university.value.trim().length < 2) {

        showError(
            university,
            "Please enter your college or university."
        );

        isValid = false;

    } else {

        showSuccess(university);
    }


    // Graduation Year

    if (graduationYear.value === "") {

        showError(
            graduationYear,
            "Please select your graduation year."
        );

        isValid = false;

    } else {

        showSuccess(graduationYear);
    }


    // Experience

    if (experience.value === "") {

        showError(
            experience,
            "Please select your experience level."
        );

        isValid = false;

    } else {

        showSuccess(experience);
    }


    // Team Name

    if (teamName.value.trim().length < 2) {

        showError(
            teamName,
            "Please enter your team name."
        );

        isValid = false;

    } else {

        showSuccess(teamName);
    }


    // Team Size

    if (teamSize.value === "") {

        showError(
            teamSize,
            "Please select your team size."
        );

        isValid = false;

    } else {

        showSuccess(teamSize);
    }


    // GitHub / Portfolio

    if (
        github.value.trim() !== "" &&
        !isValidURL(github.value.trim())
    ) {

        showError(
            github,
            "Enter a valid URL beginning with http:// or https://"
        );

        isValid = false;

    } else {

        showSuccess(github);
    }


    // Motivation

    if (motivation.value.trim().length < 20) {

        showError(
            motivation,
            "Please write at least 20 characters."
        );

        isValid = false;

    } else {

        showSuccess(motivation);
    }


    // Terms

    const termsError =
        document.getElementById("terms-error");

    if (!terms.checked) {

        termsError.textContent =
            "Please accept the terms to continue.";

        isValid = false;

    } else {

        termsError.textContent = "";
    }


    return isValid;
}


// ---------- Form Submit ----------

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const formIsValid = validateForm();

    if (formIsValid) {

        successModal.classList.add("active");

        document.body.style.overflow = "hidden";

        registrationForm.reset();

        characterCount.textContent = "0 / 300";


        document
            .querySelectorAll(".form-group")
            .forEach(function (group) {

                group.classList.remove(
                    "success",
                    "error"
                );

            });
    }

});


// ---------- Close Success Modal ----------

function closeModal() {

    successModal.classList.remove("active");

    document.body.style.overflow = "";
}


modalClose.addEventListener("click", closeModal);

modalButton.addEventListener("click", closeModal);


// Close when clicking outside modal

successModal.addEventListener("click", function (event) {

    if (event.target === successModal) {

        closeModal();
    }

});

// ---------- Dark / Light Theme ----------

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");


// Check previously saved theme

const savedTheme = localStorage.getItem("nexathon-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    themeIcon.textContent = "☾";

} else {

    themeIcon.textContent = "☀";
}


// Toggle theme

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const lightThemeActive =
        document.body.classList.contains("light-theme");


    if (lightThemeActive) {

        themeIcon.textContent = "☾";

        localStorage.setItem(
            "nexathon-theme",
            "light"
        );

    } else {

        themeIcon.textContent = "☀";

        localStorage.setItem(
            "nexathon-theme",
            "dark"
        );
    }

});
// ---------- Mobile Navigation ----------

const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");


menuToggle.addEventListener("click", function () {

    menuToggle.classList.toggle("active");
    navLinksContainer.classList.toggle("active");

});


// Close menu after clicking a navigation link

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        menuToggle.classList.remove("active");
        navLinksContainer.classList.remove("active");

    });

});
// ---------- Active Navigation ----------

const sections = document.querySelectorAll(
    "main section[id]"
);


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");
        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");
        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);

updateActiveNavigation();
// ---------- Scroll Reveal Animation ----------

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-card, " +
    ".stat, " +
    ".timeline-item, " +
    ".prize-card, " +
    ".award-card, " +
    ".sponsor-category, " +
    ".registration-info, " +
    ".registration-form-container"
);


// Add reveal class

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});


// Observe elements

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});
// Close modal using Escape key

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        successModal.classList.contains("active")
    ) {
        closeModal();
    }

});