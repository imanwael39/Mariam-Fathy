/* ============================================================
   Mariam Fathy — Portfolio
   Vanilla JS: theme toggle, mobile nav, scroll reveal,
   active-link, animated skill bars, contact form
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Theme Toggle (persisted) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const STORAGE_KEY = "mf-theme";

  themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
  });

  /* ---------- Navbar scrolled state ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (window.scrollY > 24) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = navLinks.querySelectorAll("a");

  const closeMenu = () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
  };

  hamburger.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  /* Close menu on outside click / Escape */
  document.addEventListener("click", function (e) {
    if (!navLinks.classList.contains("open")) return;
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* Reset menu state when resizing to desktop */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) closeMenu();
  });

  /* ---------- Scroll reveal (Intersection Observer) ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const revealObs = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseInt(el.dataset.delay, 10) || 0;
        setTimeout(() => el.classList.add("visible"), delay);
        revealObs.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  reveals.forEach((el) => revealObs.observe(el));

  /* ---------- Animated skill bars ---------- */
  const bars = document.querySelectorAll(".bar-item");
  const barObs = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const item = entry.target;
        const level = item.dataset.level;
        const fill = item.querySelector(".bar-fill");
        requestAnimationFrame(() => {
          fill.style.width = level + "%";
        });
        barObs.unobserve(item);
      });
    },
    { threshold: 0.4 }
  );
  bars.forEach((b) => barObs.observe(b));

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navMap = {};
  links.forEach((l) => {
    const id = l.getAttribute("href").slice(1);
    navMap[id] = l;
  });

  const sectionObs = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((l) => l.classList.remove("active"));
        if (navMap[id]) navMap[id].classList.add("active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => sectionObs.observe(s));

  /* ---------- Contact form (front-end only) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const fields = ["name", "email", "message"];

  fields.forEach(function (key) {
    const el = form.elements[key];
    el.addEventListener("input", function () {
      el.removeAttribute("aria-invalid");
      if (status.textContent) {
        status.className = "form-status";
        status.textContent = "";
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    fields.forEach(function (key) { form.elements[key].removeAttribute("aria-invalid"); });

    if (!name) form.elements.name.setAttribute("aria-invalid", "true");
    if (!email || !emailOk) form.elements.email.setAttribute("aria-invalid", "true");
    if (!message) form.elements.message.setAttribute("aria-invalid", "true");

    if (!name || !email || !message) {
      status.classList.add("error");
      status.textContent = "Please fill in all fields.";
      return;
    }
    if (!emailOk) {
      status.classList.add("error");
      status.textContent = "Please enter a valid email address.";
      return;
    }

    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
    window.location.href =
      "mailto:mariamfathy455@gmail.com?subject=" + subject + "&body=" + body;

    status.classList.add("success");
    status.textContent = "Thanks! Your email client should open shortly.";
    form.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
