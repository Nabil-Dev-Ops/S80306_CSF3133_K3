/* =====================================================================
   Additional Lab Exercise 8 - Problem B: TechZone Gadget Store
   store.js - cart counter badge, cart modal with total, toasts
   Name : Muhammad Nabil Bin Taha (S80306) - CSF3133 Group K3
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* ---------- Elements ---------- */
    const cartCount = document.getElementById("cartCount");
    const cartList = document.getElementById("cartList");
    const cartEmpty = document.getElementById("cartEmpty");
    const cartTotal = document.getElementById("cartTotal");
    const toastEl = document.getElementById("cartToast");
    const toastMessage = document.getElementById("toastMessage");
    const STORAGE_KEY = "techzoneCart";

    /* ---------- Cart data: [{ id, name, price, qty }] ----------
       Saved in localStorage so the cart is kept after a page refresh. */
    let cart = [];
    try {
        cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
        cart = [];
    }

    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {
            /* storage not available - the cart still works for this visit */
        }
    }

    function formatRM(amount) {
        return "RM " + amount.toFixed(2);
    }

    /* ---------- Toast helper: confirms each action ---------- */
    function showToast(message) {
        toastMessage.textContent = message;
        bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 }).show();
    }

    /* ---------- Update the badge and the modal list ---------- */
    function renderCart() {
        let items = 0;
        let total = 0;
        cartList.innerHTML = "";

        cart.forEach(function (item) {
            items += item.qty;
            total += item.qty * item.price;

            // One list-group row per product: name, price x qty, - / + buttons
            const li = document.createElement("li");
            li.className = "list-group-item d-flex justify-content-between align-items-center gap-2";
            li.innerHTML =
                '<div><div class="fw-semibold"></div><small class="text-body-secondary"></small></div>' +
                '<div class="d-flex align-items-center gap-1">' +
                '<button type="button" class="btn btn-outline-secondary btn-sm qty-btn" data-action="minus">&minus;</button>' +
                '<span class="px-1 qty"></span>' +
                '<button type="button" class="btn btn-outline-secondary btn-sm qty-btn" data-action="plus">+</button>' +
                '<span class="fw-bold ms-2 line-total"></span>' +
                "</div>";
            li.querySelector(".fw-semibold").textContent = item.name;
            li.querySelector("small").textContent = formatRM(item.price) + " each";
            li.querySelector(".qty").textContent = item.qty;
            li.querySelector(".line-total").textContent = formatRM(item.qty * item.price);
            li.querySelectorAll(".qty-btn").forEach(function (btn) {
                btn.setAttribute("data-id", item.id);
                btn.setAttribute("aria-label", (btn.getAttribute("data-action") === "plus" ? "Add one " : "Remove one ") + item.name);
            });
            cartList.appendChild(li);
        });

        cartCount.textContent = items;                       // navbar badge
        cartTotal.textContent = formatRM(total);              // modal total
        cartEmpty.classList.toggle("d-none", cart.length > 0);
        saveCart();
    }

    /* ---------- Add to Cart buttons ---------- */
    document.querySelectorAll(".add-to-cart").forEach(function (button) {
        button.addEventListener("click", function () {
            const id = button.getAttribute("data-id");
            const name = button.getAttribute("data-name");
            const price = Number(button.getAttribute("data-price"));

            const existing = cart.find(function (item) { return item.id === id; });
            if (existing) {
                existing.qty++;
            } else {
                cart.push({ id: id, name: name, price: price, qty: 1 });
            }
            renderCart();
            showToast(name + " added to cart (" + formatRM(price) + ").");

            // Short visual feedback on the button
            button.classList.add("added");
            button.textContent = "Added \u2713";
            setTimeout(function () {
                button.classList.remove("added");
                button.textContent = "Add to Cart";
            }, 1200);
        });
    });

    /* ---------- + / - buttons inside the cart modal ---------- */
    cartList.addEventListener("click", function (event) {
        const btn = event.target.closest(".qty-btn");
        if (!btn) {
            return;
        }
        const item = cart.find(function (i) { return i.id === btn.getAttribute("data-id"); });
        if (!item) {
            return;
        }
        if (btn.getAttribute("data-action") === "plus") {
            item.qty++;
        } else {
            item.qty--;
            if (item.qty === 0) {
                cart = cart.filter(function (i) { return i !== item; });
                showToast(item.name + " removed from cart.");
            }
        }
        renderCart();
    });

    /* ---------- Clear and Checkout ---------- */
    document.getElementById("clearCart").addEventListener("click", function () {
        if (cart.length === 0) {
            return;
        }
        cart = [];
        renderCart();
        showToast("Cart cleared.");
    });

    document.getElementById("checkout").addEventListener("click", function () {
        if (cart.length === 0) {
            showToast("Your cart is empty. Add a product first.");
            return;
        }
        const total = cartTotal.textContent;
        cart = [];
        renderCart();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("cartModal")).hide();
        showToast("Order placed! Total paid: " + total + ". Collect it at Kiosk 12.");
    });

    /* ---------- Contact form with Bootstrap validation ---------- */
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            return;
        }
        showToast("Thanks, " + document.getElementById("name").value.trim() + "! We will reply by email.");
        form.reset();
        form.classList.remove("was-validated");
    });

    /* ---------- Navbar: highlight the section on screen, close the menu after a tap ---------- */
    const menu = document.getElementById("menu");
    const links = document.querySelectorAll("#menu .nav-link");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });

    function updateActive() {
        let current = "#home";
        ["#home", "#products", "#contact"].forEach(function (id) {
            const section = document.querySelector(id);
            if (section && section.getBoundingClientRect().top <= 120) {
                current = id;
            }
        });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
            current = "#contact";
        }
        links.forEach(function (link) {
            const on = link.getAttribute("href") === current;
            link.classList.toggle("active", on);
            if (on) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }
    window.addEventListener("scroll", updateActive);

    /* ---------- Footer year + first render ---------- */
    document.getElementById("year").textContent = new Date().getFullYear();
    renderCart();
});
