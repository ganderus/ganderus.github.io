let burgerBtn = document.querySelector("#burgerBtn");
let menuTabs = document.querySelector("#menuTabs");

burgerBtn.addEventListener("click", function() {
  menuTabs.classList.toggle("open");
});

let submitBtn = document.querySelector("#submitBtn");
let resultText = document.querySelector("#resultText");

submitBtn.addEventListener("click", function() {
  let attending = document.querySelector("#attending").value;
  let firstName = document.querySelector("#firstName").value.trim();
  let lastName = document.querySelector("#lastName").value.trim();
  let eventDate = document.querySelector("#eventDate").value;

  let onlyLetters = /^[A-Za-z ]+$/;
  let goodName = onlyLetters.test(firstName) && onlyLetters.test(lastName);

  if (attending === "Yes" && goodName && eventDate === "2026-12-18") {
    resultText.textContent = "Reservation for Pizza Night on Dec 18 at 7:00 PM at Pier 88 is received.";
    resultText.style.color = "green";
  } else {
    resultText.textContent = "Invalid Reservation.";
    resultText.style.color = "red";
  }
});
