(() => {
  const gallery = document.querySelector(".agency-office-gallery");
  const launchButton = document.querySelector(".agency-tour-launch");
  if (!gallery || !launchButton) return;

  const photos = Array.from(gallery.querySelectorAll("figure img"));
  if (photos.length === 0) return;

  const isEnglish = document.documentElement.lang === "en";
  const labels = isEnglish
    ? {
        title: "Guided agency tour",
        close: "Close tour",
        previous: "Previous photo",
        next: "Next photo",
        photo: "Photo",
        openPhoto: "Open photo",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        resetView: "Reset view",
      }
    : {
        title: "Visite guidée de l’agence",
        close: "Fermer la visite",
        previous: "Photo précédente",
        next: "Photo suivante",
        photo: "Photo",
        openPhoto: "Ouvrir la photo",
        zoomIn: "Zoom avant",
        zoomOut: "Zoom arrière",
        resetView: "Réinitialiser la vue",
      };

  const dialog = document.createElement("dialog");
  dialog.className = "agency-tour";
  dialog.setAttribute("aria-label", labels.title);
  dialog.innerHTML = `
    <div class="agency-tour-header">
      <h3>${labels.title}</h3>
      <span class="agency-tour-count" aria-live="polite"></span>
      <button class="agency-tour-close" type="button" aria-label="${labels.close}">&times;</button>
    </div>
    <div class="agency-tour-stage">
      <img class="agency-tour-image" alt="" />
      <button class="agency-tour-nav agency-tour-nav-prev" type="button" aria-label="${labels.previous}">&lsaquo;</button>
      <button class="agency-tour-nav agency-tour-nav-next" type="button" aria-label="${labels.next}">&rsaquo;</button>
      <div class="agency-tour-controls" aria-label="${labels.resetView}">
        <button class="agency-tour-control agency-tour-zoom-out" type="button" aria-label="${labels.zoomOut}">&minus;</button>
        <button class="agency-tour-control agency-tour-reset" type="button" aria-label="${labels.resetView}">&#8634;</button>
        <button class="agency-tour-control agency-tour-zoom-in" type="button" aria-label="${labels.zoomIn}">&#43;</button>
      </div>
    </div>
    <div class="agency-tour-footer">
      <p class="agency-tour-caption"></p>
    </div>`;
  document.body.appendChild(dialog);

  const image = dialog.querySelector(".agency-tour-image");
  const caption = dialog.querySelector(".agency-tour-caption");
  const counter = dialog.querySelector(".agency-tour-count");
  const previousButton = dialog.querySelector(".agency-tour-nav-prev");
  const nextButton = dialog.querySelector(".agency-tour-nav-next");
  const stage = dialog.querySelector(".agency-tour-stage");
  const zoomInButton = dialog.querySelector(".agency-tour-zoom-in");
  const zoomOutButton = dialog.querySelector(".agency-tour-zoom-out");
  const resetButton = dialog.querySelector(".agency-tour-reset");
  let currentIndex = 0;
  let returnFocusTo = launchButton;
  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragTranslateX = 0;
  let dragTranslateY = 0;
  const pointers = new Map();
  let pinchDistance = 0;
  let pinchScale = 1;

  const clampPan = () => {
    const stageRect = stage.getBoundingClientRect();
    const maxX = Math.max(0, ((stageRect.width * scale) - stageRect.width) / 2);
    const maxY = Math.max(0, ((stageRect.height * scale) - stageRect.height) / 2);
    translateX = Math.min(maxX, Math.max(-maxX, translateX));
    translateY = Math.min(maxY, Math.max(-maxY, translateY));
  };

  const applyView = () => {
    clampPan();
    image.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
    zoomOutButton.disabled = scale <= 1;
  };

  const resetView = () => {
    scale = 1;
    translateX = 0;
    translateY = 0;
    applyView();
  };

  const setZoom = (nextScale) => {
    scale = Math.min(4, Math.max(1, nextScale));
    if (scale === 1) {
      translateX = 0;
      translateY = 0;
    }
    applyView();
  };

  const showPhoto = (index) => {
    currentIndex = index;
    const photo = photos[currentIndex];
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    caption.textContent = photo.alt;
    counter.textContent = `${labels.photo} ${currentIndex + 1} / ${photos.length}`;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === photos.length - 1;
    resetView();
  };

  const openTour = (index, trigger) => {
    returnFocusTo = trigger;
    showPhoto(index);
    dialog.showModal();
    dialog.querySelector(".agency-tour-close").focus();
  };

  photos.forEach((photo, index) => {
    const figure = photo.closest("figure");
    figure.tabIndex = 0;
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", `${labels.openPhoto}: ${photo.alt}`);
    figure.addEventListener("click", () => openTour(index, figure));
    figure.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openTour(index, figure);
      }
    });
  });

  launchButton.addEventListener("click", () => openTour(0, launchButton));
  dialog.querySelector(".agency-tour-close").addEventListener("click", () => dialog.close());
  previousButton.addEventListener("click", () => showPhoto(currentIndex - 1));
  nextButton.addEventListener("click", () => showPhoto(currentIndex + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => returnFocusTo.focus());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
    if (!event.target.closest(".agency-tour-controls") && event.key === "ArrowLeft" && currentIndex > 0) showPhoto(currentIndex - 1);
    if (!event.target.closest(".agency-tour-controls") && event.key === "ArrowRight" && currentIndex < photos.length - 1) {
      showPhoto(currentIndex + 1);
    }
  });

  zoomInButton.addEventListener("click", () => setZoom(scale + 0.5));
  zoomOutButton.addEventListener("click", () => setZoom(scale - 0.5));
  resetButton.addEventListener("click", resetView);

  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    setZoom(scale + (event.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stage.setPointerCapture(event.pointerId);

    if (pointers.size === 1) {
      isDragging = true;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragTranslateX = translateX;
      dragTranslateY = translateY;
    } else if (pointers.size === 2) {
      const values = Array.from(pointers.values());
      pinchDistance = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
      pinchScale = scale;
    }
  });

  stage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
      const values = Array.from(pointers.values());
      const distance = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
      if (pinchDistance > 0) setZoom(pinchScale * (distance / pinchDistance));
      return;
    }

    if (isDragging && scale > 1) {
      translateX = dragTranslateX + event.clientX - dragStartX;
      translateY = dragTranslateY + event.clientY - dragStartY;
      applyView();
    }
  });

  const endPointer = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size === 0) isDragging = false;
  };
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);
})();
