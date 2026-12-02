const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const projectDescriptions = {
  "Wi-Fi Ticket Management System":
    "A future full-stack system for managing customer tickets, session time, active devices and usage analytics. The goal is to make time-based Wi-Fi services easier to manage and reduce business losses.",
  "Cinema Seat Selector":
    "An interactive front-end project demonstrating dynamic seat states, user selection, pricing logic and responsive UI design.",
  "Flask Web Applications":
    "A collection of Python/Flask applications demonstrating routing, forms, database integration, APIs and server-side logic.",
  "Network Troubleshooting":
    "A practical IT project area focused on Wi-Fi connectivity, access points, network configuration and diagnosing customer connectivity problems."
};

document.querySelectorAll(".project-demo").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.project;
    modalTitle.textContent = name;
    modalText.textContent = projectDescriptions[name];
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  const name = form.elements.name.value.trim();
  const note = document.getElementById("formNote");

  note.textContent = `Thanks ${name}! The form is ready to connect to your email service or backend.`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
