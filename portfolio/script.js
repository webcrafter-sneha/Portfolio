/* =========================================
   CONFIG — replace these with your real details
   ========================================= */
const CONFIG = {
  email: "your.email@example.com",                    // TODO
  github: "https://github.com/your-username",         // TODO
  linkedin: "https://www.linkedin.com/in/your-profile" // TODO
};

/* ---------- Apply config to all links ---------- */
document.querySelectorAll(".js-github").forEach((a) => (a.href = CONFIG.github));
document.querySelectorAll(".js-linkedin").forEach((a) => (a.href = CONFIG.linkedin));
document.querySelectorAll(".js-email").forEach((a) => (a.href = "mailto:" + CONFIG.email));
document.querySelectorAll(".js-email-text").forEach((s) => (s.textContent = CONFIG.email));

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Navbar scroll effect, active link, back-to-top ---------- */
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");
const navLinks = document.querySelectorAll(".nav-link");
const sections = [...navLinks].map((l) => document.querySelector(l.getAttribute("href")));

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 30);
  backToTop.classList.toggle("show", y > 400);

  // Highlight the link of the section currently in view
  let current = 0;
  sections.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top < 140) current = i; });
  navLinks.forEach((l, i) => l.classList.toggle("active", i === current));
}
window.addEventListener("scroll", onScroll);
onScroll();

/* ---------- Mobile menu ---------- */
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
});
// Close the menu after choosing a link
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Reveal-on-scroll (Intersection Observer) ---------- */
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- Typing effect in hero code editor ---------- */
const typed = document.getElementById("typed");
const typeText = ";";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion) typed.textContent = typeText;
else setTimeout(() => (typed.textContent = typeText), 1200);

/* ---------- Project details expand / collapse ---------- */
document.querySelectorAll(".details-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const details = btn.nextElementSibling;
    const open = details.hasAttribute("hidden");
    details.toggleAttribute("hidden", !open);
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Hide Details" : "Project Details";
  });
});

/* ---------- Contact form validation ---------- */



/* ---------- Contact form with EmailJS ---------- */

emailjs.init({
  publicKey: "b0bvysP9c6GcKgUSt",
});

const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

const emailPattern = /^\S+@\S+\.\S+$/;

if (form && success) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let valid = true;

    // Validate form fields
    form.querySelectorAll(".field").forEach((field) => {
      const input = field.querySelector("input, textarea");
      const error = field.querySelector(".error");
      let msg = "";

      if (!input.value.trim()) {
        msg = "This field is required.";
      } else if (
        input.type === "email" &&
        !emailPattern.test(input.value.trim())
      ) {
        msg = "Please enter a valid email address.";
      }

      if (error) {
        error.textContent = msg;
      }

      field.classList.toggle("invalid", Boolean(msg));
      input.setAttribute("aria-invalid", String(Boolean(msg)));

      if (msg) {
        valid = false;
      }
    });

    if (!valid) {
      success.hidden = true;
      return;
    }

    const submitButton = form.querySelector('[type="submit"]');

    if (submitButton) {
      submitButton.disabled = true;
    }

    success.textContent = "Sending your message...";
    success.hidden = false;

    try {
      const formData = new FormData(form);

      // Send form details to your email through EmailJS
      await emailjs.send(
        "service_fn2au1h",
        "template_eixixma",
        {
          to_name: "Sneha",
          from_name: formData.get("name"),
          from_email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }
      );

      success.textContent =
        "Message sent successfully! Thank you for contacting me.";

      success.hidden = false;

      form.reset();

      // Clear validation errors after successful submission
      form.querySelectorAll(".field").forEach((field) => {
        field.classList.remove("invalid");

        const error = field.querySelector(".error");
        const input = field.querySelector("input, textarea");

        if (error) {
          error.textContent = "";
        }

        if (input) {
          input.setAttribute("aria-invalid", "false");
        }
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      success.textContent =
        "Sorry, your message could not be sent. Please try again.";

      success.hidden = false;

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
      }
    }
  });
}







