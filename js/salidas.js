(function () {
  var data = window.SALIDAS_GARMIN;
  if (!data || !data.actividades) return;

  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  function fmtNum(n, dec) {
    var neg = Number(n) < 0;
    var fixed = Math.abs(Number(n)).toFixed(dec);
    var parts = fixed.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    var out = dec > 0 ? parts[0] + "," + parts[1] : parts[0];
    return neg ? "-" + out : out;
  }

  function parseDate(iso) {
    var p = String(iso).split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function fmtFecha(iso) {
    var d = parseDate(iso);
    return d.getDate() + " " + MESES[d.getMonth()] + " " + d.getFullYear();
  }

  function parseTiempo(t) {
    if (!t) return 0;
    var p = String(t).split(":").map(Number);
    return (p[0] || 0) * 3600 + (p[1] || 0) * 60 + (p[2] || 0);
  }

  function fmtTiempo(sec) {
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function pad(n) {
      return (n < 10 ? "0" : "") + n;
    }
    return h + ":" + pad(m) + ":" + pad(s);
  }

  function isoDate(d) {
    function pad(n) {
      return (n < 10 ? "0" : "") + n;
    }
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function weekMonday(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var day = x.getDay();
    var diff = day === 0 ? -6 : 1 - day;
    x.setDate(x.getDate() + diff);
    return x;
  }

  function rangeLabel(a, b) {
    if (a.getMonth() === b.getMonth()) {
      return a.getDate() + "–" + b.getDate() + " " + MESES[a.getMonth()];
    }
    return a.getDate() + " " + MESES[a.getMonth()] + "–" + b.getDate() + " " + MESES[b.getMonth()];
  }

  var acts = data.actividades.slice().sort(function (a, b) {
    if (a.fecha === b.fecha) return 0;
    return a.fecha < b.fecha ? 1 : -1;
  });

  var periodoDesde = parseDate(data.desde);
  var periodoHasta = parseDate(data.hasta);
  var weeksMap = {};
  var km = 0;
  var kcalC = 0;
  var elev = 0;
  var tiempo = 0;
  var kcalF = 0;
  var nBici = 0;
  var nFuerza = 0;

  data.actividades.forEach(function (a) {
    var d = parseDate(a.fecha);
    var mon = weekMonday(d);
    var key = isoDate(mon);
    if (!weeksMap[key]) {
      var sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
      weeksMap[key] = {
        desde: mon < periodoDesde ? periodoDesde : mon,
        hasta: sun > periodoHasta ? periodoHasta : sun,
        n: 0,
        km: 0,
        kcal: 0
      };
    }
    var w = weeksMap[key];
    w.kcal += Number(a.kcal) || 0;
    if (a.tipo === "fuerza") {
      nFuerza += 1;
      kcalF += Number(a.kcal) || 0;
    } else {
      nBici += 1;
      km += Number(a.km) || 0;
      kcalC += Number(a.kcal) || 0;
      elev += Number(a.desnivel) || 0;
      tiempo += parseTiempo(a.tiempo);
      w.n += 1;
      w.km += Number(a.km) || 0;
    }
  });

  var weeks = Object.keys(weeksMap)
    .sort()
    .map(function (k) {
      return weeksMap[k];
    });
  var maxKm = weeks.reduce(function (m, w) {
    return Math.max(m, w.km);
  }, 0) || 1;

  var tbody = document.getElementById("salidas-tbody");
  if (tbody) {
    tbody.innerHTML = acts
      .map(function (a) {
        var fuerza = a.tipo === "fuerza";
        return (
          "<tr class=\"" +
          (fuerza ? "tipo-fuerza" : "tipo-ciclismo") +
          "\">" +
          "<td>" +
          fmtFecha(a.fecha) +
          "</td>" +
          "<td><span class=\"tipo-pill" +
          (fuerza ? "" : " tipo-pill--bici") +
          "\">" +
          (fuerza ? "Fuerza" : "Ciclismo") +
          "</span></td>" +
          "<td>" +
          (fuerza ? "—" : fmtNum(a.km, 2)) +
          "</td>" +
          "<td>" +
          (fuerza ? "—" : a.tiempo) +
          "</td>" +
          "<td>" +
          (fuerza ? "—" : fmtNum(a.desnivel, 0)) +
          "</td>" +
          "<td>" +
          (fuerza ? "—" : fmtNum(a.velocidad, 1)) +
          "</td>" +
          "<td>" +
          fmtNum(a.kcal, 0) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  setText("stat-periodo", data.etiqueta || "");
  setText("stat-salidas", String(nBici));
  setText("stat-km", fmtNum(km, 2));
  setText("stat-kcal", fmtNum(kcalC + kcalF, 0));
  setText("stat-tiempo", fmtTiempo(tiempo));
  setText("stat-desnivel", fmtNum(elev, 0));
  setText("stat-kcal-bici", fmtNum(kcalC, 0));
  setText("stat-kcal-fuerza", fmtNum(kcalF, 0));
  setText("stat-fuerza-n", String(nFuerza));
  setText("salidas-count-label", String(nBici) + " en bici · " + String(nFuerza) + " de fuerza");

  document.querySelectorAll("[data-salidas-count]").forEach(function (el) {
    el.textContent = String(nBici);
  });

  var weeksBody = document.getElementById("semanas-tbody");
  if (weeksBody) {
    weeksBody.innerHTML = weeks
      .map(function (w) {
        return (
          "<tr><td>" +
          rangeLabel(w.desde, w.hasta) +
          "</td><td>" +
          w.n +
          "</td><td>" +
          fmtNum(w.km, 2) +
          "</td><td>" +
          fmtNum(w.kcal, 0) +
          "</td></tr>"
        );
      })
      .join("");
  }

  drawKcalPie(kcalC, kcalF);

  var chart = document.getElementById("semanas-chart");
  if (chart) {
    chart.innerHTML = weeks
      .map(function (w) {
        var pct = (w.km / maxKm) * 100;
        return (
          "<div class=\"week-bar\">" +
          "<span class=\"week-bar-label\">" +
          rangeLabel(w.desde, w.hasta) +
          "</span>" +
          "<div class=\"week-bar-track\">" +
          "<div class=\"week-bar-fill\" style=\"width:" +
          pct +
          "%\"></div></div>" +
          "<span class=\"week-bar-km\">" +
          fmtNum(w.km, 2) +
          " km</span></div>"
        );
      })
      .join("");
  }

  function drawKcalPie(bici, fuerzaK) {
    var host = document.getElementById("kcal-pie");
    var svgHost = document.getElementById("kcal-pie-svg");
    var legend = document.getElementById("kcal-pie-legend");
    var intro = document.getElementById("kcal-pie-intro");
    if (!host || !svgHost) return;

    var total = bici + fuerzaK;
    var pctBici = total ? (bici / total) * 100 : 0;
    var pctFuerza = total ? (fuerzaK / total) * 100 : 0;
    var labelBici = fmtPct(pctBici);
    var labelFuerza = fmtPct(pctFuerza);

    if (intro) {
      intro.textContent =
        "De las " +
        fmtNum(total, 0) +
        " kcal del período, la bici aporta " +
        labelBici +
        " y la fuerza " +
        labelFuerza +
        ".";
    }

    host.setAttribute(
      "aria-label",
      "Gráfico de torta. Bici " +
        fmtNum(bici, 0) +
        " kcal, " +
        labelBici +
        ". Fuerza " +
        fmtNum(fuerzaK, 0) +
        " kcal, " +
        labelFuerza +
        "."
    );

    var cx = 150;
    var cy = 156;
    var r = 96;
    var start = -Math.PI / 2;
    var spanF = total ? (fuerzaK / total) * Math.PI * 2 : 0;
    var spanB = Math.PI * 2 - spanF;

    function pt(radius, angle) {
      return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
    }

    function wedge(a0, a1) {
      var p0 = pt(r, a0);
      var p1 = pt(r, a1);
      var large = a1 - a0 > Math.PI ? 1 : 0;
      return (
        "M " +
        cx +
        " " +
        cy +
        " L " +
        round(p0[0]) +
        " " +
        round(p0[1]) +
        " A " +
        r +
        " " +
        r +
        " 0 " +
        large +
        " 1 " +
        round(p1[0]) +
        " " +
        round(p1[1]) +
        " Z"
      );
    }

    function round(n) {
      return Math.round(n * 100) / 100;
    }

    var midF = start + spanF / 2;
    var rim = pt(r, midF);
    var elbow = pt(r + 26, midF);
    var textX = elbow[0] + 10;
    var biciMid = start + spanF + spanB / 2;
    var inside = pt(r * 0.2, biciMid);

    var svg =
      '<svg viewBox="0 0 320 292" role="img" aria-hidden="true">' +
      "<title>Gráfico de torta de calorías: bici " +
      labelBici +
      ", fuerza " +
      labelFuerza +
      "</title>" +
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      r +
      '" fill="#064a31"/>' +
      (spanF > 0
        ? '<path d="' +
          wedge(start, start + spanF) +
          '" fill="#e38a00" stroke="#fff" stroke-width="1.5"/>'
        : "") +
      '<text class="pie-in" x="' +
      round(inside[0]) +
      '" y="' +
      round(inside[1]) +
      '" text-anchor="middle">' +
      '<tspan x="' +
      round(inside[0]) +
      '" dy="-0.35em">Bici</tspan>' +
      '<tspan class="pie-in-pct" x="' +
      round(inside[0]) +
      '" dy="1.25em">' +
      labelBici +
      "</tspan></text>" +
      '<polyline points="' +
      round(rim[0]) +
      "," +
      round(rim[1]) +
      " " +
      round(elbow[0]) +
      "," +
      round(elbow[1]) +
      " " +
      round(textX - 4) +
      "," +
      round(elbow[1]) +
      '" fill="none" stroke="#8a5200" stroke-width="1.5"/>' +
      '<circle cx="' +
      round(rim[0]) +
      '" cy="' +
      round(rim[1]) +
      '" r="3.5" fill="#e38a00" stroke="#fff" stroke-width="1"/>' +
      '<text class="pie-out" x="' +
      round(textX) +
      '" y="' +
      round(elbow[1]) +
      '">' +
      '<tspan x="' +
      round(textX) +
      '" dy="-0.15em">Fuerza</tspan>' +
      '<tspan class="pie-out-pct" x="' +
      round(textX) +
      '" dy="1.2em">' +
      labelFuerza +
      "</tspan></text>" +
      "</svg>";

    svgHost.innerHTML = svg;

    if (legend) {
      legend.innerHTML =
        '<li><span class="kcal-swatch kcal-swatch--bici" aria-hidden="true"></span><span><strong>Bici</strong> ' +
        fmtNum(bici, 0) +
        " kcal · " +
        labelBici +
        "</span></li>" +
        '<li><span class="kcal-swatch kcal-swatch--fuerza" aria-hidden="true"></span><span><strong>Fuerza</strong> ' +
        fmtNum(fuerzaK, 0) +
        " kcal · " +
        labelFuerza +
        "</span></li>";
    }
  }

  function fmtPct(pct) {
    return fmtNum(pct, 1) + " %";
  }
})();
