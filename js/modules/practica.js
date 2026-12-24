/**
 * modules/practica.js
 * ------------------------------------------------------------------
 * Práctica con cálculo:
 *   1. Gasometrías: casos generados al azar que se interpretan paso a
 *      paso. Los valores salen de fórmulas de compensación, y el pH de
 *      Henderson-Hasselbalch, así que siempre son coherentes.
 *   2. Calculadoras clínicas de uso frecuente en preguntas de examen.
 * ------------------------------------------------------------------
 */
const MedIntPractica = (function () {
  const $ = (s) => document.querySelector(s);
  const esc = MedIntUtil.escapar;
  const entre = (a, b) => Math.round(a + Math.random() * (b - a));
  const elegir = (a) => a[Math.floor(Math.random() * a.length)];
  const pH = (h, p) => 6.1 + Math.log10(h / (0.0301 * p));

  // ---------------- Gasometrías ----------------

  const DX = {
    amAlto: "Acidosis metabólica con anion gap alto",
    amNormal: "Acidosis metabólica con anion gap normal",
    alkM: "Alcalosis metabólica",
    arA: "Acidosis respiratoria aguda",
    arC: "Acidosis respiratoria crónica",
    alkR: "Alcalosis respiratoria aguda",
    amAR: "Acidosis metabólica más acidosis respiratoria",
    amAlkR: "Acidosis metabólica más alcalosis respiratoria",
    alkMalkR: "Alcalosis metabólica más alcalosis respiratoria",
    alkMAR: "Alcalosis metabólica más acidosis respiratoria",
    amAlkM: "Acidosis con anion gap alto más alcalosis metabólica",
  };
  const winter = (h) => 1.5 * h + 8;
  const compAlk = (h) => 40 + 0.7 * (h - 24);

  // g(): genera {h: HCO3, p: PaCO2, ag: anion gap}
  const ESCENARIOS = [
    { dx: "amAlto", casos: ["Diabetes tipo 1, vómitos y respiración profunda desde hace un día.", "Shock séptico con lactato de 9 mmol/L.", "Ingesta de alcohol artesanal y visión borrosa."], g: () => { const h = entre(8, 15); return { h, p: Math.round(winter(h)) + entre(-1, 1), ag: 12 + (24 - h) + entre(0, 3) }; } },
    { dx: "amNormal", casos: ["Diarrea profusa desde hace cuatro días.", "Reanimación con 6 litros de solución salina al 0.9%.", "Síndrome de Sjögren con cálculos renales y debilidad."], g: () => { const h = entre(10, 17); return { h, p: Math.round(winter(h)) + entre(-1, 1), ag: entre(9, 12) }; } },
    { dx: "alkM", casos: ["Vómitos repetidos por estenosis pilórica.", "Furosemida en dosis altas durante dos semanas."], g: () => { const h = entre(33, 42); return { h, p: Math.round(compAlk(h)) + entre(-1, 1), ag: entre(9, 12) }; } },
    { dx: "arA", casos: ["Sobredosis de opioides, 6 respiraciones por minuto.", "Crisis asmática con agotamiento."], g: () => { const p = entre(62, 80); return { p, h: Math.round(24 + (p - 40) / 10), ag: entre(9, 12) }; } },
    { dx: "arC", casos: ["EPOC grave en control ambulatorio, sin cambios recientes.", "Hipoventilación por obesidad, estable."], g: () => { const p = entre(64, 76); return { p, h: Math.round(24 + 0.38 * (p - 40)), ag: entre(9, 12) }; } },
    { dx: "alkR", casos: ["Disnea súbita tras un vuelo de 12 horas.", "Crisis de pánico con parestesias en las manos."], g: () => { const p = entre(20, 28); return { p, h: Math.round(24 - 0.2 * (40 - p)), ag: entre(9, 12) }; } },
    { dx: "amAR", casos: ["Paro cardiaco recuperado, aún con ventilación deficiente.", "Cetoacidosis con sedación excesiva."], g: () => { const h = entre(10, 16); return { h, p: Math.round(winter(h)) + entre(8, 16), ag: 12 + (24 - h) + entre(0, 3) }; } },
    { dx: "amAlkR", casos: ["Ingesta de aspirina, acúfenos y taquipnea.", "Sepsis en un paciente con cirrosis."], g: () => { const h = entre(6, 9); return { h, p: Math.round(winter(h) - 4), ag: 12 + (24 - h) + entre(0, 3) }; } },
    { dx: "alkMalkR", casos: ["Vómitos y uso de diuréticos, ingresa con neumonía.", "Cirrosis con encefalopatía, en tratamiento con furosemida."], g: () => { const h = entre(31, 38); return { h, p: Math.round(compAlk(h)) - entre(7, 13), ag: entre(9, 12) }; } },
    { dx: "alkMAR", casos: ["EPOC con edema, en tratamiento con furosemida en dosis altas."], g: () => { const h = entre(38, 44); return { h, p: Math.round(compAlk(h)) + entre(5, 9), ag: entre(9, 12) }; } },
    { dx: "amAlkM", casos: ["Cetoacidosis diabética con dos días de vómitos.", "Enfermedad renal terminal con vómitos persistentes."], g: () => { const h = entre(16, 19); return { h, p: Math.round(winter(h)) + entre(-1, 1), ag: 12 + 2.6 * (24 - h) }; } },
  ];

  const metab = (d) => ["amAlto", "amNormal", "amAR", "amAlkR", "amAlkM"].includes(d);
  const alkal = (d) => ["alkM", "alkMalkR", "alkMAR"].includes(d);

  function generar(dx) {
    for (let i = 0; i < 400; i++) {
      const e = dx ? ESCENARIOS.find((x) => x.dx === dx) : elegir(ESCENARIOS);
      const { h, p, ag } = e.g();
      const ph = Math.round(pH(h, p) * 100) / 100;
      const acido = metab(e.dx) || e.dx.startsWith("ar");
      if (acido ? ph > 7.34 || ph < 6.9 : ph < 7.46 || ph > 7.68) continue;
      const na = entre(136, 143);
      const agR = Math.round(ag);
      return { dx: e.dx, texto: elegir(e.casos), h, p, ph, na, cl: na - h - agR, ag: agR };
    }
  }

  function pasos(c) {
    const lista = [];
    const acidemia = c.ph < 7.35;
    lista.push({
      q: "¿Hacia dónde va el pH?",
      o: ["Acidemia", "Alcalemia"],
      r: acidemia ? 0 : 1,
      x: `El pH es ${c.ph.toFixed(2)}; lo normal es 7.35-7.45.`,
    });
    const meta = metab(c.dx) || alkal(c.dx);
    lista.push({
      q: "¿Qué alteración lo explica primero?",
      o: ["Metabólica", "Respiratoria"],
      r: meta ? 0 : 1,
      x: meta
        ? `El bicarbonato (${c.h}) va en la misma dirección que el pH.`
        : `La PaCO2 (${c.p}) explica el pH: ${acidemia ? "está alta" : "está baja"}. El bicarbonato cambia poco o como respuesta.`,
    });
    if (meta) {
      const esp = metab(c.dx) ? winter(c.h) : compAlk(c.h);
      const f = metab(c.dx) ? `1.5 × ${c.h} + 8` : `40 + 0.7 × (${c.h} − 24)`;
      const r = c.p < esp - 2.6 ? 1 : c.p > esp + 2.6 ? 2 : 0;
      lista.push({
        q: "¿La PaCO2 es la esperada?",
        o: ["Sí", "Es menor: alcalosis respiratoria añadida", "Es mayor: acidosis respiratoria añadida"],
        r,
        x: `Esperada: ${f} = ${esp.toFixed(0)} ± 2 mmHg. Medida: ${c.p}.`,
      });
    } else {
      const d = Math.abs(c.p - 40) / 10;
      const crónica = c.dx === "arC";
      lista.push({
        q: "¿Es aguda o crónica?",
        o: ["Aguda", "Crónica"],
        r: crónica ? 1 : 0,
        x: acidemia
          ? `Bicarbonato esperado: ${(24 + d).toFixed(0)} si es aguda y ${(24 + 4 * d).toFixed(0)} si es crónica. Medido: ${c.h}.`
          : `Bicarbonato esperado: ${(24 - 2 * d).toFixed(0)} si es aguda y ${(24 - 5 * d).toFixed(0)} si es crónica. Medido: ${c.h}.`,
      });
    }
    if (metab(c.dx)) {
      const alto = c.ag > 13;
      lista.push({ q: "¿Cómo está el anion gap?", o: ["Normal", "Alto"], r: alto ? 1 : 0, x: `${c.na} − (${c.cl} + ${c.h}) = ${c.ag} mEq/L. Albúmina normal.` });
      if (alto) {
        const delta = (c.ag - 12) / (24 - c.h);
        lista.push({
          q: "Compare lo que subió el anion gap con lo que bajó el bicarbonato",
          o: ["Proporcional: no hay otra alteración metabólica", "Subió mucho más: alcalosis metabólica añadida"],
          r: delta > 2 ? 1 : 0,
          x: `(${c.ag} − 12) / (24 − ${c.h}) = ${delta.toFixed(1)}. Entre 1 y 2 es proporcional; más de 2 indica alcalosis metabólica añadida.`,
        });
      }
    }
    return lista;
  }

  let caso = null;
  let hechos = [];

  function nuevoCaso() {
    const antes = caso && caso.dx;
    do caso = generar();
    while (caso.dx === antes);
    caso.pasos = pasos(caso);
    hechos = [];
    pintarCaso();
  }

  function pintarCaso() {
    const n = hechos.length;
    const fin = n === caso.pasos.length;
    const m = MedIntStorage.get("progreso:gasometrias", { casos: 0, limpios: 0 });
    const limpio = hechos.every((x, i) => x === caso.pasos[i].r);
    $("[data-gaso]").innerHTML = `
      <div class="gaso">
        <div class="gaso__datos">
          <p>${esc(caso.texto)}</p>
          <dl>${[["pH", caso.ph.toFixed(2)], ["PaCO2", caso.p + " mmHg"], ["HCO3", caso.h + " mEq/L"], ["Na", caso.na], ["Cl", caso.cl]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        </div>
        <ol class="gaso__pasos">
          ${caso.pasos
            .slice(0, n + 1)
            .map((p, i) => {
              const listo = i < n;
              return `<li><p class="gaso__q">${p.q}</p>
                <div class="chips">${p.o
                  .map((o, k) => `<button type="button" class="chip ${listo ? (k === p.r ? "chip--bien" : k === hechos[i] ? "chip--mal" : "") : ""}" data-paso="${k}" ${listo ? "disabled" : ""}>${o}</button>`)
                  .join("")}</div>
                ${listo ? `<p class="gaso__x"><strong>${hechos[i] === p.r ? "Correcto." : "No."}</strong> ${p.x}</p>` : ""}</li>`;
            })
            .join("")}
        </ol>
        ${fin ? `<div class="gaso__fin" role="status"><p><strong>${DX[caso.dx]}</strong></p><p>${limpio ? "Todos los pasos correctos." : "Revise el paso que falló: el orden es siempre el mismo."}</p></div>` : ""}
        <div class="gaso__pie"><button type="button" class="btn ${fin ? "btn--primario" : "btn--secundario"}" data-gaso-nuevo>${fin ? "Otro caso" : "Cambiar de caso"}</button>
        <span class="nota">${m.casos ? `${m.limpios} de ${m.casos} casos sin errores` : ""}</span></div>
      </div>`;
  }

  function responderPaso(k) {
    hechos.push(k);
    if (hechos.length === caso.pasos.length) {
      const m = MedIntStorage.get("progreso:gasometrias", { casos: 0, limpios: 0 });
      m.casos++;
      if (hechos.every((x, i) => x === caso.pasos[i].r)) m.limpios++;
      MedIntStorage.set("progreso:gasometrias", m);
    }
    pintarCaso();
  }

  // ---------------- Calculadoras ----------------

  const num = (id, t, min, max, paso = "any", u = "") => ({ id, t, tipo: "num", min, max, paso, u });
  const si = (id, t) => ({ id, t, tipo: "si" });
  const sexo = { id: "sexo", t: "Sexo", tipo: "op", o: [["M", "Hombre"], ["F", "Mujer"]] };

  function tfg(cr, edad, s) {
    const f = s === "F";
    const k = f ? 0.7 : 0.9;
    const a = f ? -0.241 : -0.302;
    return 142 * Math.min(cr / k, 1) ** a * Math.max(cr / k, 1) ** -1.2 * 0.9938 ** edad * (f ? 1.012 : 1);
  }
  const RIESGO = { G1: [0, 1, 2], G2: [0, 1, 2], G3a: [1, 2, 3], G3b: [2, 3, 3], G4: [3, 3, 3], G5: [3, 3, 3] };
  const NOMBRE_RIESGO = ["bajo", "moderado", "alto", "muy alto"];
  const suma = (v, pesos) => Object.entries(pesos).reduce((s, [k, p]) => s + (v[k] ? p : 0), 0);

  const CALC = {
    erc: {
      t: "TFG y riesgo renal",
      n: "CKD-EPI 2021, sin coeficiente de raza. La categoría exige alteración de más de 3 meses.",
      c: [num("cr", "Creatinina", 0.2, 20, 0.01, "mg/dL"), num("edad", "Edad", 18, 110, 1, "años"), sexo, num("acr", "Albúmina/creatinina en orina", 0, 20000, 1, "mg/g")],
      f: (v) => {
        const g = tfg(v.cr, v.edad, v.sexo);
        const r = Math.round(g);
        const G = r >= 90 ? "G1" : r >= 60 ? "G2" : r >= 45 ? "G3a" : r >= 30 ? "G3b" : r >= 15 ? "G4" : "G5";
        const A = v.acr < 30 ? 0 : v.acr <= 300 ? 1 : 2;
        return [`${r} mL/min/1.73 m²`, `${G}, A${A + 1}: riesgo ${NOMBRE_RIESGO[RIESGO[G][A]]}.`];
      },
    },
    fib4: {
      t: "FIB-4",
      n: "Cribado de fibrosis en hígado esteatósico. Poco fiable antes de los 35 años.",
      c: [num("edad", "Edad", 18, 110, 1, "años"), num("ast", "AST", 1, 5000, 1, "U/L"), num("alt", "ALT", 1, 5000, 1, "U/L"), num("plaq", "Plaquetas", 5, 1500, 1, "×10³/µL")],
      f: (v) => {
        const x = (v.edad * v.ast) / (v.plaq * Math.sqrt(v.alt));
        const bajo = v.edad >= 65 ? 2 : 1.3;
        return [x.toFixed(2), x < bajo ? `Menor de ${bajo}: fibrosis avanzada poco probable. Repetir en 1-3 años.` : x > 2.67 ? "Mayor de 2.67: probable fibrosis avanzada. Derivar a hepatología." : "Intermedio: pedir elastografía."];
      },
    },
    curb: {
      t: "CURB-65",
      n: "Gravedad de la neumonía adquirida en la comunidad.",
      c: [si("c", "Confusión"), si("u", "Urea >7 mmol/L (BUN >19 mg/dL)"), si("r", "Frecuencia respiratoria ≥30"), si("b", "Sistólica <90 o diastólica ≤60 mmHg"), si("e", "Edad ≥65 años")],
      f: (v) => {
        const p = suma(v, { c: 1, u: 1, r: 1, b: 1, e: 1 });
        return [`${p} de 5`, p < 2 ? "Riesgo bajo: tratamiento ambulatorio, si no hay otro motivo de ingreso." : p === 2 ? "Riesgo intermedio: ingreso corto u observación." : p === 3 ? "Riesgo alto: hospitalizar." : "Riesgo muy alto: hospitalizar y valorar cuidados intensivos."];
      },
    },
    cha: {
      t: "CHA2DS2-VA",
      n: "ESC 2024. No suma por sexo.",
      c: [num("edad", "Edad", 18, 110, 1, "años"), si("c", "Insuficiencia cardiaca"), si("h", "Hipertensión"), si("d", "Diabetes"), si("s", "Ictus, AIT o embolia previos"), si("v", "Enfermedad vascular")],
      f: (v) => {
        const p = suma(v, { c: 1, h: 1, d: 1, s: 2, v: 1 }) + (v.edad >= 75 ? 2 : v.edad >= 65 ? 1 : 0);
        return [`${p} de 8`, p >= 2 ? "Anticoagulación recomendada." : p === 1 ? "Considerar anticoagulación." : "Sin indicación de anticoagular."];
      },
    },
    wells: {
      t: "Wells para embolia pulmonar",
      n: "Versión de dos niveles.",
      c: [si("tvp", "Signos de trombosis venosa profunda"), si("alt", "Otro diagnóstico es menos probable"), si("fc", "Frecuencia cardiaca >100"), si("inm", "Inmovilización ≥3 días o cirugía en 4 semanas"), si("prev", "TVP o embolia previas"), si("hem", "Hemoptisis"), si("ca", "Cáncer activo")],
      f: (v) => {
        const p = suma(v, { tvp: 3, alt: 3, fc: 1.5, inm: 1.5, prev: 1.5, hem: 1, ca: 1 });
        return [String(p), p > 4 ? "Embolia probable: angioTC. Anticoagular mientras tanto si va a demorar." : "Embolia poco probable: dímero D, con corte de edad × 10 µg/L a partir de los 50 años."];
      },
    },
    gaso: {
      t: "Compensación ácido-base",
      n: "Compara lo medido con lo esperado.",
      c: [num("h", "Bicarbonato", 2, 60, 0.1, "mEq/L"), num("p", "PaCO2", 8, 130, 0.1, "mmHg"), num("na", "Sodio", 100, 180, 1, "mEq/L"), num("cl", "Cloro", 60, 150, 1, "mEq/L"), num("alb", "Albúmina", 0.5, 6, 0.1, "g/dL")],
      f: (v) => {
        const ph = pH(v.h, v.p);
        const ag = v.na - v.cl - v.h + 2.5 * Math.max(0, 4 - v.alb);
        const l = [`Anion gap corregido ${ag.toFixed(0)} mEq/L${ag > 12 ? " (alto)" : ""}.`];
        if (v.h < 22) l.push(`Si es una acidosis metabólica, PaCO2 esperada ${(winter(v.h) - 2).toFixed(0)}-${(winter(v.h) + 2).toFixed(0)}.`);
        if (v.h > 26) l.push(`Si es una alcalosis metabólica, PaCO2 esperada ${(compAlk(v.h) - 2).toFixed(0)}-${(compAlk(v.h) + 2).toFixed(0)}.`);
        const d = (v.p - 40) / 10;
        if (v.p > 45) l.push(`Si es una acidosis respiratoria, bicarbonato esperado ${(24 + d).toFixed(0)} (aguda) o ${(24 + 4 * d).toFixed(0)} (crónica).`);
        if (v.p < 35) l.push(`Si es una alcalosis respiratoria, bicarbonato esperado ${(24 + 2 * d).toFixed(0)} (aguda) o ${(24 + 5 * d).toFixed(0)} (crónica).`);
        return [`pH calculado ${ph.toFixed(2)}`, l.join(" ")];
      },
    },
    osm: {
      t: "Sodio corregido y osmolalidad",
      n: "Para crisis hiperglucémicas.",
      c: [num("na", "Sodio", 100, 180, 1, "mEq/L"), num("glu", "Glucosa", 20, 2000, 1, "mg/dL"), num("bun", "BUN", 2, 250, 1, "mg/dL")],
      f: (v) => {
        const ef = 2 * v.na + v.glu / 18;
        return [`Sodio corregido ${(v.na + (1.6 * Math.max(0, v.glu - 100)) / 100).toFixed(0)} mEq/L`, `Osmolalidad efectiva ${ef.toFixed(0)} mOsm/kg y total ${(ef + v.bun / 2.8).toFixed(0)}. En el estado hiperosmolar, la efectiva supera 300 o la total 320.`];
      },
    },
    peso: {
      t: "Volumen corriente protector",
      n: "Según el peso predicho por talla y sexo.",
      c: [num("talla", "Talla", 130, 220, 1, "cm"), sexo],
      f: (v) => {
        const p = (v.sexo === "F" ? 45.5 : 50) + 0.91 * (v.talla - 152.4);
        return [`${Math.round(p * 6)} mL (6 mL/kg)`, `Peso predicho ${p.toFixed(1)} kg. Rango aceptable de 4 a 8 mL/kg: ${Math.round(p * 4)}-${Math.round(p * 8)} mL.`];
      },
    },
  };

  let calc = "erc";

  function pintarCalc() {
    const k = CALC[calc];
    $("[data-calc]").innerHTML = `
      <form class="card calc" data-calc-form novalidate>
        <h3>${k.t}</h3>
        <p class="nota">${k.n}</p>
        <div class="calc__campos">
          ${k.c
            .map((c) =>
              c.tipo === "num"
                ? `<label>${c.t}${c.u ? ` <small>${c.u}</small>` : ""}<input type="number" inputmode="decimal" name="${c.id}" min="${c.min}" max="${c.max}" step="${c.paso}" /></label>`
                : c.tipo === "op"
                  ? `<label>${c.t}<select name="${c.id}">${c.o.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`
                  : `<label class="calc__si"><input type="checkbox" name="${c.id}" /> ${c.t}</label>`
            )
            .join("")}
        </div>
        <div class="calc__res" role="status" data-calc-res></div>
      </form>`;
    calcular();
  }

  function calcular() {
    const form = $("[data-calc-form]");
    const k = CALC[calc];
    const v = {};
    const malos = [];
    let faltan = false;
    k.c.forEach((c) => {
      const el = form.elements[c.id];
      if (c.tipo === "si") v[c.id] = el.checked;
      else if (c.tipo === "op") v[c.id] = el.value;
      else {
        v[c.id] = parseFloat(el.value);
        const vacio = el.value === "";
        if (vacio) faltan = true;
        const mal = !vacio && !(v[c.id] >= c.min && v[c.id] <= c.max);
        el.setAttribute("aria-invalid", mal);
        if (mal) malos.push(`${c.t}: entre ${c.min} y ${c.max} ${c.u}`);
      }
    });
    const res = $("[data-calc-res]");
    if (malos.length) res.innerHTML = `<p class="aviso-error">Revise el dato. ${malos.join(". ")}.</p>`;
    else if (faltan) res.innerHTML = `<p class="nota">Complete los campos para ver el resultado.</p>`;
    else {
      const [a, b] = k.f(v);
      res.innerHTML = `<p class="calc__valor">${a}</p><p>${b}</p>`;
    }
  }

  // ---------------- Inicio ----------------

  function pestaña(n) {
    ["gaso", "calc"].forEach((x) => {
      $(`[data-practica-panel="${x}"]`).hidden = x !== n;
      const b = $(`[data-practica-tab="${x}"]`);
      b.classList.toggle("activo", x === n);
      b.setAttribute("aria-pressed", x === n);
    });
  }

  function iniciar() {
    document.querySelectorAll("[data-practica-tab]").forEach((b) => b.addEventListener("click", () => pestaña(b.dataset.practicaTab)));
    $("[data-gaso]").addEventListener("click", (e) => {
      const p = e.target.closest("[data-paso]");
      if (p && !p.disabled) responderPaso(+p.dataset.paso);
      if (e.target.closest("[data-gaso-nuevo]")) nuevoCaso();
    });
    const sel = $("[data-calc-selector]");
    sel.innerHTML = Object.entries(CALC).map(([k, c]) => `<option value="${k}">${c.t}</option>`).join("");
    sel.addEventListener("change", () => {
      calc = sel.value;
      pintarCalc();
    });
    $("[data-calc]").addEventListener("input", calcular);
    $("[data-calc]").addEventListener("submit", (e) => e.preventDefault());
    pestaña("gaso");
    nuevoCaso();
    pintarCalc();
  }

  return { iniciar, _prueba: { generar, pasos, CALC, ESCENARIOS, DX } };
})();
