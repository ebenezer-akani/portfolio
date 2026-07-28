/* ==========================================
   TYPING ANIMATION
========================================== */

const typing = document.getElementById("typing");

const words = [
    "Software Developer",
    "Database Enthusiast",
    "AI Enthusiast",
    "System Administrator",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex);

        charIndex++;

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = current.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();

/* ==========================================
   BACKGROUND STARS
========================================== */

const stars = document.getElementById("stars");

for (let i = 0; i < 180; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "vw";

    star.style.top = Math.random() * 100 + "vh";

    star.style.animationDuration = (2 + Math.random() * 6) + "s";

    star.style.animationDelay = Math.random() * 6 + "s";

    stars.appendChild(star);

}

/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.15

});

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(80px)";

    section.style.transition = ".9s ease";

    observer.observe(section);

});

/* ==========================================
   FLOATING PROFILE IMAGE
========================================== */

const image = document.querySelector(".image-box");

if (image) {

    document.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 45;

        const y = (window.innerHeight / 2 - e.clientY) / 45;

        image.style.transform = `translate(${x}px, ${y}px)`;

    });

}

/* ==========================================
   BUTTON HOVER EFFECT
========================================== */

const buttons = document.querySelectorAll(".primary, .secondary");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = ".35s";

    });

});

/* ==========================================
   PAGE FADE-IN
========================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log("Ebenezer Baloyi Portfolio Loaded Successfully");