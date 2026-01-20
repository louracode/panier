document.addEventListener("DOMContentLoaded", () => {

  const plusBtn = document.querySelector(".plus");
  const minusBtn = document.querySelector(".minus");
  const quantityEl = document.querySelector(".quantity");
  const priceEl = document.querySelector(".price");
  const totalEl = document.getElementById("total");
  const deleteBtn = document.querySelector(".delete");
  const likeBtn = document.querySelector(".like");
  const itemEl = document.querySelector(".item");

  const unitPrice = parseInt(priceEl.textContent);

  plusBtn.addEventListener("click", () => {
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });

  minusBtn.addEventListener("click", () => {
    if (parseInt(quantityEl.textContent) > 1) {
      quantityEl.textContent = parseInt(quantityEl.textContent) - 1;
      updateTotal();
    }
  });

  deleteBtn.addEventListener("click", () => {
    itemEl.remove();
    totalEl.textContent = 0;
  });

  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("active");
  });

  function updateTotal() {
    totalEl.textContent = unitPrice * parseInt(quantityEl.textContent);
  }

});