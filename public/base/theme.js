document.addEventListener("DOMContentLoaded", () => {
  const heroFrame = document.querySelector("[data-hero-frame]");
  const heroThumbs = Array.from(document.querySelectorAll("[data-hero-thumb]"));

  if (heroFrame && heroThumbs.length) {
    heroThumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const src = thumb.getAttribute("data-hero-thumb");
        const alt = thumb.getAttribute("data-hero-alt") || "";
        if (!src) {
          return;
        }
        heroFrame.setAttribute("src", src);
        heroFrame.setAttribute("alt", alt);
      });
    });
  }
});
