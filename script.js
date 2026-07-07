const navLinks = document.querySelectorAll(".nav-links a");
const menu = document.getElementById("menu");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    menu.checked = false;
  });
});