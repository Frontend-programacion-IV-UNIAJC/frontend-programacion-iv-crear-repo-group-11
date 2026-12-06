// datos-de-prueba.js

// Piezas de prueba con los mismos campos que se
// obtendran posteriormente de la API de Coleccion MET.

/**
 * @typedef {Object} Pieza
 * @property {string} id
 * @property {string} titulo
 * @property {string} autor
 * @property {string} cultura
 * @property {string} periodo
 * @property {string} departamento
 * @property {string} imagen
 */

/** @type {Pieza[]} */
export const piezas = [
  {
    id: "prueba-1",
    titulo: "Girasoles",
    autor: "Vincent van Gogh",
    cultura: "Europea",
    periodo: "Siglo XIX",
    departamento: "Pintura europea",
    imagen: "img/piezas/sin-imagen.svg",
  },
  {
    id: "prueba-2",
    titulo: "Paisaje natural",
    autor: "Claude Monet",
    cultura: "Francesa",
    periodo: "Siglo XIX",
    departamento: "Pintura europea",
    imagen: "img/piezas/sin-imagen.svg",
  },
  {
    id: "prueba-3",
    titulo: "Vasija ceremonial",
    autor: "Desconocido",
    cultura: "Egipcia",
    periodo: "Antiguedad",
    departamento: "Arte egipcio",
    imagen: "img/piezas/sin-imagen.svg",
  },
  {
    id: "prueba-4",
    titulo: "Escultura de marmol",
    autor: "Desconocido",
    cultura: "Romana",
    periodo: "Antiguedad",
    departamento: "Arte griego y romano",
    imagen: "img/piezas/sin-imagen.svg",
  },
  {
    id: "prueba-5",
    titulo: "Flores en un jarron",
    autor: "Claude Monet",
    cultura: "Francesa",
    periodo: "Siglo XIX",
    departamento: "Pintura europea",
    imagen: "img/piezas/sin-imagen.svg",
  },
  {
    id: "prueba-6",
    titulo: "Ceramica decorativa",
    autor: "Desconocido",
    cultura: "Japonesa",
    periodo: "Periodo Edo",
    departamento: "Arte asiatico",
    imagen: "img/piezas/sin-imagen.svg",
  },
];

// Listas para los filtros calculadas desde las piezas.
// new Set() elimina los valores repetidos.

export const culturas = [...new Set(piezas.map((pieza) => pieza.cultura))];

export const periodos = [...new Set(piezas.map((pieza) => pieza.periodo))];

export const autores = [...new Set(piezas.map((pieza) => pieza.autor))];

export const departamentos = [
  ...new Set(piezas.map((pieza) => pieza.departamento)),
];
