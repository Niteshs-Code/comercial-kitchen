document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================
     QUANTITY
  ===================================================== */

  let quantity = 1;

  const quantityElement =
    document.getElementById("quantity");

  const increaseBtn =
    document.getElementById("increaseQty");

  const decreaseBtn =
    document.getElementById("decreaseQty");


  increaseBtn.addEventListener("click", () => {

    quantity++;

    quantityElement.textContent = quantity;

  });


  decreaseBtn.addEventListener("click", () => {

    if (quantity > 1) {

      quantity--;

      quantityElement.textContent = quantity;

    }

  });


  /* =====================================================
     PRODUCT OPTIONS
  ===================================================== */

  const optionButtons =
    document.querySelectorAll(".option-btn");


  optionButtons.forEach(button => {

    button.addEventListener("click", () => {

      optionButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

    });

  });


  /* =====================================================
     IMAGE GALLERY
  ===================================================== */

  const mainImage =
    document.getElementById("mainProductImage");

  const thumbnails =
    document.querySelectorAll(".thumbnail");


  thumbnails.forEach(thumbnail => {

    thumbnail.addEventListener("click", () => {

      const newImage =
        thumbnail.dataset.image;

      mainImage.style.opacity = "0";


      setTimeout(() => {

        mainImage.src = newImage;

        mainImage.style.opacity = "1";

      }, 180);


      thumbnails.forEach(item => {
        item.classList.remove("active");
      });

      thumbnail.classList.add("active");

    });

  });


  /* =====================================================
     TABS
  ===================================================== */

  const tabButtons =
    document.querySelectorAll(".tab-btn");

  const tabContents =
    document.querySelectorAll(".tab-content");


  tabButtons.forEach(button => {

    button.addEventListener("click", () => {

      const target =
        button.dataset.tab;


      tabButtons.forEach(btn => {
        btn.classList.remove("active");
      });


      tabContents.forEach(content => {
        content.classList.remove("active");
      });


      button.classList.add("active");


      document
        .getElementById(target)
        .classList.add("active");

    });

  });


  /* =====================================================
     ADD TO CART
  ===================================================== */

  const addCart =
    document.getElementById("addCart");


  addCart.addEventListener("click", () => {

    addCart.innerHTML =
      '<i class="fa-solid fa-check"></i> Added To Cart';

    addCart.style.background =
      "#20a957";

    setTimeout(() => {

      addCart.innerHTML =
        '<i class="fa-solid fa-cart-shopping"></i> Add To Cart';

      addCart.style.background = "";

    }, 2200);

  });


  /* =====================================================
     BUY NOW
  ===================================================== */

  const buyNow =
    document.getElementById("buyNow");


  buyNow.addEventListener("click", () => {

    const message =
      `Hi ForgeKitchen,%0A%0A` +
      `I want to buy the Commercial Gas Range.%0A` +
      `Quantity: ${quantity}%0A%0A` +
      `Please share payment and delivery details.`;


    window.open(
      `https://wa.me/918595460058?text=${message}`,
      "_blank"
    );

  });


  /* =====================================================
     IMAGE LIGHTBOX
  ===================================================== */

  const zoomBtn =
    document.getElementById("zoomBtn");

  const lightbox =
    document.getElementById("imageLightbox");

  const lightboxImage =
    document.getElementById("lightboxImage");

  const closeLightbox =
    document.getElementById("closeLightbox");


  zoomBtn.addEventListener("click", () => {

    lightboxImage.src = mainImage.src;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

  });


  closeLightbox.addEventListener("click", closeImage);


  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
      closeImage();
    }

  });


  function closeImage() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

  }


  /* =====================================================
     ESC CLOSE
  ===================================================== */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeImage();
    }

  });


  /* =====================================================
     REVEAL ANIMATION
  ===================================================== */

  const reveals =
    document.querySelectorAll(".reveal");


  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: .12
      }
    );


  reveals.forEach(element => {
    observer.observe(element);
  });


  /* =====================================================
     THEME SYNC
  ===================================================== */

  const themeToggle =
    document.getElementById("themeToggle");


  const savedTheme =
    localStorage.getItem("forge-theme");


  if (savedTheme === "dark") {

    document.documentElement
      .setAttribute("data-theme", "dark");

    themeToggle.innerHTML =
      '<i class="fa-solid fa-sun"></i>';

  }


  themeToggle.addEventListener("click", () => {

    const isDark =
      document.documentElement
        .getAttribute("data-theme") === "dark";


    if (isDark) {

      document.documentElement
        .removeAttribute("data-theme");

      localStorage.setItem(
        "forge-theme",
        "light"
      );

      themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    } else {

      document.documentElement
        .setAttribute("data-theme", "dark");

      localStorage.setItem(
        "forge-theme",
        "dark"
      );

      themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

  });

});