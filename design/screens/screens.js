// GeoLens MVP screens: the menu button and the "Save this story" button. A few lines, no libraries.
(() => {
  // ---- Menu (every screen)
  const menuButton = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");
  if (menuButton && links) {
    const setMenu = (open) => {
      menuButton.setAttribute("aria-expanded", String(open));
      links.classList.toggle("is-open", open);
    };
    menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
    document.querySelector(".nav").addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  // ---- Save this story (Sources screen): stored on this device only
  const saveButton = document.getElementById("save-story");
  const status = document.getElementById("save-status");
  if (saveButton && status) {
    const show = (icon, text) => {
      status.textContent = "";
      const mark = document.createElement("span");
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = icon + " ";
      status.append(mark, text);
    };
    saveButton.addEventListener("click", () => {
      try {
        localStorage.setItem("geolens-saved-story", "russia-ukraine-war");
        show("✓", "Saved on this device");
      } catch {
        show("⚠︎", "We couldn't save this on your device. Please try again.");
      }
    });
  }
})();
