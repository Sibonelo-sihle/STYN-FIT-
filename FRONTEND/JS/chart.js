function addToCart() {
  const size = document.getElementById("size").value;

  const cart = {
    product: "STYN FIT – Black Fitted",
    price: 599,
    size: size
  };

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "checkout.html";
}
