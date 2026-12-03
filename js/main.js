// Keep the mobile menu keyboard-accessible and dismiss it after navigation.
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menu.classList.toggle("is-open", !isExpanded);
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
  });
});

// Show a helpful caption if a project screenshot is missing or cannot load.
document.querySelectorAll(".project-shot").forEach((image) => {
  const showImage = () => {
    image.classList.add("is-loaded");
    image.nextElementSibling.hidden = true;
  };
  const showFallback = () => {
    image.classList.remove("is-loaded");
    image.nextElementSibling.hidden = false;
  };

  image.addEventListener("load", showImage);
  image.addEventListener("error", showFallback);
  if (image.complete) {
    image.naturalWidth > 0 ? showImage() : showFallback();
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
