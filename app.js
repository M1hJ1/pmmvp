(() => {
  const pageByFile = {
    "project_room_home_linked.html": "home",
    "project_room_kick_linked.html": "kick",
    "project_room_meet_linked.html": "meet",
    "project_room_log_linked.html": "log",
    "project_room_report_linked.html": "report"
  };

  function currentFile() {
    const file = window.location.pathname.split("/").pop();
    return file || "project_room_home_linked.html";
  }

  function setActiveNavigation() {
    const file = currentFile();
    const page = document.body.dataset.page || pageByFile[file];

    document.querySelectorAll(".rail-item, .nav a, .nav button").forEach(item => {
      const href = item.getAttribute("href") || "";
      const isActive = href.endsWith(file) || item.classList.contains("active") && page;
      item.classList.toggle("active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }

  function navigateTo(target) {
    if (!target) return;
    window.location.href = target;
  }

  function bindNavigationButtons() {
    document.addEventListener("click", event => {
      const trigger = event.target.closest("[data-nav]");
      if (!trigger) return;
      event.preventDefault();
      navigateTo(trigger.dataset.nav);
    });
  }

  function bindKeyboardClose() {
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const openModal = document.querySelector(".modal-backdrop.active");
      if (openModal) openModal.classList.remove("active");
    });
  }

  function markReady() {
    document.documentElement.classList.add("project-room-ready");
  }

  window.ProjectRoom = {
    navigateTo
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setActiveNavigation();
      bindNavigationButtons();
      bindKeyboardClose();
      markReady();
    });
  } else {
    setActiveNavigation();
    bindNavigationButtons();
    bindKeyboardClose();
    markReady();
  }
})();
