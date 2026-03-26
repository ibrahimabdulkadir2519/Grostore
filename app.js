const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuToggle.classList.toggle("active");
});

// Quick View Modal

// open modal
const quickViewButtons = document.querySelectorAll(".quick-view-btn");
const modal = document.getElementById("quickViewModal");
const closeModal = document.querySelector(".close-modal");

quickViewButtons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");

    modal.querySelector("img").src = card.querySelector("img").src;
    modal.querySelector("h2").textContent = card.querySelector("h3").textContent;
    modal.querySelector(".price").textContent = card.querySelector(".price").textContent;

    modal.classList.add("active"); 
  });
});

// close (X)
closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
});

// click outside
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
