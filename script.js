// =========================================================
// FLAMORA, interactions
// =========================================================

// 1. Mobile menu (toggles a class on the header)
const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = header.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
});

// Close the menu after tapping any link inside the header
header.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  });
});

// 2. Header turns into frosted glass once you scroll
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 3. Candlelight that follows the cursor inside the hero
const hero = document.getElementById("hero");
const glow = document.getElementById("glow");
const canHover = window.matchMedia("(hover: hover)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hero && glow && canHover && !reduceMotion) {
  let targetX = 50, targetY = 40;   // where the mouse is (in %)
  let currentX = 50, currentY = 40; // where the light is now (in %)
  let running = false;

  function animateGlow() {
    // move 8% of the way each frame, so the light drifts like a flame
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    glow.style.setProperty("--mx", currentX + "%");
    glow.style.setProperty("--my", currentY + "%");

    const stillMoving =
      Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05;
    if (stillMoving) {
      requestAnimationFrame(animateGlow);
    } else {
      running = false;
    }
  }

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width) * 100;
    targetY = ((e.clientY - rect.top) / rect.height) * 100;
    if (!running) {
      running = true;
      requestAnimationFrame(animateGlow);
    }
  });
}

// 4. Reveal elements as they scroll into view
const revealTargets = document.querySelectorAll(
  ".statement, .section-head, .faq-section > h2, .tile, .card, .new-head, " +
  ".reviews h2, .reviews-sub, .review, .reviews .arrow-link, " +
  ".story-label, .story h2, .story-body, .sign, " +
  ".bulk-left, .fact, .faq details, .contact-info, .form"
);

revealTargets.forEach(el => el.classList.add("reveal"));

// Stagger items inside grids so they arrive one after another
document.querySelectorAll(".grid, .stagger, .bulk-right").forEach(group => {
  Array.from(group.children).forEach((child, i) => {
    child.style.setProperty("--d", (i % 4) * 0.12 + "s");
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

  revealTargets.forEach(el => observer.observe(el));
} else {
  // very old browsers: just show everything
  revealTargets.forEach(el => el.classList.add("in"));
}

// 5. Contact form (only exists on the Contact page)
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    note.textContent = "Sending...";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        note.textContent = "Thank you! Your message has been sent. We will reply soon.";
        form.reset();
      } else {
        note.textContent = "Something went wrong. Please message us on WhatsApp instead.";
      }
    } catch (err) {
      note.textContent = "Could not send. Check your internet or message us on WhatsApp.";
    }
  });
}

// 6. Contact pop-up (WhatsApp + Instagram)
const contactPop = document.getElementById("contactPop");
const popToggle = document.getElementById("popToggle");

if (contactPop && popToggle) {
  function setPop(open) {
    contactPop.classList.toggle("open", open);
    popToggle.setAttribute("aria-expanded", open);
  }

  popToggle.addEventListener("click", () => {
    setPop(!contactPop.classList.contains("open"));
  });

  // Close when tapping outside, or pressing Escape
  document.addEventListener("click", (e) => {
    if (!contactPop.contains(e.target)) setPop(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setPop(false);
  });
}