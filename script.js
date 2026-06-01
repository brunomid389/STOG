const screens = {
  splash: document.getElementById("splash-screen"),
  onboarding: document.getElementById("onboarding-screen"),
  login: document.getElementById("login-screen"),
  avatar: document.getElementById("avatar-screen")
};

function showScreen(id){

  document
    .querySelectorAll(".screen")
    .forEach(screen =>
      screen.classList.remove("active")
    );

  screens[id].classList.add("active");
}

/* SPLASH */

setTimeout(() => {

  showScreen("onboarding");

}, 2000);

/* ONBOARDING */

const slides =
  document.querySelectorAll(".slide");

const progress =
  document.querySelector(".progress-fill");

let currentSlide = 0;

document
  .getElementById("next-slide-btn")
  .addEventListener("click", () => {

    slides[currentSlide]
      .classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){

      showScreen("login");
      return;
    }

    slides[currentSlide]
      .classList.add("active");

    progress.style.width =
      ((currentSlide + 1) / slides.length) * 100 + "%";
});

/* LOGIN */

document
  .getElementById("login-form")
  .addEventListener("submit", e => {

    e.preventDefault();

    showScreen("avatar");
});

/* AVATAR */

const hairColors = [
  "#ff5555",
  "#00d9ff",
  "#8b5cf6",
  "#facc15"
];

let hairIndex = 0;

const hair =
  document.getElementById("hair");

document
  .getElementById("hair-next")
  .addEventListener("click", () => {

    hairIndex++;

    if(hairIndex >= hairColors.length){
      hairIndex = 0;
    }

    hair.style.background =
      hairColors[hairIndex];
});

document
  .getElementById("hair-prev")
  .addEventListener("click", () => {

    hairIndex--;

    if(hairIndex < 0){
      hairIndex =
        hairColors.length - 1;
    }

    hair.style.background =
      hairColors[hairIndex];
});

document
  .getElementById("finish-avatar")
  .addEventListener("click", () => {

    alert(
      "Avatar criado! Iniciando exploração..."
    );
});