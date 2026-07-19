/**
 * ui/render-graficas.js
 * ------------------------------------------------------------------
 * Generadores de gráficas SVG puras (sin Canvas, sin librerías
 * externas — coherente con el requisito de que la app funcione
 * 100% offline abriendo un archivo local). Cada función recibe datos
 * y devuelve un string HTML con un <svg>, siguiendo el mismo patrón
 * de "renderer puro" que ui/render-pregunta.js.
 *
 * Todas usan viewBox + width:100% para ser responsivas sin JS
 * adicional de redimensionado.
 * ------------------------------------------------------------------
 */

const MedIntGraficas = (function () {
  const PALETA = ["#2f6f5e", "#b3742c", "#a83e3e", "#3d6ea8", "#7a4fa3", "#4a8f6b", "#c2985a", "#5a7a9e"];

  function escapar(texto) {
    const div = document.createElement("div");
    div.textContent = String(texto);
    return div.innerHTML;
  }

  /**
   * Gráfica de líneas. `series` = [{ nombre, valores: number[] }].
   * `etiquetasX` = string[] de igual longitud que cada `valores`.
   */
  function lineas({ series, etiquetasX, alto = 220, yMax = 100, sufijoY = "%", titulo = "" }) {
    const ancho = 640;
    const margen = { arriba: 20, abajo: 34, izquierda: 40, derecha: 16 };
    const anchoUtil = ancho - margen.izquierda - margen.derecha;
    const altoUtil = alto - margen.arriba - margen.abajo;
    const n = etiquetasX.length;

    const x = (i) => margen.izquierda + (n <= 1 ? anchoUtil / 2 : (i / (n - 1)) * anchoUtil);
    const y = (v) => margen.arriba + altoUtil - (Math.max(0, Math.min(v, yMax)) / yMax) * altoUtil;

    const gridY = [0, 0.25, 0.5, 0.75, 1].map((f) => {
      const valor = Math.round(f * yMax);
      const yy = margen.arriba + altoUtil - f * altoUtil;
      return `<line x1="${margen.izquierda}" y1="${yy}" x2="${ancho - margen.derecha}" y2="${yy}" stroke="var(--color-borde)" stroke-width="1" />
              <text x="${margen.izquierda - 6}" y="${yy + 3}" text-anchor="end" class="grafica-texto-eje">${valor}${sufijoY}</text>`;
    }).join("");

    const etiquetasXHTML = etiquetasX
      .map((etq, i) => {
        if (n > 8 && i % Math.ceil(n / 8) !== 0 && i !== n - 1) return "";
        return `<text x="${x(i)}" y="${alto - 8}" text-anchor="middle" class="grafica-texto-eje">${escapar(etq)}</text>`;
      })
      .join("");

    const seriesHTML = series
      .map((serie, si) => {
        const color = PALETA[si % PALETA.length];
        const puntos = serie.valores.map((v, i) => `${x(i)},${y(v)}`).join(" ");
        const circulos = serie.valores
          .map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${color}" />`)
          .join("");
        return `<polyline points="${puntos}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />${circulos}`;
      })
      .join("");

    const leyendaHTML =
      series.length > 1
        ? `<div class="grafica-leyenda">${series
            .map(
              (s, i) =>
                `<span class="grafica-leyenda__item"><span class="grafica-leyenda__color" style="background:${PALETA[i % PALETA.length]}"></span>${escapar(s.nombre)}</span>`
            )
            .join("")}</div>`
        : "";

    return `
      <div class="grafica-contenedor">
        ${titulo ? `<h4 class="grafica-titulo">${escapar(titulo)}</h4>` : ""}
        <svg viewBox="0 0 ${ancho} ${alto}" class="grafica-svg" role="img" aria-label="${escapar(titulo)}">
          ${gridY}
          ${seriesHTML}
          ${etiquetasXHTML}
        </svg>
        ${leyendaHTML}
      </div>`;
  }

  /** Gráfica de barras verticales simples: una barra por etiqueta. */
  function barras({ etiquetas, valores, yMax = 100, sufijoY = "%", titulo = "", color }) {
    const ancho = 640;
    const alto = 220;
    const margen = { arriba: 20, abajo: 46, izquierda: 40, derecha: 16 };
    const anchoUtil = ancho - margen.izquierda - margen.derecha;
    const altoUtil = alto - margen.arriba - margen.abajo;
    const n = etiquetas.length;
    const anchoBarraGrupo = anchoUtil / n;
    const anchoBarra = Math.min(40, anchoBarraGrupo * 0.6);

    const y = (v) => margen.arriba + altoUtil - (Math.max(0, Math.min(v, yMax)) / yMax) * altoUtil;

    const gridY = [0, 0.25, 0.5, 0.75, 1].map((f) => {
      const valor = Math.round(f * yMax);
      const yy = margen.arriba + altoUtil - f * altoUtil;
      return `<line x1="${margen.izquierda}" y1="${yy}" x2="${ancho - margen.derecha}" y2="${yy}" stroke="var(--color-borde)" stroke-width="1" />
              <text x="${margen.izquierda - 6}" y="${yy + 3}" text-anchor="end" class="grafica-texto-eje">${valor}${sufijoY}</text>`;
    }).join("");

    const barrasHTML = valores
      .map((v, i) => {
        const cx = margen.izquierda + i * anchoBarraGrupo + anchoBarraGrupo / 2;
        const barY = y(v);
        const alturaB = margen.arriba + altoUtil - barY;
        return `
          <rect x="${cx - anchoBarra / 2}" y="${barY}" width="${anchoBarra}" height="${alturaB}" fill="${color || "var(--color-primario)"}" rx="3" />
          <text x="${cx}" y="${barY - 6}" text-anchor="middle" class="grafica-texto-valor">${v}${sufijoY}</text>
          <text x="${cx}" y="${alto - 12}" text-anchor="middle" class="grafica-texto-eje">${escapar(etiquetas[i])}</text>`;
      })
      .join("");

    return `
      <div class="grafica-contenedor">
        ${titulo ? `<h4 class="grafica-titulo">${escapar(titulo)}</h4>` : ""}
        <svg viewBox="0 0 ${ancho} ${alto}" class="grafica-svg" role="img" aria-label="${escapar(titulo)}">
          ${gridY}
          ${barrasHTML}
        </svg>
      </div>`;
  }

  /** Gráfica de radar/araña: un eje por etiqueta, valores 0-100. */
  function radar({ etiquetas, valores, titulo = "" }) {
    const tam = 320;
    const centro = tam / 2;
    const radioMax = tam / 2 - 56;
    const n = etiquetas.length;

    const angulo = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
    const punto = (i, radio) => {
      const a = angulo(i);
      return [centro + radio * Math.cos(a), centro + radio * Math.sin(a)];
    };

    const anillos = [0.25, 0.5, 0.75, 1]
      .map((f) => {
        const pts = etiquetas.map((_, i) => punto(i, radioMax * f).join(",")).join(" ");
        return `<polygon points="${pts}" fill="none" stroke="var(--color-borde)" stroke-width="1" />`;
      })
      .join("");

    const ejes = etiquetas
      .map((_, i) => {
        const [px, py] = punto(i, radioMax);
        return `<line x1="${centro}" y1="${centro}" x2="${px}" y2="${py}" stroke="var(--color-borde)" stroke-width="1" />`;
      })
      .join("");

    const etiquetasHTML = etiquetas
      .map((etq, i) => {
        const [px, py] = punto(i, radioMax + 26);
        return `<text x="${px}" y="${py}" text-anchor="middle" dominant-baseline="middle" class="grafica-texto-eje grafica-texto-eje--radar">${escapar(etq)}</text>`;
      })
      .join("");

    const puntosValor = valores.map((v, i) => punto(i, (Math.max(0, Math.min(v, 100)) / 100) * radioMax).join(",")).join(" ");

    return `
      <div class="grafica-contenedor">
        ${titulo ? `<h4 class="grafica-titulo">${escapar(titulo)}</h4>` : ""}
        <svg viewBox="0 0 ${tam} ${tam}" class="grafica-svg grafica-svg--radar" role="img" aria-label="${escapar(titulo)}">
          ${anillos}
          ${ejes}
          <polygon points="${puntosValor}" fill="color-mix(in srgb, var(--color-primario) 28%, transparent)" stroke="var(--color-primario)" stroke-width="2" />
          ${etiquetasHTML}
        </svg>
      </div>`;
  }

  /** Mapa de calor simple: cuadrícula CSS coloreada según el valor (0-100), sin SVG. */
  function mapaCalor({ items, titulo = "" }) {
    function colorPara(pct) {
      // Interpola de rojo (0%) a verde (100%) pasando por ámbar, usando HSL.
      const hue = Math.max(0, Math.min(120, (pct / 100) * 120));
      return `hsl(${hue}, 55%, 42%)`;
    }

    const celdasHTML = items
      .map(
        (it) => `
        <div class="mapa-calor__celda" style="background:${colorPara(it.valor)}">
          <span class="mapa-calor__valor">${it.valor}%</span>
          <span class="mapa-calor__etiqueta">${escapar(it.etiqueta)}</span>
        </div>`
      )
      .join("");

    return `
      <div class="grafica-contenedor">
        ${titulo ? `<h4 class="grafica-titulo">${escapar(titulo)}</h4>` : ""}
        <div class="mapa-calor">${celdasHTML}</div>
      </div>`;
  }

  return { lineas, barras, radar, mapaCalor };
})();
