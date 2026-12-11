const slides = document.querySelectorAll(".slide");
const slideCount = document.querySelector("#slide-count");
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== currentSlide;
  });

  if (slideCount) {
    slideCount.textContent = `${currentSlide + 1} / ${slides.length}`;
  }
}

document.querySelector("[data-slider-prev]")?.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.querySelector("[data-slider-next]")?.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const passwordInput = document.getElementById(
      button.dataset.passwordToggle
    );

    const isPasswordHidden = passwordInput.type === "password";
    passwordInput.type = isPasswordHidden ? "text" : "password";
    button.textContent = isPasswordHidden ? "Fshih" : "Shfaq";
  });
});

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = form.querySelector(".form-message");
    message.textContent = "Formulari u plotësua me sukses. (Demo)";
    form.reset();

    form.querySelectorAll("[data-password-toggle]").forEach((button) => {
      button.textContent = "Shfaq";
      document.getElementById(button.dataset.passwordToggle).type = "password";
    });
  });
});

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const guestName = formData.get("guestName").trim();
    const roomType = formData.get("roomType");
    const checkIn = formData.get("checkIn");
    const date = new Date(`${checkIn}T12:00:00`);

    const formattedDate = new Intl.DateTimeFormat("sq", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);

    const row = document.createElement("tr");

    [guestName, roomType, formattedDate].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });

    document.querySelector("#reservation-list").prepend(row);
    document.querySelector("#booking-message").textContent =
      "Rezervimi u shtua në listë.";
    bookingForm.reset();
  });
}
