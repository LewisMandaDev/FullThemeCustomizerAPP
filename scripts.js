let lightThemeBtn = document.getElementById("light-mode-btn");
let darkThemeBtn = document.getElementById("dark-mode-btn");
let systemThemeBtn = document.getElementById("system-mode-btn");
let modeBtns = document.querySelectorAll(".mode-btn");

function removeActiveBtn() {
  modeBtns.forEach((button) => button.classList.remove("active"));
}
lightThemeBtn.addEventListener("click", () => {
  removeActiveBtn();
  document.body.classList.remove("dark", "system");
  document.body.classList.add("light");
  lightThemeBtn.classList.add("active");
});

darkThemeBtn.addEventListener("click", () => {
  removeActiveBtn();
  document.body.classList.remove("light", "system");
  document.body.classList.add("dark");
  darkThemeBtn.classList.add("active");
});

systemThemeBtn.addEventListener("click", () => {
  removeActiveBtn();
  document.body.classList.remove("light", "dark");
  document.body.classList.add("system");
  systemThemeBtn.classList.add("active");
});
