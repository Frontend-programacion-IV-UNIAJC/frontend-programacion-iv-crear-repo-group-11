// normalizar.js
// Normaliza los textos utilizados en las busquedas.

/**
 * Convierte un texto a minusculas, elimina las tildes
 * y los espacios innecesarios.
 * @param {string} texto
 * @returns {string}
 */
export function normalizar(texto = "") {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}
