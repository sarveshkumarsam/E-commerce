// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Cart Counter
let cart = 0;
const cartDisplay = document.getElementById("cart-count");
const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    cart++;
    cartDisplay.textContent = cart;
    alert("Product added to cart!");
  });
});

// Contact Form Validation
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields!");
    return;
  }

  alert("Message sent successfully!");
  form.reset();
});

// Dark / Light Mode
const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  }
});