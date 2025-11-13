// swipper

let swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },


  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

// form validation
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".contact-form");
  const nameInput = document.querySelector(".form-input[type='text']");
  const emailInput = document.querySelector(".form-input[type='email']");

  form.addEventListener("submit", function (event) {
      let valid = true;
      let nameValue = nameInput.value.trim();
      let emailValue = emailInput.value.trim();
      clearErrors();

      // Username Validation 
      const name = /^[a-zA-Z][a-zA-Z0-9_-]{3,15}$/;
      if (!name.test(nameValue)) {
          showError(nameInput, "Name must be at least 3 characters (letters and numbers only).");
          valid = false;
      }

      // Gmail Validation 
      const gmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
      if (!gmail.test(emailValue)) {
          showError(emailInput, "Please enter a valid Gmail address (e.g., example@gmail.com).");
          valid = false;
      }

      if (!valid) {
          event.preventDefault();
      }
  });
});
// for navbar
const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});
menuCloseButton.addEventListener("click", () => menuOpenButton.click());
navbarLinks.forEach((link) => {
  link.addEventListener("click", () => menuOpenButton.click());
});
