/**
 * Wishlist helpers for the Sree Works static storefront.
 * Wishlist data is stored locally in the visitor's browser.
 */
function getWishlist() {
  try {
    const value = JSON.parse(localStorage.getItem("wishlist") || "[]");
    return Array.isArray(value) ? value.filter((item) => item && item.id !== undefined) : [];
  } catch (error) {
    console.warn("Unable to read the saved wishlist. Starting with an empty wishlist.", error);
    return [];
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem("wishlist", JSON.stringify(Array.isArray(list) ? list : []));
  } catch (error) {
    console.error("Unable to save the wishlist in this browser.", error);
  }
  updateWishlistCount();
}

function updateWishlistCount() {
  const count = getWishlist().length;
  document.querySelectorAll("#wishlistCount, [data-count='wishlist']").forEach((badge) => {
    badge.textContent = String(count);
  });
  window.dispatchEvent(new Event("sreeworks:wishlist-updated"));
}

function addToWishlist(product) {
  if (!product || product.id === undefined) return;
  const list = getWishlist();
  if (!list.some((item) => String(item.id) === String(product.id))) {
    list.push({
      id: product.id,
      name: String(product.name || "Product"),
      price: Math.max(0, Number(product.price) || 0),
      image: String(product.image || "")
    });
    saveWishlist(list);
  }
}

function removeFromWishlist(id) {
  saveWishlist(getWishlist().filter((item) => String(item.id) !== String(id)));
  renderWishlist();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderWishlist() {
  const container = document.getElementById("wishlistItems");
  if (!container) return;

  const list = getWishlist();
  if (list.length === 0) {
    container.innerHTML = '<div class="empty wishlist-empty"><div style="font-size:2.4rem;line-height:1.1;color:#0b7657" aria-hidden="true">♡</div><h2>Your wishlist is empty</h2><p>Save your favourite eco products here and find them quickly later.</p><a class="wishlist-explore-btn" href="../index.html#products">Explore products <span aria-hidden="true">→</span></a></div>';
    return;
  }

  container.innerHTML = list.map((item) => `
    <div class="wishlist-card">
      <img src="${escapeHTML((item.image || "").replace(/^images\//, "../images/"))}" alt="${escapeHTML(item.name || "Product")}" loading="lazy">
      <div class="info">
        <h3>${escapeHTML(item.name || "Product")}</h3>
        <p>£${(Number(item.price) || 0).toFixed(2)}</p>
        <div class="wishlist-actions">
          <button class="btn-add add-cart-btn" data-id="${escapeHTML(item.id)}">
            🛒 Add to Cart
          </button>
          <button class="btn-secondary remove-wishlist-btn" data-id="${escapeHTML(item.id)}">
            Remove
          </button>
        </div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".add-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const item = getWishlist().find((product) => String(product.id) === String(button.dataset.id));
      if (!item) return;
      addToCart(item, 1);
      removeFromWishlist(item.id);
    });
  });

  container.querySelectorAll(".remove-wishlist-btn").forEach((button) => {
    button.addEventListener("click", () => removeFromWishlist(button.dataset.id));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateWishlistCount();
  renderWishlist();
});
