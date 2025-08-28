// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "black";
  } else {
    navbar.style.background = "rgba(0,0,0,0.7)";
  }
});

// Smooth button scroll
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("cars").scrollIntoView({ behavior: "smooth" });
  });
});

// Scroll reveal animation
const cars = document.querySelectorAll(".car");
window.addEventListener("scroll", () => {
  cars.forEach(car => {
    const position = car.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      car.style.transform = "translateY(0)";
      car.style.opacity = "1";
    }
  });
});
