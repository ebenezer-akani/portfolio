/*==================================================
    PORTFOLIO SCRIPT
==================================================*/

/*=========================================
    TYPING ANIMATION
=========================================*/

const typing = document.getElementById("typing");

const words = [
    "Software Developer",
    "Backend Developer",
    "Database Enthusiast",
    "Artificial Intelligence Engineer",
    "System Administrator",
    "Problem Solver"
];

let currentWord = 0;

if (typing) {

    typing.textContent = words[0];

    typing.style.display = "inline-block";
    typing.style.opacity = "1";
    typing.style.transform = "translateY(0)";
    typing.style.transition =
        "transform .6s ease, opacity .6s ease";

    setInterval(() => {

        typing.style.transform = "translateY(-30px)";
        typing.style.opacity = "0";

        setTimeout(() => {

            currentWord++;

            if (currentWord >= words.length) {

                currentWord = 0;

            }

            typing.style.transition = "none";

            typing.textContent = words[currentWord];

            typing.style.transform = "translateY(30px)";
            typing.style.opacity = "0";

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    typing.style.transition =
                        "transform .6s ease, opacity .6s ease";

                    typing.style.transform = "translateY(0)";
                    typing.style.opacity = "1";

                });

            });

        }, 600);

    }, 3000);

}

/*=========================================
    STAR BACKGROUND
=========================================*/

const stars = document.getElementById("stars");

if (stars) {

    const totalStars =
        window.innerWidth < 768 ? 90 : 180;

    for (let i = 0; i < totalStars; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.animationDuration =
            (2 + Math.random() * 5) + "s";

        star.style.animationDelay =
            Math.random() * 6 + "s";

        stars.appendChild(star);

    }

}

/*=========================================
    HEADER SCROLL EFFECT
=========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*=========================================
    PAGE FADE IN
=========================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/*=========================================
    SECTION REVEAL
=========================================*/

const sections =
    document.querySelectorAll("section");

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

);

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform =
        "translateY(60px)";

    section.style.transition =
        "opacity .9s ease, transform .9s ease";

    observer.observe(section);

});

/*=========================================
    ACTIVE NAVIGATION
=========================================*/

const navLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top =
            section.offsetTop - 180;

        const height =
            section.offsetHeight;

        if (
            window.scrollY >= top &&
            window.scrollY < top + height
        ) {

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

/*=========================================
    SMOOTH SCROLL
=========================================*/

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});
/*=========================================
    REVEAL CARDS
=========================================*/

const revealCards = document.querySelectorAll(

    ".glass-card," +
    ".skill-card," +
    ".project-card," +
    ".certificate-card," +
    ".timeline-card," +
    ".beyond-card," +
    ".contact-links a"

);

revealCards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition =
        "opacity .8s ease, transform .8s ease";

});

const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: .15
    }

);

revealCards.forEach(card => {

    revealObserver.observe(card);

});

/*=========================================
    DESKTOP CHECK
=========================================*/

const isMobile =
    window.innerWidth <= 768;

/*=========================================
    3D PROFILE TILT
=========================================*/

const profileBox =
    document.querySelector(".image-box");

if (profileBox && !isMobile) {

    document.addEventListener("mousemove", e => {

        const x =
            (window.innerWidth / 2 - e.clientX) / 35;

        const y =
            (window.innerHeight / 2 - e.clientY) / 35;

        profileBox.style.transition =
            "transform .12s linear";

        profileBox.style.transform =

            `perspective(1200px)
             rotateY(${-x}deg)
             rotateX(${y}deg)
             translateZ(20px)`;

    });

    document.addEventListener("mouseleave", () => {

        profileBox.style.transition =
            ".45s ease";

        profileBox.style.transform =

            "perspective(1200px) rotateX(0) rotateY(0)";

    });

}

/*=========================================
    3D CARD HOVER
=========================================*/

const cards = document.querySelectorAll(

    ".glass-card," +
    ".skill-card," +
    ".project-card," +
    ".certificate-card," +
    ".timeline-card," +
    ".beyond-card"

);

if (!isMobile) {

    cards.forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateX =
                -(y - rect.height / 2) / 18;

            const rotateY =
                (x - rect.width / 2) / 18;

            card.style.transition =
                "transform .08s linear";

            card.style.transform =

                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-10px)
                 scale(1.02)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transition =
                ".45s ease";

            card.style.transform =

                "perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)";

        });

    });

}

/*=========================================
    FLOATING BLUR LIGHTS
=========================================*/

const blurOne =
    document.querySelector(".blur-one");

const blurTwo =
    document.querySelector(".blur-two");

if (!isMobile) {

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener("mousemove", e => {

        mouseX = e.clientX;
        mouseY = e.clientY;

    });

    function animateBlur() {

        const x =
            mouseX / window.innerWidth;

        const y =
            mouseY / window.innerHeight;

        if (blurOne) {

            blurOne.style.transform =

                `translate(${x * 45}px, ${y * 45}px)`;

        }

        if (blurTwo) {

            blurTwo.style.transform =

                `translate(${-x * 45}px, ${-y * 45}px)`;

        }

        requestAnimationFrame(animateBlur);

    }

    animateBlur();

}
/*=========================================
    BACK TO TOP BUTTON
=========================================*/

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";

backToTop.innerHTML =
    '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

/*=========================================
    SCROLL PROGRESS BAR
=========================================*/

const progressBar =
    document.createElement("div");

progressBar.className = "progress-bar";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop =
        window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / docHeight) * 100;

    progressBar.style.width =
        progress + "%";

});

/*=========================================
    BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll(

    ".primary,.secondary"

).forEach(button => {

    button.addEventListener("click", function (e) {

        const circle =
            document.createElement("span");

        const diameter = Math.max(

            this.clientWidth,
            this.clientHeight

        );

        const radius =
            diameter / 2;

        circle.style.width =
            diameter + "px";

        circle.style.height =
            diameter + "px";

        circle.style.left =
            e.clientX -
            this.getBoundingClientRect().left -
            radius + "px";

        circle.style.top =
            e.clientY -
            this.getBoundingClientRect().top -
            radius + "px";

        circle.className = "ripple";

        const oldRipple =
            this.querySelector(".ripple");

        if (oldRipple) {

            oldRipple.remove();

        }

        this.appendChild(circle);

    });

});

/*=========================================
    BUTTON HOVER
=========================================*/

document.querySelectorAll(

    ".primary," +
    ".secondary," +
    ".project-card a," +
    ".contact-links a"

).forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition =
            ".35s ease";

    });

});

/*=========================================
    LAZY LOAD IMAGES
=========================================*/

document.querySelectorAll("img")

.forEach(img => {

    img.loading = "lazy";

});

/*=========================================
    WINDOW RESIZE
=========================================*/

window.addEventListener("resize", () => {

    document.body.style.overflowX =
        "hidden";

});
/*=========================================
    DARK / LIGHT MODE
=========================================*/

const themeButton = document.createElement("button");

themeButton.className = "theme-toggle";

themeButton.innerHTML =
    '<i class="fa-solid fa-moon"></i>';

document.body.appendChild(themeButton);
const currentTheme =
    localStorage.getItem("theme");

if (currentTheme === "light") {

    document.body.classList.add("light-mode");

    themeButton.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

}

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem("theme","light");

    }
    else {

        themeButton.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem("theme","dark");

    }

});

/*=========================================
    CONSOLE MESSAGE
=========================================*/

console.log("======================================");
console.log("Ebenezer Portfolio Loaded");
console.log("Animations Enabled");
console.log("3D Effects Enabled");
console.log("Scroll Animations Enabled");
console.log("GitHub Projects Ready");
console.log("Responsive Mode Enabled");
console.log("======================================");