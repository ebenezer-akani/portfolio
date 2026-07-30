/*==================================================
    TYPING EFFECT
==================================================*/

const typing = document.getElementById("typing");

const words = [

    "Software Developer",
    "Backend Developer",
    "Database Enthusiast",
    "Artificial Intelligence",
    "System Administrator",
    "Problem Solver"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex);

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


/*==================================================
    STARRY BACKGROUND
==================================================*/

const stars = document.getElementById("stars");

for (let i = 0; i < 180; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "vw";

    star.style.top = Math.random() * 100 + "vh";

    star.style.animationDuration =
        (2 + Math.random() * 5) + "s";

    star.style.animationDelay =
        Math.random() * 6 + "s";

    stars.appendChild(star);

}


/*==================================================
    HEADER SCROLL EFFECT
==================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    }

    else {

        header.classList.remove("scrolled");

    }

});

/*==================================================
    SECTION FADE-IN ANIMATION
==================================================*/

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

    section.style.transform = "translateY(70px)";

    section.style.transition = ".9s ease";

    observer.observe(section);

});


/*==================================================
    ACTIVE NAVIGATION LINK
==================================================*/

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 180;

        const sectionHeight = section.offsetHeight;

        if (

            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight

        ) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href") === "#" + current

        ) {

            link.classList.add("active");

        }

    });

});


/*==================================================
    SMOOTH SCROLL
==================================================*/

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*==================================================
    3D PROFILE IMAGE MOVEMENT
==================================================*/

const profileBox = document.querySelector(".image-box");

if (profileBox) {

    document.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 30;
        const y = (window.innerHeight / 2 - e.clientY) / 30;

        profileBox.style.transform =
            `rotateY(${-x}deg) rotateX(${y}deg)`;

    });

    document.addEventListener("mouseleave", () => {

        profileBox.style.transform =
            "rotateY(0deg) rotateX(0deg)";

    });

}

/*==================================================
    BUTTON HOVER GLOW
==================================================*/

const allButtons = document.querySelectorAll(
    ".primary, .secondary, .project-card a, .contact-links a"
);

allButtons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = ".35s ease";

    });

});

/*==================================================
    PAGE LOADER
==================================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/*==================================================
    CARD HOVER EFFECT
==================================================*/

const cards = document.querySelectorAll(

    ".glass-card," +
    ".skill-card," +
    ".project-card," +
    ".certificate-card," +
    ".beyond-card," +
    ".timeline-card"

);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = -(y - rect.height / 2) / 18;
        const rotateY = (x - rect.width / 2) / 18;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

});

/*==================================================
    PARALLAX BACKGROUND
==================================================*/

const blurOne = document.querySelector(".blur-one");
const blurTwo = document.querySelector(".blur-two");

window.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    if (blurOne) {

        blurOne.style.transform =
            `translate(${x * 40}px, ${y * 40}px)`;

    }

    if (blurTwo) {

        blurTwo.style.transform =
            `translate(${-x * 40}px, ${-y * 40}px)`;

    }

});

/*==================================================
    ACTIVE NAVIGATION LINK
==================================================*/


/*==================================================
    CONSOLE MESSAGE
==================================================*/

console.log("Portfolio Loaded Successfully");
/*==================================================
    SMOOTH SCROLL FOR NAVIGATION
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*==================================================
    BACK TO TOP BUTTON
==================================================*/

const backToTop = document.createElement("button");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.className = "back-to-top";

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    }

    else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*==================================================
    SCROLL PROGRESS BAR
==================================================*/

const progressBar = document.createElement("div");

progressBar.className = "progress-bar";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight =

        document.documentElement.scrollHeight -

        document.documentElement.clientHeight;

    const progress = (scrollTop / docHeight) * 100;

    progressBar.style.width = progress + "%";

});


/*==================================================
    IMAGE LAZY LOADING
==================================================*/

document.querySelectorAll("img").forEach(image => {

    image.setAttribute("loading", "lazy");

});


/*==================================================
    RIPPLE BUTTON EFFECT
==================================================*/

document.querySelectorAll(".primary,.secondary").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(

            this.clientWidth,

            this.clientHeight

        );

        const radius = diameter / 2;

        circle.style.width =

            circle.style.height = diameter + "px";

        circle.style.left =

            e.clientX -

            this.getBoundingClientRect().left -

            radius +

            "px";

        circle.style.top =

            e.clientY -

            this.getBoundingClientRect().top -

            radius +

            "px";

        circle.classList.add("ripple");

        const ripple = this.getElementsByClassName("ripple")[0];

        if (ripple) {

            ripple.remove();

        }

        this.appendChild(circle);

    });

});


/*==================================================
    PREVENT RIGHT CLICK (OPTIONAL)
==================================================*/

// Uncomment if you want to disable right-click

// document.addEventListener("contextmenu", e => e.preventDefault());


/*==================================================
    FINAL MESSAGE
==================================================*/

console.log("======================================");
console.log("Ebenezer Baloyi Portfolio Loaded");
console.log("Backend Developer Portfolio");
console.log("GitHub API Connected");
console.log("Animations Loaded");
console.log("======================================");