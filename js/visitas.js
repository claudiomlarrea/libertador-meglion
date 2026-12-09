(function () {
  var STORAGE = "lm-visita-sesion";
  var URL = "https://abacus.jasoncameron.dev/hit/libertador-meglion/pagina";

  function formatCount(n) {
    try {
      return Number(n).toLocaleString("es-AR");
    } catch (error) {
      return String(n);
    }
  }

  function paint(n) {
    var text = formatCount(n);
    document.querySelectorAll("[data-visitas]").forEach(function (el) {
      el.textContent = text;
    });
    var widget = document.getElementById("visitantes-widget");
    if (widget) {
      widget.hidden = false;
      widget.innerHTML = "Visitas a la página: <strong>" + text + "</strong>";
    }
    var status = document.getElementById("visitas-status");
    if (status) status.textContent = "";
  }

  function fail() {
    var widget = document.getElementById("visitantes-widget");
    if (widget) {
      widget.hidden = false;
      widget.textContent = "Visitas a la página: no disponibles ahora";
    }
    var status = document.getElementById("visitas-status");
    if (status) {
      status.textContent = "No se pudo leer el contador. Se reintenta al volver a entrar.";
    }
  }

  function remember(n) {
    try {
      sessionStorage.setItem(STORAGE, String(n));
    } catch (error) {}
    paint(n);
  }

  var saved = null;
  try {
    saved = sessionStorage.getItem(STORAGE);
  } catch (error) {}

  if (saved !== null && isFinite(Number(saved))) {
    paint(Number(saved));
    return;
  }

  fetch(URL)
    .then(function (response) {
      if (!response.ok) throw new Error("network");
      return response.json();
    })
    .then(function (data) {
      var n = Number(data && data.value);
      if (!isFinite(n)) throw new Error("value");
      remember(n);
    })
    .catch(fail);
})();
