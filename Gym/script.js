const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const yearEl = document.getElementById("year");
const backToTopBtn = document.getElementById("backToTopBtn");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.classList.contains("open")) {
      return;
    }
    if (navLinks.contains(event.target) || menuToggle.contains(event.target)) {
      return;
    }
    navLinks.classList.remove("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const goal = String(formData.get("goal") || "").trim();

    if (!name || !email || !goal) {
      formMessage.textContent = "Please fill in all fields before submitting.";
      formMessage.style.color = "#b32727";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "#b32727";
      return;
    }

    formMessage.textContent = `Thanks ${name}! We received your request for ${goal}. Our team will contact you soon.`;
    formMessage.style.color = "#16653f";
    contactForm.reset();
  });
}

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

const toggleBackToTopButton = () => {
  if (!backToTopBtn) {
    return;
  }

  if (window.scrollY > 280) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
};

window.addEventListener("scroll", toggleBackToTopButton, { passive: true });
window.addEventListener("load", toggleBackToTopButton);

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
