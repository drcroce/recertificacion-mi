/**
 * core/storage.js
 * ------------------------------------------------------------------
 * ÚNICA capa de persistencia de toda la aplicación.
 *
 * Regla de arquitectura (no romper): ningún otro archivo debe llamar
 * a `localStorage` directamente. Todo pasa por MedIntStorage.get/set/
 * remove/list. Esto es lo que permite, si algún día se quiere cambiar
 * el motor de almacenamiento (por ejemplo a IndexedDB si el banco de
 * preguntas crece mucho), tocar un solo archivo en vez de quince.
 *
 * Namespacing: todas las claves se guardan bajo el prefijo
 * "medint:" para no chocar con otras apps que compartan el mismo
 * origen del navegador.
 * ------------------------------------------------------------------
 */

const MedIntStorage = (function () {
  const PREFIX = "medint:";
  const SCHEMA_VERSION = 1; // subir si cambia la forma de los datos guardados

  function fullKey(key) {
    return PREFIX + key;
  }

  /**
   * Lee un valor. Devuelve `fallback` si la clave no existe o si el
   * JSON está corrupto (nunca lanza una excepción hacia el resto de
   * la app: preferimos degradar a "vacío" antes que romper la UI).
   */
  function get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(fullKey(key));
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      console.error(`[MedIntStorage] Error leyendo "${key}":`, err);
      return fallback;
    }
  }

  /**
   * Escribe un valor. Devuelve true/false según éxito, para que los
   * módulos que llaman puedan avisar al usuario si el guardado falló
   * (por ejemplo, si localStorage está lleno o deshabilitado).
   */
  function set(key, value) {
    try {
      window.localStorage.setItem(fullKey(key), JSON.stringify(value));
      return true;
    } catch (err) {
      console.error(`[MedIntStorage] Error guardando "${key}":`, err);
      return false;
    }
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(fullKey(key));
      return true;
    } catch (err) {
      console.error(`[MedIntStorage] Error eliminando "${key}":`, err);
      return false;
    }
  }

  /** Lista todas las claves propias de la app (sin el prefijo). */
  function listKeys() {
    const keys = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(PREFIX)) {
        keys.push(k.slice(PREFIX.length));
      }
    }
    return keys;
  }

  /**
   * Exporta TODO el estado de la app (progreso, favoritos, historial,
   * configuración) como un único objeto JSON descargable. Esto es lo
   * que permite mover el progreso entre navegadores/equipos, ya que
   * decidimos usar localStorage local en vez de una cuenta en la nube.
   */
  function exportBackup() {
    const data = {};
    listKeys().forEach((key) => {
      data[key] = get(key);
    });
    return {
      app: "medint-recert",
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data,
    };
  }

  /**
   * Descarga el backup como archivo .json usando un enlace temporal.
   * No depende de ninguna librería externa.
   */
  function downloadBackup() {
    const backup = exportBackup();
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const fecha = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `medint-recert-backup-${fecha}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Importa un backup previamente exportado. Sobrescribe las claves
   * presentes en el archivo; no toca las que no estén incluidas.
   * Devuelve {ok, message} para que la UI pueda informar el resultado.
   */
  function importBackup(jsonString) {
    let parsed;
    try {
      parsed = JSON.parse(jsonString);
    } catch (err) {
      return { ok: false, message: "El archivo no es un JSON válido." };
    }

    if (!parsed || parsed.app !== "medint-recert" || !parsed.data) {
      return {
        ok: false,
        message: "El archivo no parece ser un backup de esta aplicación.",
      };
    }

    if (parsed.schemaVersion !== SCHEMA_VERSION) {
      // No bloqueamos la importación, pero avisamos: en el futuro,
      // aquí es donde se agregarían funciones de migración si cambia
      // la forma de los datos entre versiones.
      console.warn(
        `[MedIntStorage] Backup de versión ${parsed.schemaVersion}, ` +
          `app en versión ${SCHEMA_VERSION}. Importando de todas formas.`
      );
    }

    let count = 0;
    Object.keys(parsed.data).forEach((key) => {
      if (set(key, parsed.data[key])) count++;
    });

    return {
      ok: true,
      message: `Backup importado correctamente. ${count} elementos restaurados.`,
    };
  }

  /** Borra TODO el progreso de la app. Requiere confirmación en la UI que llama esto. */
  function resetAll() {
    listKeys().forEach((key) => remove(key));
  }

  return {
    get,
    set,
    remove,
    listKeys,
    exportBackup,
    downloadBackup,
    importBackup,
    resetAll,
  };
})();
