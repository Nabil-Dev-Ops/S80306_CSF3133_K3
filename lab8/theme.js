/* =====================================================================
   Lab Exercise 8 - FutureTech Solutions
   theme.js : custom interactivity (load AFTER bootstrap.bundle.min.js)
   Name : Muhammad Nabil Bin Taha (S80306) - CSF3133 Group K3

   Every feature first checks that its elements exist, so the same
   file can be used on all pages (Home, About, Services, Contact).
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* -----------------------------------------------------------------
       1. Navbar: add a shadow and shrink it when the page is scrolled
       ----------------------------------------------------------------- */
    const navbar = document.querySelector(".ft-navbar");
    const backToTop = document.getElementById("backToTop");

    function onScroll() {
        const scrolled = window.scrollY > 40;
        if (navbar) {
            navbar.classList.toggle("scrolled", scrolled);
        }
        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 400);
        }
    }
    window.addEventListener("scroll", onScroll);
    onScroll();

    /* -----------------------------------------------------------------
       2. Back-to-top button
       ----------------------------------------------------------------- */
    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* -----------------------------------------------------------------
       3. Close the mobile menu after a link is clicked
       ----------------------------------------------------------------- */
    const menu = document.getElementById("mainNav");
    if (menu && window.bootstrap) {
        menu.querySelectorAll(".nav-link").forEach(function (link) {
            link.addEventListener("click", function () {
                if (menu.classList.contains("show")) {
                    bootstrap.Collapse.getOrCreateInstance(menu).hide();
                }
            });
        });
    }

    /* -----------------------------------------------------------------
       4. Bootstrap tooltips (elements with data-bs-toggle="tooltip")
       ----------------------------------------------------------------- */
    if (window.bootstrap) {
        document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
            new bootstrap.Tooltip(el);
        });
    }

    /* -----------------------------------------------------------------
       5. Rotating word in the hero headline (Home)
       ----------------------------------------------------------------- */
    const rotating = document.getElementById("rotatingWord");
    if (rotating) {
        const words = ["forward", "securely", "smarter", "faster"];
        let index = 0;
        setInterval(function () {
            rotating.classList.add("fade-out");
            setTimeout(function () {
                index = (index + 1) % words.length;
                rotating.textContent = words[index];
                rotating.classList.remove("fade-out");
            }, 350);
        }, 2600);
    }

    /* -----------------------------------------------------------------
       6. Animated counters (Home) - count up when visible on screen
       ----------------------------------------------------------------- */
    function animateCounter(el) {
        const target = parseInt(el.getAttribute("data-target"), 10) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 1500;
        const start = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(progress * target) + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target + suffix;
            }
        }
        requestAnimationFrame(step);
    }

    /* -----------------------------------------------------------------
       7. Scroll reveal for .reveal elements (uses IntersectionObserver)
       ----------------------------------------------------------------- */
    const counters = document.querySelectorAll(".counter");
    const reveals = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }
                const el = entry.target;
                if (el.classList.contains("counter")) {
                    animateCounter(el);
                } else {
                    el.classList.add("visible");
                }
                observer.unobserve(el);        // run only once
            });
        }, { threshold: 0.2 });

        counters.forEach(function (el) { observer.observe(el); });
        reveals.forEach(function (el) { observer.observe(el); });
    } else {
        // Old browsers: show everything immediately
        counters.forEach(function (el) {
            el.textContent = el.getAttribute("data-target") + (el.getAttribute("data-suffix") || "");
        });
        reveals.forEach(function (el) { el.classList.add("visible"); });
    }

    /* -----------------------------------------------------------------
       8. Service filter buttons (Services)
       ----------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll("[data-filter]");
    const serviceItems = document.querySelectorAll(".service-item");
    const serviceCount = document.getElementById("serviceCount");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = button.getAttribute("data-filter");
            let shown = 0;

            // Highlight the chosen button
            filterButtons.forEach(function (b) {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Show or hide each service card
            serviceItems.forEach(function (item) {
                const match = filter === "all" || item.getAttribute("data-category") === filter;
                item.classList.toggle("is-hidden", !match);
                if (match) {
                    shown++;
                }
            });

            if (serviceCount) {
                serviceCount.textContent = "Showing " + shown + " of " + serviceItems.length + " services";
            }
        });
    });

    /* -----------------------------------------------------------------
       9. Service details modal (Services) - filled from data-* attributes
       ----------------------------------------------------------------- */
    const serviceModal = document.getElementById("serviceModal");
    if (serviceModal) {
        serviceModal.addEventListener("show.bs.modal", function (event) {
            const trigger = event.relatedTarget;          // the clicked button
            if (!trigger) {
                return;
            }
            const title = trigger.getAttribute("data-title");
            const detail = trigger.getAttribute("data-detail");
            const points = (trigger.getAttribute("data-points") || "").split("|");

            serviceModal.querySelector(".modal-title").textContent = title;
            serviceModal.querySelector("#modalDetail").textContent = detail;

            const list = serviceModal.querySelector("#modalPoints");
            list.innerHTML = "";
            points.forEach(function (point) {
                if (point.trim() !== "") {
                    const li = document.createElement("li");
                    li.textContent = point.trim();
                    list.appendChild(li);
                }
            });

            // Pass the chosen service to the contact page
            serviceModal.querySelector("#modalEnquire").href =
                "contact.html?service=" + encodeURIComponent(trigger.getAttribute("data-value") || "");
        });
    }

    /* -----------------------------------------------------------------
       10. Pricing switch monthly / yearly (Services)
       ----------------------------------------------------------------- */
    const billingSwitch = document.getElementById("billingSwitch");
    if (billingSwitch) {
        billingSwitch.addEventListener("change", function () {
            const yearly = billingSwitch.checked;
            document.querySelectorAll(".price").forEach(function (price) {
                const amount = yearly ? price.getAttribute("data-yearly") : price.getAttribute("data-monthly");
                price.querySelector(".amount").textContent = amount;
                price.querySelector(".period").textContent = yearly ? "/year" : "/month";
            });
            document.getElementById("saveBadge").classList.toggle("d-none", !yearly);
        });
    }

    /* -----------------------------------------------------------------
       11. Toast helper (used by the contact form and the newsletter)
       ----------------------------------------------------------------- */
    function showToast(message) {
        const toastEl = document.getElementById("ftToast");
        if (!toastEl || !window.bootstrap) {
            return;
        }
        toastEl.querySelector(".toast-body").textContent = message;
        bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 4500 }).show();
    }

    /* -----------------------------------------------------------------
       12. Contact form (Contact) - Bootstrap validation + extras
       ----------------------------------------------------------------- */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        const message = document.getElementById("message");
        const charCount = document.getElementById("charCount");
        const budget = document.getElementById("budget");
        const budgetOutput = document.getElementById("budgetOutput");
        const serviceSelect = document.getElementById("service");

        // Pre-select a service when coming from services.html?service=...
        const params = new URLSearchParams(window.location.search);
        const wanted = params.get("service");
        if (wanted && serviceSelect.querySelector('option[value="' + wanted + '"]')) {
            serviceSelect.value = wanted;
        }

        // Live character counter for the message box
        function updateCount() {
            const length = message.value.length;
            charCount.textContent = length + " / 500";
            charCount.classList.toggle("text-danger", length > 450);
        }
        message.addEventListener("input", updateCount);
        updateCount();

        // Show the budget value next to the range slider
        function updateBudget() {
            budgetOutput.textContent = "RM " + Number(budget.value).toLocaleString("en-MY");
        }
        budget.addEventListener("input", updateBudget);
        updateBudget();

        // Submit: use Bootstrap's .was-validated styles
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                event.stopPropagation();
                contactForm.classList.add("was-validated");
                // Move the cursor to the first wrong field
                const firstInvalid = contactForm.querySelector(":invalid");
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            const name = document.getElementById("fullName").value.trim();
            const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;

            showToast("Thank you, " + name + "! Our " + serviceText +
                " team will reply within one working day.");

            contactForm.reset();
            contactForm.classList.remove("was-validated");
            updateCount();
            updateBudget();
        });

        contactForm.addEventListener("reset", function () {
            contactForm.classList.remove("was-validated");
            setTimeout(function () {
                updateCount();
                updateBudget();
            }, 0);
        });
    }

    /* -----------------------------------------------------------------
       13. Newsletter form in the footer (all pages)
       ----------------------------------------------------------------- */
    const newsletter = document.getElementById("newsletterForm");
    if (newsletter) {
        newsletter.addEventListener("submit", function (event) {
            event.preventDefault();
            const email = newsletter.querySelector("input[type='email']");
            if (!email.checkValidity()) {
                email.classList.add("is-invalid");
                return;
            }
            email.classList.remove("is-invalid");
            showToast("Subscribed! FutureTech news will be sent to " + email.value + ".");
            newsletter.reset();
        });
    }

    /* -----------------------------------------------------------------
       14. Current year in the footer
       ----------------------------------------------------------------- */
    document.querySelectorAll(".current-year").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
});
