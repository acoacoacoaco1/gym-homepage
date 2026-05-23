const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
const trialForm = document.querySelector(".trial-form");
const formNote = document.querySelector(".form-note");

menuButton?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

trialForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "送信内容を確認しました。担当者よりご連絡します。";
  trialForm.reset();
});
