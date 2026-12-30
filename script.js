const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const dialog = document.querySelector(".info-dialog");
const dialogClose = document.querySelector(".info-dialog__close");
const dialogDone = document.querySelector(".dialog-done");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.querySelectorAll('[data-dialog]').forEach((button) => {
  button.addEventListener("click", () => dialog.showModal());
});

function closeDialog() {
  dialog.close();
}

dialogClose.addEventListener("click", closeDialog);
dialogDone.addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

const balanceToggle = document.querySelector(".balance-toggle");
let balancesVisible = true;
balanceToggle.addEventListener("click", () => {
  balancesVisible = !balancesVisible;
  document.querySelectorAll("[data-balance]").forEach((balance) => {
    balance.textContent = balancesVisible ? balance.dataset.balance : "••••••••";
  });
  balanceToggle.setAttribute("aria-pressed", String(!balancesVisible));
  balanceToggle.setAttribute("aria-label", balancesVisible ? "Hide balances" : "Show balances");
  balanceToggle.textContent = balancesVisible ? "◉" : "○";
});
