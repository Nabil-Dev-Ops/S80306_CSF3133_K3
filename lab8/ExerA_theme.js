/* =====================================================================
   Additional Lab Exercise 8 - Problem A: Pantai Permai Resort
   ExerA_theme.js - own behaviours (loaded after bootstrap.bundle.min.js)
   Name : Muhammad Nabil Bin Taha (S80306) - CSF3133 Group K3
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const navbar = document.querySelector(".navbar-brand-bar");
    const menu = document.getElementById("mainMenu");
    const navLinks = document.querySelectorAll("#mainMenu .nav-link");

    /* -----------------------------------------------------------------
       Behaviour 1: footer year is always the current year
       ----------------------------------------------------------------- */
    document.getElementById("year").textContent = new Date().getFullYear();

    /* -----------------------------------------------------------------
       Behaviour 2: smooth scrolling that stops below the sticky navbar
       ----------------------------------------------------------------- */
    function scrollToSection(id) {
        const target = document.querySelector(id);
        if (!target) {
            return;
        }
        const offset = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset + 1;
        window.scrollTo({ top: top, behavior: "smooth" });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const id = link.getAttribute("href");
            if (id.length > 1 && document.querySelector(id)) {
                event.preventDefault();
                scrollToSection(id);
            }
        });
    });

    /* -----------------------------------------------------------------
       Behaviour 3: close the mobile menu after a link is tapped
       ----------------------------------------------------------------- */
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });

    /* -----------------------------------------------------------------
       Behaviour 4: highlight the nav link of the section on screen
       and add a shadow to the navbar after scrolling
       ----------------------------------------------------------------- */
    const sections = ["#home", "#about", "#rooms", "#contact"].map(function (id) {
        return document.querySelector(id);
    });

    function updateActiveLink() {
        const offset = (navbar ? navbar.offsetHeight : 0) + 80;
        let current = "#home";

        sections.forEach(function (section) {
            if (section && section.getBoundingClientRect().top - offset <= 0) {
                current = "#" + section.id;
            }
        });

        // At the very bottom of the page the last section is active
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
            current = "#contact";
        }

        navLinks.forEach(function (link) {
            const isCurrent = link.getAttribute("href") === current;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 10);
        }
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();

    /* -----------------------------------------------------------------
       Booking form helpers
       ----------------------------------------------------------------- */
    const form = document.getElementById("bookingForm");
    const roomType = document.getElementById("roomType");
    const nights = document.getElementById("nights");
    const checkIn = document.getElementById("checkIn");
    const request = document.getElementById("request");
    const estimate = document.getElementById("estimate");
    const success = document.getElementById("bookingSuccess");

    // Behaviour 5: the check-in date cannot be in the past
    const today = new Date();
    const pad = function (n) { return String(n).padStart(2, "0"); };
    checkIn.min = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());

    // Behaviour 6: live price estimate (price per night x nights)
    function updateEstimate() {
        const option = roomType.options[roomType.selectedIndex];
        const price = Number(option.getAttribute("data-price"));
        const n = Number(nights.value);

        if (!price) {
            estimate.textContent = "Choose a room to see the estimated price.";
        } else if (!n || n < 1 || n > 14) {
            estimate.textContent = "Enter between 1 and 14 nights to see the estimated price.";
        } else {
            estimate.textContent = "Estimated price: RM " + price + " x " + n + " night(s) = RM " +
                (price * n).toLocaleString("en-MY");
        }
    }
    roomType.addEventListener("change", updateEstimate);
    nights.addEventListener("input", updateEstimate);
    updateEstimate();

    // Behaviour 7: "Book" buttons on the room cards choose the room in the form
    document.querySelectorAll(".book-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            roomType.value = button.getAttribute("data-room");
            updateEstimate();
            scrollToSection("#contact");
            setTimeout(function () { document.getElementById("fullName").focus({ preventScroll: true }); }, 600);
        });
    });

    // Behaviour 8: "Claim Offer" in the modal adds the promo code and 3 nights
    document.getElementById("claimOffer").addEventListener("click", function () {
        nights.value = 3;
        if (request.value.indexOf("PERMAI3") === -1) {
            request.value = ("Promo code: PERMAI3. " + request.value).trim();
        }
        updateEstimate();
        scrollToSection("#contact");
    });

    /* -----------------------------------------------------------------
       Form validation (needs-validation pattern) + success alert
       ----------------------------------------------------------------- */
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        success.classList.add("d-none");

        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            const firstInvalid = form.querySelector(":invalid");
            if (firstInvalid) {
                firstInvalid.focus();
            }
            return;
        }

        const name = document.getElementById("fullName").value.trim();
        const roomName = roomType.options[roomType.selectedIndex].text.split(" (")[0];

        success.textContent = "Thank you, " + name + "! Your enquiry for the " + roomName + " (" +
            nights.value + " night(s) from " + checkIn.value + ") has been sent. We will email you within 24 hours.";
        success.classList.remove("d-none");

        form.reset();
        form.classList.remove("was-validated");
        updateEstimate();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
});
