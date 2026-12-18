const burgerButton = document.getElementById("burgerButton");
const twoTabs = document.getElementById("twoTabs");

if (burgerButton && twoTabs) {
  burgerButton.addEventListener("click", () => {
    twoTabs.classList.toggle("show");
  });
}

const productModal = document.getElementById("productModal");
if (productModal) {
  productModal.addEventListener("show.bs.modal", (event) => {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn) return;

    const title = triggerBtn.getAttribute("data-title");
    const text = triggerBtn.getAttribute("data-text");
    const image = triggerBtn.getAttribute("data-image");

    document.getElementById("productModalLabel").textContent = title;
    document.getElementById("productModalText").textContent = text;
    const modalImg = document.getElementById("productModalImage");
    modalImg.src = image;
    modalImg.alt = title;
  });
}

const reservationForm = document.getElementById("reservationForm");
const reservationResult = document.getElementById("reservationResult");

if (reservationForm) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const attending = document.getElementById("attending").value;
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const eventDate = document.getElementById("eventDate").value;

    const namePattern = /^[A-Za-z\s]+$/;
    const isNameValid = namePattern.test(firstName) && namePattern.test(lastName);
    const isDateValid = eventDate === "2026-12-18";

    if (attending === "Yes" && isNameValid && isDateValid) {
      reservationResult.textContent =
        "Reservation for Pizza Night on Dec 18 at 7:00 PM at Pier 88 is received.";
      reservationResult.style.color = "#0f5132";
    } else {
      reservationResult.textContent = "Invalid Reservation.";
      reservationResult.style.color = "#842029";
    }
  });
}
