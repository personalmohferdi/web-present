(function () {
  const slides = window.PresentationSlides;
  const notes = window.PresentationNotes;
  const presenters = window.PresentationPresenters;
  const surface = document.getElementById("slideSurface");
  const picker = document.getElementById("slidePicker");
  let currentIndex = 0;
  let enteringTimer;

  function twoDigits(number) {
    return String(number).padStart(2, "0");
  }

  function getPresenter(index) {
    return presenters.names[presenters.slideOwners[index]];
  }

  function renderSlide(index, animate) {
    currentIndex = Math.max(0, Math.min(slides.length - 1, index));
    const slide = slides[currentIndex];
    if (enteringTimer) {
      window.clearTimeout(enteringTimer);
    }

    surface.className = "slide-surface theme-" + slide.theme;
    surface.innerHTML = '<div class="slide-content">' + slide.body + '</div><div class="slide-eyebrow">' + slide.eyebrow + '</div><div class="slide-foot"><span>ITB SWADHARMA <i>·</i> INF1104</span><span>' + twoDigits(currentIndex + 1) + '</span></div>';
    if (animate) {
      surface.classList.add("is-entering");
      enteringTimer = window.setTimeout(function () {
        surface.classList.remove("is-entering");
      }, 360);
    }

    document.getElementById("headerTitle").textContent = slide.title;
    document.getElementById("currentNumber").textContent = twoDigits(currentIndex + 1);
    document.getElementById("totalNumber").textContent = twoDigits(slides.length);
    document.getElementById("progressFill").style.width = ((currentIndex + 1) / slides.length * 100) + "%";
    const progressTrack = document.querySelector(".progress-track");
    progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));
    progressTrack.setAttribute("aria-valuetext", "Slide " + (currentIndex + 1) + " dari " + slides.length);
    document.getElementById("previousButton").disabled = currentIndex === 0;
    document.getElementById("nextButton").disabled = currentIndex === slides.length - 1;
    document.getElementById("announcement").textContent = "Slide " + (currentIndex + 1) + " dari " + slides.length + ": " + slide.title;
    picker.value = String(currentIndex);

    const presenter = getPresenter(currentIndex);
    document.getElementById("activePresenter").textContent = presenter;
    document.getElementById("notesPresenter").textContent = presenter;
    document.getElementById("presenterName").textContent = presenter;
    document.getElementById("presenterArc").textContent = presenters.arcs[presenters.slideOwners[currentIndex]];
    document.getElementById("slideNotes").textContent = notes[currentIndex];
    document.getElementById("notesSlideTitle").textContent = slide.title;
    document.getElementById("notesSlideNumber").textContent = twoDigits(currentIndex + 1) + " / " + twoDigits(slides.length);
    const nextSlide = slides[Math.min(currentIndex + 1, slides.length - 1)];
    document.getElementById("nextSlideTitle").textContent = currentIndex === slides.length - 1 ? "Akhir presentasi" : nextSlide.title;

    if (window.PresentationGames) {
      window.PresentationGames.mount(surface);
    }
    if (window.PresentationQuiz) {
      window.PresentationQuiz.mount(surface);
    }
    document.title = slide.title + " — Pertemuan 12";
  }

  slides.forEach(function (slide, index) {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = twoDigits(index + 1) + " · " + slide.title;
    picker.appendChild(option);
  });

  document.getElementById("previousButton").addEventListener("click", function () {
    renderSlide(currentIndex - 1, true);
  });
  document.getElementById("nextButton").addEventListener("click", function () {
    renderSlide(currentIndex + 1, true);
  });
  picker.addEventListener("change", function () {
    renderSlide(Number(picker.value), true);
  });
  document.querySelector(".brand").addEventListener("click", function (event) {
    event.preventDefault();
    renderSlide(0, true);
  });

  document.getElementById("notesButton").addEventListener("click", function () {
    const panel = document.getElementById("notesPanel");
    panel.hidden = !panel.hidden;
    this.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) {
      document.getElementById("presenterPanel").hidden = true;
      document.getElementById("presenterButton").setAttribute("aria-expanded", "false");
    }
  });
  document.getElementById("closeNotes").addEventListener("click", function () {
    document.getElementById("notesPanel").hidden = true;
    document.getElementById("notesButton").setAttribute("aria-expanded", "false");
  });
  document.getElementById("presenterButton").addEventListener("click", function () {
    const panel = document.getElementById("presenterPanel");
    panel.hidden = !panel.hidden;
    this.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) {
      document.getElementById("notesPanel").hidden = true;
      document.getElementById("notesButton").setAttribute("aria-expanded", "false");
    }
  });
  document.getElementById("closePresenter").addEventListener("click", function () {
    document.getElementById("presenterPanel").hidden = true;
    document.getElementById("presenterButton").setAttribute("aria-expanded", "false");
  });
  document.getElementById("fullscreenButton").addEventListener("click", function () {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
  });
  document.addEventListener("fullscreenchange", function () {
    const button = document.getElementById("fullscreenButton");
    const isFullscreen = Boolean(document.fullscreenElement);
    document.getElementById("presentationApp").classList.toggle("is-fullscreen", isFullscreen);
    button.setAttribute("aria-label", isFullscreen ? "Keluar dari layar penuh" : "Masuk layar penuh");
    button.title = isFullscreen ? "Keluar dari layar penuh (F)" : "Layar penuh (F)";
  });
  document.addEventListener("keydown", function (event) {
    const target = event.target;
    const isTyping = target && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
    if (isTyping || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      renderSlide(currentIndex + 1, true);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      renderSlide(currentIndex - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      renderSlide(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      renderSlide(slides.length - 1, true);
    } else if (event.key.toLowerCase() === "n") {
      document.getElementById("notesButton").click();
    } else if (event.key.toLowerCase() === "p") {
      document.getElementById("presenterButton").click();
    } else if (event.key.toLowerCase() === "f") {
      document.getElementById("fullscreenButton").click();
    } else if (event.key === "Escape") {
      document.getElementById("notesPanel").hidden = true;
      document.getElementById("presenterPanel").hidden = true;
      document.getElementById("notesButton").setAttribute("aria-expanded", "false");
      document.getElementById("presenterButton").setAttribute("aria-expanded", "false");
    }
  });

  renderSlide(0, false);
}());
