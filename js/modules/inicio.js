/**
 * modules/inicio.js
 * Panel de inicio: qué estudiar hoy, plan hasta el examen y avance por
 * especialidad. Solo lee de core/progreso.js y abre los otros módulos.
 */
const MedIntInicio = (function () {
  const esc = MedIntUtil.escapar;
  const plan = () => MedIntStorage.get("config:plan", {}) || {};

  function textoPlan(r) {
    const { fecha } = plan();
    if (!fecha) return "Ponga la fecha de su examen y calculamos cuántas preguntas nuevas le tocan por día.";
    const dias = Math.round((new Date(fecha + "T00:00") - new Date(MedIntProgreso.dia() + "T00:00")) / 86400000);
    if (dias < 0) return "La fecha guardada ya pasó. Póngala al día para recalcular el plan.";
    if (dias === 0) return "El examen es hoy. Repase solo lo que ya conoce.";
    const previos = Math.max(1, dias - 7);
    if (!r.nuevas) return `Faltan ${dias} días. Ya vio todo el banco: siga con el repaso y haga un simulacro por semana.`;
    return `Faltan ${dias} días. Con ${Math.ceil(r.nuevas / previos)} preguntas nuevas al día termina el banco${dias > 7 ? " una semana antes del examen" : ""}.`;
  }

  function renderizar() {
    const cont = document.querySelector("[data-inicio-contenido]");
    const banco = MedIntState.get().banco;
    const r = MedIntProgreso.resumen(banco);
    const esp = MedIntProgreso.porEspecialidad(banco);
    const p = plan();
    const meta = p.meta || 20;
    const hoy = MedIntProgreso.hoy();
    const racha = MedIntProgreso.racha();
    const enCurso = MedIntStorage.get("progreso:examenActivo", null);

    const tareas = [];
    if (enCurso && !enCurso.finalizado) tareas.push(["examen", "Continuar el examen pendiente", `${Object.keys(enCurso.respuestas).length} de ${enCurso.preguntasIds.length} respondidas`]);
    if (r.pendientes) tareas.push(["pendientes", "Repasar lo pendiente", `${r.pendientes} ${r.pendientes === 1 ? "pregunta vence" : "preguntas vencen"} hoy`]);
    if (r.nuevas) tareas.push(["nuevas", r.vistas ? "Seguir con preguntas nuevas" : "Empezar a estudiar", `${r.nuevas} sin responder`]);
    tareas.push(["simulacro", "Hacer un simulacro", "50 preguntas de todas las especialidades"]);

    const orden = esp.slice().sort((a, b) => (a.pct === null) - (b.pct === null) || (a.pct ?? 0) - (b.pct ?? 0) || a.nombre.localeCompare(b.nombre, "es"));

    cont.innerHTML = `
      <div class="inicio-hoy">
        <div class="inicio-tareas">
          ${tareas
            .slice(0, 3)
            .map(([k, t, d], i) => `<button type="button" class="tarea ${i === 0 ? "tarea--principal" : ""}" data-inicio-ir="${k}"><span class="tarea__titulo">${t}</span><span class="tarea__detalle">${d}</span></button>`)
            .join("")}
        </div>
        <form class="card inicio-plan" data-inicio-plan>
          <p class="inicio-plan__meta"><strong>${hoy}</strong> de ${meta} preguntas hoy${racha > 1 ? `, ${racha} días seguidos` : ""}</p>
          <div class="barra" role="progressbar" aria-label="Meta diaria" aria-valuemin="0" aria-valuemax="${meta}" aria-valuenow="${Math.min(hoy, meta)}"><span style="width:${Math.min(100, (hoy / meta) * 100)}%"></span></div>
          <p class="inicio-plan__texto">${textoPlan(r)}</p>
          <div class="inicio-plan__campos">
            <label>Fecha del examen <input type="date" name="fecha" value="${esc(p.fecha || "")}" /></label>
            <label>Meta diaria <input type="number" name="meta" min="1" max="267" value="${meta}" /></label>
          </div>
        </form>
      </div>

      <dl class="cifras">
        <div><dt>Banco visto</dt><dd>${r.vistas} <small>de ${r.total}</small></dd></div>
        <div><dt>Aciertos</dt><dd>${r.pct === null ? "Sin datos" : r.pct + "%"}</dd></div>
        <div><dt>Falladas por corregir</dt><dd>${r.falladas}${r.falladas ? ` <button type="button" class="enlace" data-inicio-ir="falladas">Practicar</button>` : ""}</dd></div>
      </dl>

      <h3>Por especialidad</h3>
      <p class="nota">Primero las de menor acierto. Toque una para practicarla.</p>
      <ul class="esp-lista">
        ${orden
          .map(
            (e) => `<li><button type="button" class="esp" data-inicio-esp="${esc(e.nombre)}">
              <span class="esp__nombre">${esc(e.nombre)}</span>
              <span class="esp__barra" aria-hidden="true"><span class="esp__ok" style="width:${(e.ok / e.total) * 100}%"></span><span class="esp__mal" style="width:${((e.vistas - e.ok) / e.total) * 100}%"></span></span>
              <span class="esp__dato">${e.pct === null ? "Sin empezar" : `${e.pct}%`}<small>${e.vistas}/${e.total}</small></span>
            </button></li>`
          )
          .join("")}
      </ul>
      <p class="leyenda"><span class="leyenda__ok"></span>Correctas <span class="leyenda__mal"></span>Falladas <span class="leyenda__nada"></span>Sin responder</p>`;
  }

  function iniciar() {
    const cont = document.querySelector("[data-inicio-contenido]");
    cont.addEventListener("click", (e) => {
      const ir = e.target.closest("[data-inicio-ir]")?.dataset.inicioIr;
      const esp = e.target.closest("[data-inicio-esp]")?.dataset.inicioEsp;
      if (esp) return MedIntEstudio.abrir({ especialidad: esp });
      if (ir === "examen") MedIntRouter.navegarA("examen");
      else if (ir === "simulacro") {
        MedIntExamen.prepararSimulacro();
        MedIntRouter.navegarA("examen");
      } else if (ir) MedIntEstudio.abrir({ estado: ir });
    });
    cont.addEventListener("change", (e) => {
      const f = e.target.closest("[data-inicio-plan]");
      if (!f) return;
      MedIntStorage.set("config:plan", { fecha: f.fecha.value, meta: Math.max(1, parseInt(f.meta.value, 10) || 20) });
      renderizar();
    });
    cont.addEventListener("submit", (e) => e.preventDefault());
    window.addEventListener("medint:seccion-cambiada", (e) => e.detail.seccion === "inicio" && renderizar());
    renderizar();
  }
  return { iniciar };
})();
