const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".card");
const empty = document.getElementById("empty");

searchInput.addEventListener("input", function () {
  const query = searchInput.value.toLowerCase().trim();
  let found = 0;

  cards.forEach(function (card) {
    const title = card.querySelector("h2").textContent.toLowerCase();

    if (title.indexOf(query) !== -1) {
      card.style.display = "";
      found = found + 1;
    } else {
      card.style.display = "none";
    }
  });

  if (found === 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const buyButtons = document.querySelectorAll(".buy");
const cartCount = document.getElementById("cart-count");
let count = 0;

buyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".card");
    const title = card.querySelector("h2").textContent;
    count = count + 1;
    cartCount.textContent = count;
    alert("Товар добавлен в корзину: " + title);
  });
});
