/* =========================================================
   1. WELCOME SCREEN → ENTER
   ========================================================= */

function initWelcomeScreen() {
  const welcome = document.getElementById("welcome");
  const enterBtn = document.getElementById("enterBtn");
  const mainSite = document.getElementById("mainSite");
  const music = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");

  enterBtn.addEventListener("click", () => {
    welcome.classList.add("is-hidden");
    mainSite.removeAttribute("aria-hidden");
    mainSite.classList.add("is-visible");
    document.body.style.overflow = "auto";

    // Move focus into the main site
    mainSite.setAttribute("tabindex", "-1");
    mainSite.focus();

    // Start music after the user's click
    music.volume = 0.35;

    music.play()
      .then(() => {
        musicToggle.classList.add("is-playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute(
          "aria-label",
          "Pause background music"
        );
      })
      .catch(() => {
        // Music could not start.
        // The user can start it manually with the music button.
      });
  });
}


/* =========================================================
   2. MUSIC TOGGLE
   ========================================================= */

function initMusicToggle() {
  const music = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");

  musicToggle.addEventListener("click", () => {
    const isPlaying =
      musicToggle.classList.contains("is-playing");

    if (isPlaying) {
      music.pause();

      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.setAttribute(
        "aria-label",
        "Play background music"
      );

    } else {
      music.volume = 0.35;

      music.play()
        .then(() => {
          musicToggle.classList.add("is-playing");
          musicToggle.setAttribute("aria-pressed", "true");
          musicToggle.setAttribute(
            "aria-label",
            "Pause background music"
          );
        })
        .catch(() => {
          // Music could not start.
        });
    }
  });
}


/* =========================================================
   3. SCROLL REVEAL
   ========================================================= */

function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealEls.forEach((el) => {
    observer.observe(el);
  });
}


/* =========================================================
   4. HER LITTLE THINGS — TAB SWITCHER
   ========================================================= */

function initThingsTabs() {
  const tabs = document.querySelectorAll(".things__tab");
  const panels = document.querySelectorAll(".things__panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {

      const category = tab.dataset.category;

      // Remove active state from all tabs
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });

      // Activate clicked tab
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      // Show matching panel
      panels.forEach((panel) => {
        panel.classList.toggle(
          "is-active",
          panel.dataset.panel === category
        );
      });

    });
  });
}


/* =========================================================
   5. HER LITTLE THINGS — SAVE / LOAD ANSWERS
   ========================================================= */

function initThingsEditable() {
  const panels = document.querySelectorAll(".things__panel");

  const STORAGE_PREFIX = "muna-things-";

  panels.forEach((panel) => {

    const key =
      STORAGE_PREFIX + panel.dataset.panel;

    // Load saved content
    const saved = localStorage.getItem(key);

    if (saved) {
      panel.textContent = saved;
    }

    // Save content when user clicks away
    panel.addEventListener("blur", () => {

      const text = panel.textContent.trim();

      if (text) {
        localStorage.setItem(key, text);
      } else {
        localStorage.removeItem(key);
      }

    });

  });
}


/* =========================================================
   6. GALLERY LIGHTBOX
   ========================================================= */

function initLightbox() {

  const lightbox =
    document.getElementById("lightbox");

  const lightboxImage =
    document.getElementById("lightboxImage");

  const closeBtn =
    document.getElementById("lightboxClose");

  const galleryButtons =
    document.querySelectorAll(
      ".gallery__item[data-full]"
    );


  function openLightbox(src, alt) {

    lightboxImage.src = src;
    lightboxImage.alt = alt;

    lightbox.hidden = false;
  }


  function closeLightbox() {

    lightbox.hidden = true;
    lightboxImage.src = "";
  }


  galleryButtons.forEach((btn) => {

    btn.addEventListener("click", () => {

      const img = btn.querySelector("img");

      openLightbox(
        btn.dataset.full,
        img ? img.alt : ""
      );

    });

  });


  closeBtn.addEventListener(
    "click",
    closeLightbox
  );


  lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
      closeLightbox();
    }

  });


  document.addEventListener("keydown", (e) => {

    if (
      e.key === "Escape" &&
      !lightbox.hidden
    ) {
      closeLightbox();
    }

  });

}


/* =========================================================
   7. FOR YOUR HARD DAYS — CLICK TO REVEAL
   ========================================================= */

function initHardDays() {

  const trigger =
    document.getElementById("hardDaysBtn");

  const message =
    document.getElementById("hardDaysMessage");


  trigger.addEventListener("click", () => {

    const isOpen =
      trigger.getAttribute("aria-expanded") === "true";


    trigger.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );


    message.hidden = isOpen;

  });

}


/* =========================================================
   8. HIDDEN EASTER EGG
   ========================================================= */

function initEasterEgg() {

  const trigger =
    document.getElementById("eggTrigger");

  const modal =
    document.getElementById("eggModal");

  const closeBtn =
    document.getElementById("eggClose");


  trigger.addEventListener("click", () => {

    modal.hidden = false;

  });


  closeBtn.addEventListener("click", () => {

    modal.hidden = true;

  });


  modal.addEventListener("click", (e) => {

    if (e.target === modal) {
      modal.hidden = true;
    }

  });


  document.addEventListener("keydown", (e) => {

    if (
      e.key === "Escape" &&
      !modal.hidden
    ) {
      modal.hidden = true;
    }

  });

}


/* =========================================================
   9. INITIALIZE EVERYTHING
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  initWelcomeScreen();

  initMusicToggle();

  initScrollReveal();

  initThingsTabs();

  initThingsEditable();

  initLightbox();

  initHardDays();

  initEasterEgg();

});