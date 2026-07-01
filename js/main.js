const canvas = document.getElementById("sceneCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let width = 0;
let height = 0;
let particles = [];

function resize() {
  if (!canvas || !ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  seedParticles();
}

function seedParticles() {
  const count = Math.round(Math.min(90, Math.max(34, width / 18)));
  particles = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.7 + Math.random() * 2.6,
    vx: -0.2 + Math.random() * 0.4,
    vy: -0.08 - Math.random() * 0.28,
    a: 0.18 + Math.random() * 0.48,
    hue: index % 5 === 0 ? "215, 180, 106" : index % 3 === 0 ? "255, 45, 45" : "247, 244, 239"
  }));
}

function draw(time = 0) {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, width, height);

  const beam = ctx.createLinearGradient(width * 0.08, height, width * 0.9, 0);
  beam.addColorStop(0, "rgba(255, 45, 45, 0)");
  beam.addColorStop(0.42, "rgba(255, 45, 45, 0.11)");
  beam.addColorStop(0.56, "rgba(215, 180, 106, 0.12)");
  beam.addColorStop(1, "rgba(127, 163, 182, 0)");
  ctx.fillStyle = beam;
  ctx.fillRect(0, 0, width, height);

  particles.forEach((particle) => {
    if (!reduceMotion) {
      particle.x += particle.vx + Math.sin((time / 1600) + particle.y) * 0.05;
      particle.y += particle.vy;
    }

    if (particle.y < -20) particle.y = height + 20;
    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;

    ctx.beginPath();
    ctx.fillStyle = `rgba(${particle.hue}, ${particle.a})`;
    ctx.shadowBlur = 18;
    ctx.shadowColor = `rgba(${particle.hue}, 0.6)`;
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.shadowBlur = 0;

  if (!reduceMotion) {
    requestAnimationFrame(draw);
  }
}

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  items.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
    observer.observe(item);
  });
}

function initForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.textContent = "Message Ready";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = "Send Message";
      button.disabled = false;
      form.reset();
    }, 2200);
  });
}

function initNavbar() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  
  // Set initial state
  if (window.scrollY > 60) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });
}

if (canvas) {
  window.addEventListener("resize", resize);
  resize();
  draw();
}

revealOnScroll();
initForm();
initNavbar();

// Reduced motion respect check
if (reduceMotion) {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) heroBg.style.animation = "none";
}

// Mobile Navigation Menu Drawer Toggle
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}
initMobileMenu();
