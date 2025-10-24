// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior:'smooth' });
  }
  
  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    header.classList.toggle("scrolled", window.scrollY > 50);
  });
  
  // Dark Mode Toggle
  const toggle = document.getElementById("themeToggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
  
  // Simple reservation form
  document.getElementById("reservationForm").addEventListener("submit", (e)=>{
    e.preventDefault();
    document.getElementById("formMessage").textContent = "✅ Reservation received!";
    e.target.reset();
  });
  
  // PWA Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", ()=>{
      navigator.serviceWorker.register("service-worker.js").then(()=>console.log("SW Registered"));
    });
  }
  