(() => {
  const frames = [...document.querySelectorAll("[data-frame]")];
  const buttons = frames.map((frame) => frame.querySelector("[data-photo]"));
  const photos = buttons.map((button) => ({
    src: button.querySelector("img").getAttribute("src"),
    alt: button.querySelector("img").alt,
  }));
  const gallery = document.querySelector("#gallery");
  const more = document.querySelector(".gallery-more");
  const showAll = document.querySelector("#show-all");
  const status = document.querySelector("#gallery-status");
  const dialog = document.querySelector("#lightbox");
  const image = document.querySelector("#lightbox-img");
  const caption = document.querySelector("#lightbox-caption");
  const count = document.querySelector("#lightbox-count");
  let active = 0;
  let opener = null;
  let expanded = false;
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
  document.querySelector(".view-controls").hidden = false;
  const updateCollection = () => {
    frames.forEach((frame, index) => {
      frame.hidden = !expanded && index >= 12;
    });
    status.textContent = `${expanded ? photos.length : 12} of ${photos.length} photographs`;
    showAll.innerHTML = expanded
      ? "Show fewer photographs <span>−25</span>"
      : "See the full collection <span>+25</span>";
    showAll.setAttribute("aria-expanded", String(expanded));
  };
  more.hidden = false;
  showAll.setAttribute("aria-controls", "gallery");
  updateCollection();
  showAll.addEventListener("click", () => {
    expanded = !expanded;
    updateCollection();
    if (expanded) buttons[12].focus({ preventScroll: true });
    (expanded
      ? frames[12]
      : document.querySelector(".gallery-heading")
    ).scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  });
  document.querySelectorAll("[data-view]").forEach((button) =>
    button.addEventListener("click", () => {
      const contact = button.dataset.view === "contact";
      gallery.classList.toggle("contact-sheet", contact);
      document
        .querySelectorAll("[data-view]")
        .forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
    }),
  );
  const showPhoto = (index) => {
    active = (index + photos.length) % photos.length;
    image.src = photos[active].src;
    image.alt = photos[active].alt;
    caption.textContent = photos[active].alt;
    count.textContent = `${String(active + 1).padStart(2, "0")} / ${photos.length}`;
  };
  buttons.forEach((button, index) =>
    button.addEventListener("click", (event) => {
      event.preventDefault();
      opener = button;
      showPhoto(index);
      dialog.showModal();
      document.body.classList.add("modal-open");
      document.querySelector("#close-lightbox").focus();
    }),
  );
  document
    .querySelector("#close-lightbox")
    .addEventListener("click", () => dialog.close());
  document
    .querySelector("#prev-lightbox")
    .addEventListener("click", () => showPhoto(active - 1));
  document
    .querySelector("#next-lightbox")
    .addEventListener("click", () => showPhoto(active + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(active + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    image.removeAttribute("src");
    opener?.focus({ preventScroll: true });
  });
  let touchStart = null;
  image.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length === 1)
        touchStart = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        };
    },
    { passive: true },
  );
  image.addEventListener(
    "touchend",
    (event) => {
      if (!touchStart) return;
      const dx = event.changedTouches[0].clientX - touchStart.x;
      const dy = event.changedTouches[0].clientY - touchStart.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5)
        showPhoto(active + (dx < 0 ? 1 : -1));
      touchStart = null;
    },
    { passive: true },
  );
})();
