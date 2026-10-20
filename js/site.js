/* Shared header controls and homepage carousel. */
document.addEventListener("DOMContentLoaded", () => {
  function readStorage(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function syncHeaderCounts() {
    const cart = readStorage("cart");
    const wishlist = readStorage("wishlist");
    const cartCount = cart.reduce((sum, item) => sum + Math.max(1, Number(item.qty) || 1), 0);

    document.querySelectorAll('[data-count="cart"], #cartCount').forEach((el) => {
      el.textContent = String(cartCount);
    });
    document.querySelectorAll('[data-count="wishlist"], #wishlistCount').forEach((el) => {
      el.textContent = String(wishlist.length);
    });
  }

  window.syncSreeWorksHeaderCounts = syncHeaderCounts;
  syncHeaderCounts();

  // localStorage "storage" events fire in other tabs; same-tab events are dispatched below.
  window.addEventListener("storage", syncHeaderCounts);
  window.addEventListener("sreeworks:cart-updated", syncHeaderCounts);
  window.addEventListener("sreeworks:wishlist-updated", syncHeaderCounts);
  window.addEventListener("pageshow", syncHeaderCounts);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncHeaderCounts();
  });

  document.querySelectorAll(".sw-promo-close").forEach((button) => {
    button.addEventListener("click", () => button.closest(".sw-promo")?.remove());
  });

  const carousel = document.querySelector(".hero .carousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  const previous = document.querySelector(".hero-prev");
  const next = document.querySelector(".hero-next");
  if (!slides.length) return;

  let active = 0;
  let timer;

  function animateHeroElement(element, delay = 0, duration = 780) {
    if (!element) return;
    if (typeof element.animate === "function") {
      element.getAnimations().forEach((animation) => animation.cancel());
      element.animate(
        [
          { opacity: 0, transform: "translate3d(52px, 8px, 0)" },
          { opacity: 1, transform: "translate3d(-2px, 0, 0)", offset: 0.78 },
          { opacity: 1, transform: "translate3d(0, 0, 0)" }
        ],
        {
          duration,
          delay,
          easing: "cubic-bezier(.22,.61,.36,1)",
          fill: "both"
        }
      );
    } else {
      element.classList.remove("hero-line-enter");
      void element.offsetWidth;
      element.classList.add("hero-line-enter");
    }
  }

  const show = (index) => {
    active = (index + slides.length) % slides.length;
    carousel.style.transform = `translateX(-${active * (100 / slides.length)}%)`;

    slides.forEach((slide, i) => {
      const isActive = i === active;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", isActive ? "false" : "true");

      const heading = slide.querySelector("h2");
      const paragraphs = Array.from(slide.querySelectorAll("p"));
      const cta = slide.querySelector(".hero-cta");
      const copy = slide.querySelector(":scope > div");

      if (isActive) {
        animateHeroElement(heading, 0, 850);
        paragraphs.forEach((paragraph, paragraphIndex) => {
          animateHeroElement(paragraph, 140 + paragraphIndex * 100, 720);
        });
        animateHeroElement(cta, 280 + paragraphs.length * 100, 720);
        copy?.classList.add("hero-copy-enter");
      } else {
        [heading, ...paragraphs, cta].forEach((element) => {
          if (!element) return;
          element.getAnimations?.().forEach((animation) => animation.cancel());
          element.classList.remove("hero-line-enter");
        });
        copy?.classList.remove("hero-copy-enter");
      }
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === active);
      if (i === active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };
  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => show(active + 1), 4200);
  };

  previous?.addEventListener("click", () => { show(active - 1); restart(); });
  next?.addEventListener("click", () => { show(active + 1); restart(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); restart(); }));

  // Do not pause the carousel just because the pointer rests over the hero.
  // Pause only while the browser tab is hidden, then resume on return.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearInterval(timer);
    else restart();
  });

  show(0);
  restart();
});
