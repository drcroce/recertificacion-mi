/**
 * core/progreso.js
 * ------------------------------------------------------------------
 * Registro por pregunta (Modo Estudio y Modo Examen) con repaso
 * espaciado tipo Leitner: cada acierto sube la pregunta de caja y
 * espacia el siguiente repaso; un fallo la devuelve a la primera.
 *
 * Claves nuevas (no modifica ninguna de las anteriores):
 *   progreso:respuestas  { id: {v, a, ok, c, p, f} }
 *       v = veces respondida, a = aciertos, ok = último resultado,
 *       c = caja (0-5), p = próxima fecha (AAAA-MM-DD), f = última vez
 *   progreso:actividad   { "AAAA-MM-DD": respuestas de ese día }
 *   config:plan          { fecha: "AAAA-MM-DD", meta: 20 }
 * ------------------------------------------------------------------
 */
const MedIntProgreso = (function () {
  const CLAVE = "progreso:respuestas";
  const CLAVE_ACT = "progreso:actividad";
  const DIAS_POR_CAJA = [0, 1, 3, 7, 16, 35];

  function dia(d = new Date()) {
    const x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return x.toISOString().slice(0, 10);
  }
  function sumarDias(n) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return dia(d);
  }
  const todas = () => MedIntStorage.get(CLAVE, {}) || {};

  function anotar(mapa, id, ok) {
    const r = mapa[id] || { v: 0, a: 0, c: 0 };
    r.v++;
    if (ok) r.a++;
    r.ok = ok;
    r.c = ok ? Math.min(r.c + 1, DIAS_POR_CAJA.length - 1) : 0;
    r.p = sumarDias(DIAS_POR_CAJA[r.c]);
    r.f = dia();
    mapa[id] = r;
  }

  /** resultados: [{id, ok}] */
  function registrar(resultados) {
    if (!resultados.length) return;
    const mapa = todas();
    resultados.forEach((x) => anotar(mapa, x.id, x.ok));
    MedIntStorage.set(CLAVE, mapa);
    const act = MedIntStorage.get(CLAVE_ACT, {}) || {};
    act[dia()] = (act[dia()] || 0) + resultados.length;
    MedIntStorage.set(CLAVE_ACT, act);
  }

  /** Primera visita tras la actualización: aprovecha los exámenes ya guardados. */
  function migrar(banco) {
    if (MedIntStorage.get(CLAVE, null)) return;
    const mapa = {};
    const porId = new Map(banco.map((q) => [q.id, q]));
    (MedIntStorage.get("progreso:intentos", []) || []).forEach((i) =>
      i.preguntasIds.forEach((id) => {
        const q = porId.get(id);
        if (q && i.respuestas[id]) anotar(mapa, id, i.respuestas[id] === q.respuestaCorrecta);
      })
    );
    MedIntStorage.set(CLAVE, mapa);
  }

  const vence = (r) => Boolean(r) && r.p <= dia();

  function resumen(banco) {
    const m = todas();
    const vistas = banco.filter((q) => m[q.id]);
    const aciertos = vistas.filter((q) => m[q.id].ok).length;
    return {
      total: banco.length,
      vistas: vistas.length,
      nuevas: banco.length - vistas.length,
      falladas: vistas.length - aciertos,
      pct: vistas.length ? Math.round((aciertos / vistas.length) * 100) : null,
      pendientes: vistas.filter((q) => vence(m[q.id])).length,
    };
  }

  function porEspecialidad(banco) {
    const m = todas();
    const s = {};
    banco.forEach((q) => {
      const e = (s[q.especialidad] = s[q.especialidad] || { total: 0, vistas: 0, ok: 0 });
      e.total++;
      if (m[q.id]) {
        e.vistas++;
        if (m[q.id].ok) e.ok++;
      }
    });
    return Object.entries(s).map(([nombre, x]) => ({ nombre, ...x, pct: x.vistas ? Math.round((x.ok / x.vistas) * 100) : null }));
  }

  function hoy() {
    return (MedIntStorage.get(CLAVE_ACT, {}) || {})[dia()] || 0;
  }

  /** Días seguidos con actividad. Hoy aún sin responder no rompe la racha. */
  function racha() {
    const act = MedIntStorage.get(CLAVE_ACT, {}) || {};
    let n = 0;
    const d = new Date();
    if (!act[dia(d)]) d.setDate(d.getDate() - 1);
    while (act[dia(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  return { registrar, migrar, todas, vence, resumen, porEspecialidad, hoy, racha, dia };
})();

/** Utilidades compartidas entre módulos. */
const MedIntUtil = {
  barajar(array) {
    const c = array.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  },
  normalizar: (t) => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
  escapar: (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]),
  ordenNivel: (a, b) => ["Básico", "Intermedio", "Avanzado"].indexOf(a) - ["Básico", "Intermedio", "Avanzado"].indexOf(b),
};
