/* Salidas de Claudio Larrea, Garmin Connect.
   Para agregar una actividad, sumá un objeto al arreglo y volvé a publicar.
   tipo "ciclismo": km, tiempo (h:mm:ss), desnivel (m), velocidad (km/h), kcal.
   tipo "fuerza": solo fecha y kcal (no suma kilómetros ni cuenta como salida en bici). */
window.SALIDAS_GARMIN = {
  desde: "2026-11-09",
  hasta: "2026-12-09",
  etiqueta: "9 nov – 9 dic 2026",
  fuente: "Datos de Garmin Connect",
  actividades: [
    { fecha: "2026-11-09", tipo: "ciclismo", km: 61.7, tiempo: "3:38:25", desnivel: 268, velocidad: 16.9, kcal: 1280 },
    { fecha: "2026-11-10", tipo: "fuerza", kcal: 184 },
    { fecha: "2026-11-11", tipo: "ciclismo", km: 58.96, tiempo: "2:18:44", desnivel: 277, velocidad: 25.5, kcal: 1913 },
    { fecha: "2026-11-12", tipo: "fuerza", kcal: 216 },
    { fecha: "2026-11-14", tipo: "ciclismo", km: 78.47, tiempo: "3:05:29", desnivel: 444, velocidad: 25.4, kcal: 2492 },
    { fecha: "2026-11-16", tipo: "ciclismo", km: 58.8, tiempo: "2:21:02", desnivel: 272, velocidad: 25.0, kcal: 1825 },
    { fecha: "2026-11-18", tipo: "ciclismo", km: 62.15, tiempo: "2:26:13", desnivel: 301, velocidad: 25.5, kcal: 2000 },
    { fecha: "2026-11-23", tipo: "ciclismo", km: 57.82, tiempo: "2:28:56", desnivel: 273, velocidad: 23.3, kcal: 1736 },
    { fecha: "2026-11-25", tipo: "ciclismo", km: 63.47, tiempo: "2:39:09", desnivel: 337, velocidad: 23.9, kcal: 1967 },
    { fecha: "2026-11-27", tipo: "ciclismo", km: 60.48, tiempo: "2:31:39", desnivel: 277, velocidad: 23.9, kcal: 1842 },
    { fecha: "2026-11-28", tipo: "ciclismo", km: 76.65, tiempo: "2:46:30", desnivel: 323, velocidad: 27.6, kcal: 2453 },
    { fecha: "2026-11-30", tipo: "ciclismo", km: 63.3, tiempo: "2:33:56", desnivel: 288, velocidad: 24.7, kcal: 1994 },
    { fecha: "2026-12-02", tipo: "ciclismo", km: 51.16, tiempo: "2:09:53", desnivel: 222, velocidad: 23.6, kcal: 1557 },
    { fecha: "2026-12-04", tipo: "ciclismo", km: 64.12, tiempo: "2:42:52", desnivel: 387, velocidad: 23.6, kcal: 2017 },
    { fecha: "2026-12-05", tipo: "ciclismo", km: 61.08, tiempo: "2:25:10", desnivel: 266, velocidad: 25.2, kcal: 1929 },
    { fecha: "2026-12-07", tipo: "ciclismo", km: 60.51, tiempo: "2:28:02", desnivel: 274, velocidad: 24.5, kcal: 1863 },
    { fecha: "2026-12-08", tipo: "fuerza", kcal: 154 },
    { fecha: "2026-12-09", tipo: "ciclismo", km: 65.34, tiempo: "2:37:58", desnivel: 285, velocidad: 24.8, kcal: 1998 }
  ]
};
