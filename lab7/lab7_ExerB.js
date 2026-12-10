// =====================================================
// Additional Lab Exercise 7 - Problem B
// KampusFit Club Membership Page - External JavaScript
// Name: Muhammad Nabil Bin Taha (S80306)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    // ---------- Get the elements ----------
    const form = document.getElementById("join-form");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const progressMessage = document.getElementById("progress-message");

    // The four fields that are counted (25% each)
    const fields = [
        document.getElementById("name"),
        document.getElementById("email"),
        document.getElementById("phone"),
        document.getElementById("activity")
    ];

    // ---------- 5. Progress bar ----------
    // Counts the filled fields and updates the bar and the percentage.
    // The value goes up when a field is filled and down when it is cleared.
    function updateProgress() {
        let filled = 0;

        for (let i = 0; i < fields.length; i++) {
            if (fields[i].value.trim() !== "") {
                filled++;
            }
        }

        const percent = filled * 25;   // 25% for every filled field

        progressBar.style.width = percent + "%";
        progressText.textContent = percent + "%";

        // Message at 100%
        if (percent === 100) {
            progressMessage.textContent = "Ready to submit!";
            progressBar.classList.add("complete");
        } else {
            progressMessage.textContent = "";
            progressBar.classList.remove("complete");
        }
    }

    // Update the progress every time the user types or changes a field
    for (let i = 0; i < fields.length; i++) {
        fields[i].addEventListener("input", updateProgress);
        fields[i].addEventListener("change", updateProgress);
    }

    // ---------- Form submit ----------
    // All fields have the "required" attribute, so the browser only
    // allows submit when everything is filled in.
    form.addEventListener("submit", function (event) {
        event.preventDefault();   // stay on the page (no server)

        const name = document.getElementById("name").value.trim();
        alert("Thank you, " + name + "! Welcome to KampusFit Club.");

        form.reset();
        updateProgress();          // bar goes back to 0%
    });

    // Show 0% when the page first loads
    updateProgress();
});
