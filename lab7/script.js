// =====================================================================
// Lab Exercise 7 - Personal Portfolio Homepage
// External JavaScript file
// Name: Muhammad Nabil Bin Taha (S80306)
// =====================================================================

document.addEventListener("DOMContentLoaded", function () {
    startLoader();
    setupScrollProgress();
    setupSideNav();
    startTyping();
    setupSlideshow();
    setupSkillBars();
    setupCollapsible();
    setupSignupForm();

    // Show the current year in the footer
    document.getElementById("year").textContent = new Date().getFullYear();
});


// ---------------------------------------------------------------------
// 1. PROGRESS BAR - page loader
//    Fills a bar from 0% to 100%, then hides the loading screen.
// ---------------------------------------------------------------------
function startLoader() {
    const loader = document.getElementById("loader");
    const bar = document.getElementById("loader-bar");
    const percentText = document.getElementById("loader-percent");
    let progress = 0;

    const timer = setInterval(function () {
        // Increase by a random amount so it looks like real loading
        progress += Math.floor(Math.random() * 12) + 6;

        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            // Wait a moment at 100%, then fade out the loader
            setTimeout(function () {
                loader.classList.add("hidden");
            }, 250);
        }

        bar.style.width = progress + "%";
        percentText.textContent = progress;
    }, 70);
}


// ---------------------------------------------------------------------
// 2. PROGRESS BAR - scroll progress at the top of the page
//    Shows how far the user has scrolled down the page.
// ---------------------------------------------------------------------
function setupScrollProgress() {
    const scrollBar = document.getElementById("scroll-bar");

    function updateScrollBar() {
        const scrollTop = window.scrollY;
        const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
        scrollBar.style.width = percent + "%";
    }

    window.addEventListener("scroll", updateScrollBar);
    updateScrollBar();
}


// ---------------------------------------------------------------------
// 3. SIDE NAVIGATION
//    - Opens / closes the menu on small screens
//    - Highlights the link of the section that is on screen
// ---------------------------------------------------------------------
function setupSideNav() {
    const nav = document.getElementById("side-nav");
    const toggle = document.getElementById("nav-toggle");
    const backdrop = document.getElementById("nav-backdrop");
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function openMenu(open) {
        nav.classList.toggle("open", open);
        toggle.classList.toggle("open", open);
        backdrop.classList.toggle("show", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    }

    // Hamburger button
    toggle.addEventListener("click", function () {
        openMenu(!nav.classList.contains("open"));
    });

    // Close the menu when the dark backdrop is clicked
    backdrop.addEventListener("click", function () {
        openMenu(false);
    });

    // Close the menu after a link is clicked (mobile)
    for (let i = 0; i < links.length; i++) {
        links[i].addEventListener("click", function () {
            openMenu(false);
        });
    }

    // Close the menu with the Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            openMenu(false);
        }
    });

    // Highlight the active link while scrolling
    function setActiveLink() {
        let currentId = "home";
        const middle = window.innerHeight / 3;

        for (let i = 0; i < sections.length; i++) {
            const top = sections[i].getBoundingClientRect().top;
            if (top <= middle) {
                currentId = sections[i].id;
            }
        }

        for (let i = 0; i < links.length; i++) {
            const isActive = links[i].getAttribute("href") === "#" + currentId;
            links[i].classList.toggle("active", isActive);
        }
    }

    window.addEventListener("scroll", setActiveLink);
    setActiveLink();
}


// ---------------------------------------------------------------------
// 4. TYPING EFFECT in the hero (transparent image text)
//    Types and deletes each word in the roles array.
// ---------------------------------------------------------------------
function startTyping() {
    const roles = ["Web Developer", "CS Student at UMT", "Problem Solver", "Lifelong Learner"];
    const typedText = document.getElementById("typed-text");
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    function type() {
        const word = roles[roleIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typedText.textContent = word.substring(0, charIndex);

        let delay = deleting ? 50 : 100;

        if (!deleting && charIndex === word.length) {
            // Full word typed: wait, then start deleting
            deleting = true;
            delay = 1800;
        } else if (deleting && charIndex === 0) {
            // Word deleted: move to the next word
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 400;
        }

        setTimeout(type, delay);
    }

    // Wait before deleting the first word
    setTimeout(type, 2500);
}


// ---------------------------------------------------------------------
// 5. AUTOMATIC SLIDESHOW
//    - Changes slide every 4 seconds
//    - Previous / next buttons, dots and keyboard arrows
//    - Pauses when the mouse is over the slideshow
// ---------------------------------------------------------------------
function setupSlideshow() {
    const slideshow = document.getElementById("slideshow");
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");
    const timerBar = document.getElementById("slide-timer-bar");
    const SLIDE_TIME = 4000; // milliseconds per slide

    let slideIndex = 0;
    let timer = null;
    let paused = false;

    // Show the slide at position n
    function showSlide(n) {
        // Wrap around at both ends
        if (n >= slides.length) {
            n = 0;
        }
        if (n < 0) {
            n = slides.length - 1;
        }
        slideIndex = n;

        // Hide all slides and remove the active dot
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
            dots[i].classList.remove("active");
        }

        // Display the current slide and its dot
        slides[slideIndex].style.display = "block";
        dots[slideIndex].classList.add("active");

        restartTimer();
    }

    // Restart the countdown to the next slide
    function restartTimer() {
        clearTimeout(timer);

        // Reset the small timer bar, then animate it to 100%
        timerBar.style.transition = "none";
        timerBar.style.width = "0%";
        void timerBar.offsetWidth; // force the browser to apply the reset

        if (!paused) {
            timerBar.style.transition = "width " + SLIDE_TIME + "ms linear";
            timerBar.style.width = "100%";
            timer = setTimeout(function () {
                showSlide(slideIndex + 1);
            }, SLIDE_TIME);
        }
    }

    // Previous / next buttons
    document.getElementById("slide-prev").addEventListener("click", function () {
        showSlide(slideIndex - 1);
    });
    document.getElementById("slide-next").addEventListener("click", function () {
        showSlide(slideIndex + 1);
    });

    // Dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function () {
            showSlide(i);
        });
    }

    // Pause on hover, continue when the mouse leaves
    slideshow.addEventListener("mouseenter", function () {
        paused = true;
        restartTimer();
    });
    slideshow.addEventListener("mouseleave", function () {
        paused = false;
        restartTimer();
    });

    // Left / right arrow keys
    document.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
            showSlide(slideIndex - 1);
        } else if (event.key === "ArrowRight") {
            showSlide(slideIndex + 1);
        }
    });

    // Start the slideshow
    showSlide(0);
}


// ---------------------------------------------------------------------
// 6. PROGRESS BARS - skill levels and course progress
//    The bars fill up the first time the Skills section is visible.
// ---------------------------------------------------------------------
function setupSkillBars() {
    const skillsSection = document.getElementById("skills");
    const bars = document.querySelectorAll(".progress-bar");
    const values = document.querySelectorAll(".skill-value");
    const ring = document.getElementById("course-ring");
    const ringText = document.getElementById("course-percent");
    const LABS_DONE = 7;
    const LABS_TOTAL = 7;
    let started = false;

    // Count a number up from 0 to target
    function countUp(element, target, onStep) {
        let current = 0;
        const step = Math.max(1, Math.round(target / 40));
        const timer = setInterval(function () {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            onStep(current);
        }, 30);
    }

    function fillBars() {
        if (started) {
            return;
        }
        started = true;

        // Skill bars
        for (let i = 0; i < bars.length; i++) {
            bars[i].style.width = bars[i].dataset.width + "%";
        }

        // Skill percentage numbers
        for (let i = 0; i < values.length; i++) {
            const target = parseInt(values[i].dataset.target, 10);
            countUp(values[i], target, function (n) {
                values[i].textContent = n + "%";
            });
        }

        // Course progress ring
        const coursePercent = Math.round((LABS_DONE / LABS_TOTAL) * 100);
        countUp(ring, coursePercent, function (n) {
            ring.style.setProperty("--value", n);
            ringText.textContent = n + "%";
        });
    }

    // Check if the Skills section is on screen
    function checkVisible() {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
            fillBars();
            window.removeEventListener("scroll", checkVisible);
        }
    }

    window.addEventListener("scroll", checkVisible);
    checkVisible();
}


// ---------------------------------------------------------------------
// 7. COLLAPSIBLE SECTION (FAQ)
//    Each question opens and closes on its own, with a smooth animation.
// ---------------------------------------------------------------------
function setupCollapsible() {
    const buttons = document.querySelectorAll(".collapsible");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", function () {
            const item = this.parentElement;
            const content = this.nextElementSibling;
            const isOpen = item.classList.contains("open");

            if (isOpen) {
                // Close
                content.style.maxHeight = null;
                item.classList.remove("open");
                this.setAttribute("aria-expanded", "false");
            } else {
                // Open: set max-height to the real height of the content
                content.style.maxHeight = content.scrollHeight + "px";
                item.classList.add("open");
                this.setAttribute("aria-expanded", "true");
            }
        });
    }
}


// ---------------------------------------------------------------------
// 8. FORM ON IMAGE - sign-up form validation
//    Checks every field and shows a message under the input.
// ---------------------------------------------------------------------
function setupSignupForm() {
    const form = document.getElementById("signup-form");
    const successText = document.getElementById("form-success");

    // Show or clear an error for one input
    function setError(input, message) {
        const errorText = document.getElementById(input.id + "-error");
        errorText.textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        return message === "";
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // stay on the page

        const name = document.getElementById("fullname");
        const email = document.getElementById("email");
        const password = document.getElementById("password");
        const confirm = document.getElementById("confirm");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let valid = true;

        successText.textContent = "";

        // Full name
        if (name.value.trim() === "") {
            valid = setError(name, "Please enter your name.") && valid;
        } else {
            setError(name, "");
        }

        // Email
        if (email.value.trim() === "") {
            valid = setError(email, "Please enter your email.") && valid;
        } else if (!emailPattern.test(email.value.trim())) {
            valid = setError(email, "Please enter a valid email address.") && valid;
        } else {
            setError(email, "");
        }

        // Password
        if (password.value.length < 6) {
            valid = setError(password, "Password must be at least 6 characters.") && valid;
        } else {
            setError(password, "");
        }

        // Confirm password
        if (confirm.value === "") {
            valid = setError(confirm, "Please confirm your password.") && valid;
        } else if (confirm.value !== password.value) {
            valid = setError(confirm, "Passwords do not match.") && valid;
        } else {
            setError(confirm, "");
        }

        // All fields are correct
        if (valid) {
            successText.textContent = "Welcome to the group, " + name.value.trim() + "! \u{1F389}";
            form.reset();
            const inputs = form.querySelectorAll("input");
            for (let i = 0; i < inputs.length; i++) {
                inputs[i].classList.remove("valid");
            }
        }
    });
}
