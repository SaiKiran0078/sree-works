/**
 * Connect a product detail page to the shared cart and wishlist helpers.
 * The quantity field is honored when a customer adds a product to the cart.
 */
function setupProductPage(product) {
  const cartBtn = document.getElementById("btnAddCart");
  const wishBtn = document.getElementById("btnAddWish");

  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      const qtyInput = document.getElementById("qty");
      const quantity = qtyInput
        ? Math.max(1, Math.floor(Number(qtyInput.value) || 1))
        : 1;
      addToCart(product, quantity);
      if (typeof showToast === "function") {
        showToast(`🛒 Added ${quantity} × ${product.name} to cart`);
      }
    });
  }

  if (wishBtn) {
    wishBtn.addEventListener("click", () => {
      addToWishlist(product);
      if (typeof showToast === "function") showToast("♡ Added to wishlist");
    });
  }
}
