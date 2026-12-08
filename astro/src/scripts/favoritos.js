// favoritos.js
// Gestiona las piezas guardadas en los recorridos tematicos.

const CLAVE_FAVORITOS = "coleccion-met:favoritos";

/**
 * Recupera los identificadores de las piezas guardadas.
 * @returns {string[]}
 */
export function leerFavoritos() {
  try {
    const datos = localStorage.getItem(CLAVE_FAVORITOS);

    if (!datos) {
      return [];
    }

    const favoritos = JSON.parse(datos);

    if (!Array.isArray(favoritos)) {
      return [];
    }

    return [...new Set(favoritos.filter((id) => typeof id === "string"))];
  } catch (error) {
    console.warn("No fue posible leer las piezas guardadas.", error);

    return [];
  }
}

/**
 * Guarda los identificadores en el almacenamiento local.
 * @param {string[]} favoritos
 * @returns {boolean}
 */
function guardarFavoritos(favoritos) {
  try {
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(favoritos));

    return true;
  } catch (error) {
    console.warn("No fue posible guardar las piezas.", error);

    return false;
  }
}

/**
 * Comprueba si una pieza esta guardada.
 * @param {string} id
 * @returns {boolean}
 */
export function esFavorito(id) {
  return leerFavoritos().includes(String(id));
}

/**
 * Agrega o elimina una pieza de los favoritos.
 * Retorna el estado final de la pieza.
 * @param {string} id
 * @returns {boolean}
 */
export function alternarFavorito(id) {
  const identificador = String(id);

  const favoritos = new Set(leerFavoritos());

  const estabaGuardado = favoritos.has(identificador);

  if (estabaGuardado) {
    favoritos.delete(identificador);
  } else {
    favoritos.add(identificador);
  }

  const listaActualizada = [...favoritos];

  const guardadoCorrectamente = guardarFavoritos(listaActualizada);

  // Mantener el estado anterior si ocurre un error.
  if (!guardadoCorrectamente) {
    return estabaGuardado;
  }

  // Notificar a los componentes sobre el cambio.
  document.dispatchEvent(
    new CustomEvent("favoritos:cambio", {
      detail: {
        favoritos: listaActualizada,
      },
    }),
  );

  return favoritos.has(identificador);
}
