(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  var baseTitle = "Libertador y Meglion";
  var pageTitles = {
    inicio: baseTitle,
    grupo: "El grupo · Libertador y Meglion",
    integrantes: "Integrantes · Libertador y Meglion",
    estadisticas: "Estadísticas · Libertador y Meglion",
    visitas: "Visitas · Libertador y Meglion",
    salidas: "Salidas · Libertador y Meglion",
    "salidas-recientes": "Salidas recientes · Libertador y Meglion",
    recorridos: "Recorridos · Libertador y Meglion",
    galeria: "Galería de fotos · Libertador y Meglion",
    cronicas: "Crónicas · Libertador y Meglion",
    contacto: "Contacto · Libertador y Meglion"
  };

  function pageIdFromHash(hash) {
    var id = String(hash || "").replace(/^#/, "") || "inicio";
    if (document.querySelector('.page-panel[data-page="' + id + '"]')) return id;
    return "inicio";
  }

  function showPage(hash, push) {
    var raw = String(hash || "").replace(/^#/, "") || "inicio";
    var id = pageIdFromHash(hash);
    var panel = document.querySelector('.page-panel[data-page="' + id + '"]');
    if (!panel) return;
    document.querySelectorAll(".page-panel.is-active").forEach(function (el) {
      el.classList.remove("is-active");
    });
    panel.classList.add("is-active");
    document.title = pageTitles[id] || baseTitle;
    var shown = "#" + (raw === id ? id : raw);
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var href = link.getAttribute("href") || "";
      if (href === shown || href === "#" + id) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (push && location.hash !== "#" + id) {
      history.pushState({ page: id }, "", "#" + id);
    }
    window.scrollTo(0, 0);
  }

  function closeSubmenus(except) {
    if (!nav) return;
    nav.querySelectorAll(".has-submenu.is-open").forEach(function (item) {
      if (except && item === except) return;
      item.classList.remove("is-open");
      var btn = item.querySelector(".nav-submenu-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function closeMenu() {
    if (nav) nav.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    closeSubmenus();
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (href === "#") return;
    event.preventDefault();
    showPage(href, true);
    closeMenu();
  });

  window.addEventListener("popstate", function () {
    showPage(location.hash || "#inicio", false);
  });

  window.addEventListener("hashchange", function () {
    showPage(location.hash || "#inicio", false);
  });

  showPage(location.hash || "#inicio", false);

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) closeSubmenus();
    });

    nav.querySelectorAll(".nav-submenu-toggle").forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        var item = btn.closest(".has-submenu");
        if (!item) return;
        var willOpen = !item.classList.contains("is-open");
        closeSubmenus(willOpen ? item : null);
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  function countPhotos() {
    var n = document.querySelectorAll("#galeria .gallery-photo, #galeria .photo-slot.is-filled").length;
    document.querySelectorAll("[data-fotos-count]").forEach(function (el) {
      el.textContent = String(n);
    });
  }

  document.querySelectorAll(".photo-slot").forEach(function (slot) {
    var input = slot.querySelector('input[type="file"]');
    var img = slot.querySelector("img");
    if (!input || !img) return;

    function showFile(file) {
      if (!file || !/^image\//.test(file.type)) return;
      var url = URL.createObjectURL(file);
      if (img.dataset.objectUrl) URL.revokeObjectURL(img.dataset.objectUrl);
      img.dataset.objectUrl = url;
      img.src = url;
      img.alt = file.name;
      slot.classList.add("is-filled");
      countPhotos();
    }

    input.addEventListener("change", function () {
      showFile(input.files && input.files[0]);
    });

    ["dragenter", "dragover"].forEach(function (type) {
      slot.addEventListener(type, function (event) {
        event.preventDefault();
        slot.classList.add("is-dragover");
      });
    });

    ["dragleave", "drop"].forEach(function (type) {
      slot.addEventListener(type, function (event) {
        event.preventDefault();
        slot.classList.remove("is-dragover");
      });
    });

    slot.addEventListener("drop", function (event) {
      var file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      showFile(file);
    });
  });

  countPhotos();
})();
