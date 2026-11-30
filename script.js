const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navLinks.classList.toggle("open", open);
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
navLinks.querySelectorAll("a").forEach((l) => l.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Repeater: "Send" reveals the response line by line (content stays visible without JS)
const resp = document.querySelector(".resp");
const sendBtn = document.querySelector(".send");
const lines = resp ? resp.querySelectorAll(".ln") : [];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let timers = [];

function send() {
  if (!resp || reduce) return;
  timers.forEach(clearTimeout);
  resp.classList.add("is-running");
  lines.forEach((l) => l.classList.remove("on"));
  timers = [...lines].map((l, i) => setTimeout(() => l.classList.add("on"), 250 + i * 160));
}
sendBtn && sendBtn.addEventListener("click", send);
window.addEventListener("load", () => setTimeout(send, 400));

document.getElementById("year").textContent = new Date().getFullYear();
