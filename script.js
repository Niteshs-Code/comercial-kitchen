/* =========================================================
   FORGEKITCHEN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     HEADER SCROLL
  ======================================================= */

  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });


  /* =======================================================
     MOBILE MENU
  ======================================================= */

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (nav.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });


  // Close mobile menu after clicking a link
  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");

      const icon = menuToggle.querySelector("i");

      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    });
  });


  /* =======================================================
     DARK / LIGHT MODE
  ======================================================= */

  const themeToggle = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("forge-theme");

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  themeToggle.addEventListener("click", () => {

    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {

      document.documentElement.removeAttribute("data-theme");

      localStorage.setItem("forge-theme", "light");

      themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    } else {

      document.documentElement.setAttribute("data-theme", "dark");

      localStorage.setItem("forge-theme", "dark");

      themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';
    }
  });


  /* =======================================================
     REVEAL ANIMATIONS
  ======================================================= */

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  /* =======================================================
     PRODUCT FILTER
  ======================================================= */

  const filterButtons =
    document.querySelectorAll(".filter-btn");

  const products =
    document.querySelectorAll(".product-card");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      products.forEach(product => {

        const category = product.dataset.category;

        if (filter === "all" || category === filter) {

          product.classList.remove("hide");

          requestAnimationFrame(() => {
            product.style.opacity = "1";
          });

        } else {

          product.classList.add("hide");
        }

      });

    });

  });


  /* =======================================================
     CONTACT FORM
  ======================================================= */

  const contactForm =
    document.getElementById("contactForm");

  const toast =
    document.getElementById("toast");

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
      document.getElementById("name").value.trim();

    const phone =
      document.getElementById("phone").value.trim();

    const email =
      document.getElementById("email").value.trim();

    const message =
      document.getElementById("message").value.trim();


    if (!name || !phone || !email || !message) {
      showToast("Please fill in all fields.");
      return;
    }


    const whatsappMessage =
      `Hi ForgeKitchen,%0A%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Email: ${encodeURIComponent(email)}%0A%0A` +
      `Requirement:%0A${encodeURIComponent(message)}`;


    const whatsappURL =
      `https://wa.me/918595460058?text=${whatsappMessage}`;


    showToast("Opening WhatsApp...");

    setTimeout(() => {
      window.open(whatsappURL, "_blank");
    }, 700);

    contactForm.reset();

  });


  /* =======================================================
     TOAST
  ======================================================= */

  function showToast(message) {

    toast.querySelector("span").textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);

  }


  /* =======================================================
     SMOOTH ANCHOR OFFSET
  ======================================================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

      const targetId = this.getAttribute("href");

      if (targetId === "#") {
        return;
      }

      const target =
        document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();

      const headerHeight =
        header.offsetHeight;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

    });

  });


  /* =======================================================
     IMAGE ERROR FALLBACK
  ======================================================= */

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.src =
        "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80";

    });

  });

});