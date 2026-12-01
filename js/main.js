// Shared frontend JavaScript.
document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("fashibits-cart") || "[]");
  const count = document.getElementById("cart-count");
  if (count) count.textContent = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
});

// Offer Banner Animation
const offerTrack = document.querySelector(".offer-track");

offerTrack.style.animationDuration = "18s";