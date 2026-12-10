// =====================================================
// Additional Lab Exercise 7 - Problem A
// EcoKampus Volunteer Day - External JavaScript
// Name: Muhammad Nabil Bin Taha (S80306)
// (The list of errors is written in an HTML comment at the top of <body>)
// =====================================================


// ---------- Automatic slideshow ----------
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");      // FIX Error 3: was "slides"

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";              // FIX Error 4: was slides[slideIndex]

    setTimeout(showSlides, 3000);                                // FIX Error 5: was showSlides()
}

showSlides();


// ---------- Volunteer registration progress bar ----------
let progress = 0;

const joinButton = document.getElementById("join");             // FIX Error 6: was "Join"
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const fullMessage = document.getElementById("full-message");

// Part 2 (No. 6): update the bar, the percentage text and the full message
function updateProgress() {
    bar.style.width = progress + "%";                           // FIX Error 8: added "%"
    percentText.textContent = progress + "%";

    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        fullMessage.textContent = "";
        joinButton.disabled = false;
    }
}

joinButton.addEventListener("click", function () {
    if (progress < 100) {                                       // FIX Error 7: was progress <= 100
        progress += 10;
        updateProgress();
    }
});

// Part 2 (No. 6): Reset button sets the progress back to 0%
resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});


// ---------- FAQ (collapsible) ----------
// Part 2 (No. 7): querySelectorAll so every question opens and closes on its own
const buttons = document.querySelectorAll(".collapsible");      // FIX Error 9: added "." for the class

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        // The answer is the element right after the button
        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {                  // FIX Error 10: was = (assignment)
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
}
