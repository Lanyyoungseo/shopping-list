document.addEventListener("DOMContentLoaded", function () {
  const products = [
    { id: 1, name: `product1`, price: 12.99 },
    { id: 2, name: `product2`, price: 13.99 },
    { id: 3, name: `product3`, price: 15.99 },
  ];

  const cart = [];

  const productList = document.querySelector("#productList");
  const cartItemList = document.querySelector("#cartItemList");
  const emptyMessage = document.querySelector("#emptyMessage");
  const checkoutContainer = document.querySelector("#checkoutContainer");
  const totalPrice = document.querySelector("#totalPrice");
  const checkoutButton = document.querySelector("#checkoutButton");

  products.forEach((product) => {
    const productItem = document.createElement("div");
    productItem.innerHTML = `
        <span>${product.name} - ${product.price}</span>
        <button data-id="${product.id}">add item</button>
        `;
    productItem.classList.add(`product`);

    productList.appendChild(productItem);
  });

  productList.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
      const productID = Number(e.target.getAttribute(`data-id`));
      console.log(productID);

      const selectedProduct = prodcuts.find((p) => {
        return p.id === productID;
      });
      cart.push(selectedProduct);

      renderCart();
    }
  });

  function renderCart() {
    cartItemList.innerHTML = "";
    let total = 0;
    if (cart.length) {
      emptyMessage.classList.add("hidden");
      checkoutContainer.classList.remove("hidden");

      cart.forEach((item, index) => {
        const cartItem = document.createElement("div");
        cartItem.innerHTML = `
           ${item.name} - ${item.price}
           `;
           cartItem.classList.add("cart-item");
        cartItemList.appendChild(cartItem);
        total += item.price;
      });
      totalPrice.textContent = `${total.toFixed(2)} $`;
    } else {
      emptyMessage.classList.remove("hidden");
      checkoutContainer.classList.add("hidden");
    }
  }

  checkoutButton.addEventListener("click", function () {
    cart.length = 0;
    alert("checked out successfully");
    renderCart();
  });
});
