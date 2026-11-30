const typing = document.getElementById("typing");

if (typing) {

    const words = [
        "Programmer",
        "Web Developer",
        "Student",
        "Future Software Engineer"
    ];

    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {
            typing.textContent =
                currentWord.substring(0, letterIndex - 1);

            letterIndex--;
        } else {
            typing.textContent =
                currentWord.substring(0, letterIndex + 1);

            letterIndex++;
        }

        let speed = deleting ? 60 : 120;

        if (!deleting && letterIndex === currentWord.length) {
            deleting = true;
            speed = 1500;
        }

        else if (deleting && letterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function() {

        navbar.classList.toggle("show");

        menuBtn.textContent =
            navbar.classList.contains("show") ? "✕" : "☰";

    });

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", function() {

            navbar.classList.remove("show");
            menuBtn.textContent = "☰";

        });

    });
}

const skillBars = document.querySelectorAll(".progress-bar");

if (skillBars.length > 0) {

    const skillObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const bar = entry.target;

                bar.style.width = bar.getAttribute("data-width");

                skillObserver.unobserve(bar);

            }

        });

    }, {
        threshold: 0.3
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const status = document.getElementById("formStatus");

        if (!name || !email || !subject || !message) {

            status.textContent = "Please complete all fields.";
            return;

        }

        const recipient = "kian.brital@csucc.edu.ph";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailLink =
            "mailto:" + recipient +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        status.textContent =
            "Opening your email application...";

        window.location.href = mailLink;

    });

}

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(element => {
    element.textContent = new Date().getFullYear();
});
