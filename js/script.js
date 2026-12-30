// 1) Greeting that changes with the time of day
const welcome = document.querySelector("main p");
const hour = new Date().getHours();
const greet =
  hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
if (welcome) {
  welcome.textContent = greet + "! Welcome to Flipkart";
}

// 2) Header gets a shadow when you scroll
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// 3) Highlight the nav link you click
const links = document.querySelectorAll("nav a");
links.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    links.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
if (links.length) {
  links[0].classList.add("active");
}

// 4) Back-to-top button
const topBtn = document.createElement("button");
topBtn.className = "top-btn";
topBtn.setAttribute("aria-label", "Back to top");
topBtn.textContent = "↑";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 200);
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
