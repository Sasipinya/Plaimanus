document.addEventListener("DOMContentLoaded", () => {
  // ===== LANG DROPDOWN =====
  const langDropdown = document.querySelector(".lang-dropdown");
  const langMenu = document.querySelector(".lang-menu");

  if (langDropdown && langMenu) {
    langDropdown.addEventListener("mouseenter", () => {
      const rect = langDropdown.getBoundingClientRect();
      langMenu.style.top = rect.bottom + "px";
      langMenu.style.left = rect.left + "px";
      langMenu.style.display = "block";
    });

    langDropdown.addEventListener("mouseleave", () => {
      langMenu.style.display = "none";
    });
  }

  // ===== FAQ TABS =====
  document.querySelectorAll(".faq-tab").forEach((tab) => {
    tab.addEventListener("click", function () {
      document
        .querySelectorAll(".faq-tab")
        .forEach((t) => t.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // ===== FAQ ACCORDION =====
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", function () {
      const item = this.closest(".faq-item");
      const isActive = item.classList.contains("active");
      const icon = this.querySelector("i");

      // ปิดทุกอัน
      document.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("active");
        i.querySelector("i").className = "fa-solid fa-chevron-down";
      });

      // ถ้ายังไม่ active → เปิด
      if (!isActive) {
        item.classList.add("active");
        icon.className = "fa-solid fa-chevron-up";
      }
    });
  });

  // ===== COLLECTION HOVER VIDEO =====
  document.querySelectorAll(".collection-item").forEach((item) => {
    const video = item.querySelector(".collection-video");
    if (!video) return;

    item.addEventListener("mouseenter", () => {
      video.currentTime = 0;
      video.play();
    });

    item.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0;
    });
  });

  // ===== NAVBAR MENU HOVER =====
  document.querySelectorAll(".navbar__menu a").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.animate(
        [
          { transform: "translateY(0) scale(1)", fontSize: "12px" },
          { transform: "translateY(-4px) scale(1.2)", fontSize: "14px" },
        ],
        {
          duration: 200,
          fill: "forwards",
          easing: "ease-out",
        },
      );
    });

    link.addEventListener("mouseleave", () => {
      link.animate(
        [
          { transform: "translateY(-4px) scale(1.2)", fontSize: "14px" },
          { transform: "translateY(0) scale(1)", fontSize: "12px" },
        ],
        {
          duration: 200,
          fill: "forwards",
          easing: "ease-in",
        },
      );
    });
  });
  
});
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('active');
}
