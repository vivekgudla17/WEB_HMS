const cards = document.querySelectorAll(".bed-card");
const selectedText = document.getElementById("selectedText");
const bookBtn = document.getElementById("bookBtn");

let selectedBed = null;

cards.forEach(card => {
    const status = card.dataset.status;

    // Mark unavailable ones
    if (status === "unavailable") {
        card.classList.add("unavailable");
    }

    // Click Event
    card.addEventListener("click", () => {
        
        if (status === "unavailable") {
            alert("❌ This bed type is currently unavailable.");
            return;
        }

        cards.forEach(c => c.classList.remove("selectedCard"));

        card.classList.add("selectedCard");

        selectedBed = card.dataset.bed;
        selectedText.textContent = selectedBed;

        bookBtn.disabled = false;
    });
});

bookBtn.addEventListener("click", () => {
    if (selectedBed) {
        window.location.href = `form.html?bed=${selectedBed}`;
    }
});
