const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", function () {
  menu.classList.toggle("open");
});

const menuLinks = menu.querySelectorAll("a");

for (const link of menuLinks) {
  link.addEventListener("click", function () {
    menu.classList.remove("open");
  });
}
