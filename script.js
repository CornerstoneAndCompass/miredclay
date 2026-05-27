// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  const close = () => {
    toggle.classList.remove("open");
    links.classList.remove("open");
    document.body.classList.remove("nav-open");
  };
  toggle.addEventListener("click", () => {
    const isOpen = toggle.classList.toggle("open");
    links.classList.toggle("open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") close();
  });
  // close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "-40px", threshold: 0.06 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// FAQ accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const q = item.querySelector(".faq-q");
  if (!q) return;
  q.addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((i) => i.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});

// Newsletter / contact form: prevent default and show acknowledgement
document.querySelectorAll("form[data-noop]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ack = form.querySelector(".form-ack");
    if (ack) ack.style.display = "block";
    form.querySelectorAll("input, textarea").forEach((f) => (f.value = ""));
  });
});
