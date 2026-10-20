/**
 * Cart state helpers for the Sree Works static storefront.
 * Data is stored in the current browser using localStorage; no backend is connected.
 */
function getCart() {
  try {
    const value = JSON.parse(localStorage.getItem("cart") || "[]");
    if (!Array.isArray(value)) return [];
    return value
      .filter((item) => item && item.id !== undefined && item.name)
      .map((item) => ({
        id: item.id,
        name: String(item.name),
        price: Math.max(0, Number(item.price) || 0),
        image: String(item.image || ""),
        qty: Math.max(1, Math.floor(Number(item.qty) || 1))
      }));
  } catch (error) {
    console.warn("Unable to read the saved cart. Starting with an empty cart.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem("cart", JSON.stringify(Array.isArray(cart) ? cart : []));
  } catch (error) {
    console.error("Unable to save the cart in this browser.", error);
  }
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("#cartCount, [data-count='cart']").forEach((badge) => {
    badge.textContent = String(count);
    badge.title = count ? `${count} items total` : "";
  });
  window.dispatchEvent(new Event("sreeworks:cart-updated"));
}

function addToCart(item, qty = 1) {
  if (!item || item.id === undefined || !item.name) return;
  const quantity = Math.max(1, Math.floor(Number(qty) || 1));
  const cart = getCart();
  const existing = cart.find((product) => String(product.id) === String(item.id));

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({
      id: item.id,
      name: String(item.name),
      price: Math.max(0, Number(item.price) || 0),
      image: String(item.image || ""),
      qty: quantity
    });
  }
  saveCart(cart);
}

function removeFromCart(id) {
  saveCart(getCart().filter((item) => String(item.id) !== String(id)));
  if (typeof renderCart === "function") renderCart();
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find((product) => String(product.id) === String(id));
  if (!item) return;

  item.qty += Number(delta) || 0;
  saveCart(cart.filter((product) => product.qty > 0));
  if (typeof renderCart === "function") renderCart();
}

function syncHeaderCounts() {
  updateCartCount();
  if (typeof updateWishlistCount === "function") updateWishlistCount();
}

window.addEventListener("storage", (event) => {
  if (event.key === "cart" || event.key === "wishlist") syncHeaderCounts();
});
window.addEventListener("pageshow", syncHeaderCounts);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncHeaderCounts();
});
document.addEventListener("DOMContentLoaded", syncHeaderCounts);
