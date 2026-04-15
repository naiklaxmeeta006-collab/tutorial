// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.style.background = window.scrollY > 40
    ? "rgba(12, 13, 20, 0.97)"
    : "rgba(12, 13, 20, 0.85)";
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  const isOpen = navLinks.classList.contains("open");
  spans[0].style.transform = isOpen ? "rotate(45deg) translate(5px, 5px)" : "";
  spans[1].style.opacity   = isOpen ? "0" : "1";
  spans[2].style.transform = isOpen ? "rotate(-45deg) translate(5px, -5px)" : "";
});

// Close menu on link click
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.querySelectorAll("span").forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
  });
});

// ===========================
// SCROLL REVEAL
// ===========================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger for siblings in the same parent
      const siblings = [...entry.target.parentElement.querySelectorAll(".reveal:not(.visible)")];
      const delay = siblings.indexOf(entry.target) * 80;
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ===========================
// CONTACT FORM SUBMISSION
// ===========================
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = document.getElementById("contact-submit");
  btn.textContent = "Sending…";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Message Sent ✅";
    btn.style.background = "linear-gradient(135deg, #059669, #10b981)";
    document.getElementById("contactForm").reset();
    setTimeout(() => {
      btn.textContent = "Send Message 🚀";
      btn.style.background = "";
      btn.disabled = false;
    }, 3000);
  }, 1200);
});

// ===========================
// ACTIVE NAV HIGHLIGHT
// ===========================
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute("href") === `#${current}` ? "#e8e8f0" : "";
  });
});
