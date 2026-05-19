// Page load hone par smooth animation feel
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Initially body hidden for smooth effect
document.body.style.opacity = "0";
document.body.style.transition = "0.5s ease";


// Smooth scroll for links (extra smooth)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});


// Hover effect for icons (thoda zoom)
const icons = document.querySelectorAll(".socials img");

icons.forEach(icon => {
  icon.addEventListener("mouseover", () => {
    icon.style.transform = "scale(1.2)";
  });

  icon.addEventListener("mouseout", () => {
    icon.style.transform = "scale(1)";
  });
});


// Button click scroll (agar tumne "View Projects" button add kiya hai)
const btn = document.querySelector(".btn");

if (btn) {
  btn.addEventListener("click", () => {
    document.querySelector("#projects").scrollIntoView({
      behavior: "smooth"
    });
  });
}