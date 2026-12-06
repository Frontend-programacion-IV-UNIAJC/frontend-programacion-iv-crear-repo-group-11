// api.js
import { piezas as piezasDePrueba } from "../data/datos-de-prueba.js";

// Direcciones de la API de Coleccion MET
const API_BUSQUEDA =
  "https://collectionapi.metmuseum.org/public/collection/v1.1/search";

const API_OBJETOS =
  "https://collectionapi.metmuseum.org/public/collection/v1/objects";

const TIEMPO_ESPERA = 8000;
const LIMITE_PIEZAS = 45;

// Adaptador: transforma los datos de la API
// al formato utilizado por nuestro proyecto.

/**
 * @param {any} objeto
 * @returns {import("../data/datos-de-prueba.js").Pieza}
 */
export function adaptarPieza(objeto) {
  return {
    id: String(objeto.objectID),
    titulo: objeto.title || "Sin titulo",
    autor: objeto.artistDisplayName || "Desconocido",
    cultura: objeto.culture || "No especificada",
    periodo: objeto.period || objeto.objectDate || "No especificado",
    departamento: objeto.department || "Sin clasificar",
    imagen:
      objeto.primaryImageSmall ||
      objeto.primaryImage ||
      "img/piezas/sin-imagen.svg",
  };
}

// Obtener la informacion de una pieza.

/**
 * @param {number} id
 */
async function obtenerDetallePieza(id) {
  const respuesta = await fetch(`${API_OBJETOS}/${id}`, {
    signal: AbortSignal.timeout(TIEMPO_ESPERA),
  });

  if (!respuesta.ok) {
    throw new Error(`Error al obtener la pieza ${id}`);
  }

  const objeto = await respuesta.json();

  return adaptarPieza(objeto);
}

// Buscar las piezas y consultar sus detalles.

/**
 * @param {string} tema
 * @returns {Promise<import("../data/datos-de-prueba.js").Pieza[]>}
 */
async function consultarPiezas(tema) {
  try {
    const parametros = new URLSearchParams({
      q: tema,
      hasImages: "true",
      limit: String(LIMITE_PIEZAS),
    });

    const respuesta = await fetch(`${API_BUSQUEDA}?${parametros}`, {
      signal: AbortSignal.timeout(TIEMPO_ESPERA),
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos.objectIDs) || datos.objectIDs.length === 0) {
      throw new Error("No se encontraron piezas");
    }

    const identificadores = datos.objectIDs.slice(0, LIMITE_PIEZAS);

    const piezas = [];

    // Consultar las piezas en grupos de cinco
    // para evitar demasiadas solicitudes simultaneas.

    for (let i = 0; i < identificadores.length; i += 5) {
      const grupo = identificadores.slice(i, i + 5);

      const resultados = await Promise.allSettled(
        grupo.map(obtenerDetallePieza),
      );

      for (const resultado of resultados) {
        if (resultado.status === "fulfilled") {
          piezas.push(resultado.value);
        }
      }
    }

    if (piezas.length === 0) {
      throw new Error("No se pudieron cargar las piezas");
    }

    console.log(`Coleccion MET: ${piezas.length} piezas cargadas`);

    return piezas;
  } catch (error) {
    console.warn("No fue posible conectar con la API MET:", error);

    console.warn("Se utilizaran los datos de prueba.");

    return piezasDePrueba;
  }
}

// Reutilizar los resultados durante la construccion
// de la portada, el catalogo y las paginas de detalle.

/** @type {Map<string, Promise<import("../data/datos-de-prueba.js").Pieza[]>>} */
const cache = new Map();

export function obtenerPiezas(tema = "sunflowers") {
  if (!cache.has(tema)) {
    cache.set(tema, consultarPiezas(tema));
  }

  return cache.get(tema) ?? consultarPiezas(tema);
}
