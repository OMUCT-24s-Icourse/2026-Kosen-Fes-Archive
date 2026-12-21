"use strict";

// 基本のリンクと本文は、JavaScriptが無効でも利用できます。
document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
if (menuToggle && siteNav) {
  menuToggle.hidden = false;
  const setMenu = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "閉じる" : "メニュー";
    siteNav.classList.toggle("is-open", open);
  };
  menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.matchMedia("(max-width: 700px)").addEventListener("change", () => setMenu(false));
}

const controlSwitch = document.querySelector(".control-switch");
const controlPanels = document.querySelectorAll("[data-control-panel]");
if (controlSwitch && controlPanels.length) {
  const showControls = () => {
    const selection = controlSwitch.querySelector("input:checked");
    if (!selection) return;
    controlPanels.forEach((panel) => { panel.hidden = panel.dataset.controlPanel !== selection.value; });
  };
  controlSwitch.hidden = false;
  controlSwitch.addEventListener("change", showControls);
  showControls();
}

const galleryDialog = document.querySelector("#gallery-dialog");
const galleryLinks = Array.from(document.querySelectorAll("[data-gallery]"));
if (galleryDialog && typeof galleryDialog.showModal === "function" && galleryLinks.length) {
  const fullImage = galleryDialog.querySelector("#gallery-full");
  const caption = galleryDialog.querySelector("#gallery-caption");
  const counter = galleryDialog.querySelector("#gallery-counter");
  let currentIndex = 0;
  let openingLink;
  const showImage = (index) => {
    currentIndex = (index + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[currentIndex];
    fullImage.src = link.href;
    fullImage.alt = link.querySelector("img").alt;
    caption.textContent = link.dataset.caption;
    counter.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
  };
  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      // 別タブで開く操作はブラウザの標準動作を維持します。
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      openingLink = link;
      showImage(index);
      galleryDialog.showModal();
      document.body.classList.add("modal-open");
    });
  });
  galleryDialog.querySelector("[data-gallery-previous]").addEventListener("click", () => showImage(currentIndex - 1));
  galleryDialog.querySelector("[data-gallery-next]").addEventListener("click", () => showImage(currentIndex + 1));
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showImage(currentIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  galleryDialog.addEventListener("click", (event) => {
    if (event.target !== galleryDialog) return;
    const box = galleryDialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) galleryDialog.close();
  });
  galleryDialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    openingLink?.focus({ preventScroll: true });
  });
}
