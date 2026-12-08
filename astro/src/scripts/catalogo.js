// catalogo.js

// Controla la busqueda y los filtros del catalogo MET.

import { normalizar } from "./normalizar.js";

// Obtener los elementos del catalogo.

const campo = document.querySelector("#buscar");

const items = [...document.querySelectorAll(".rejilla > li")];

const botones = [
  ...document.querySelectorAll("button[data-grupo][data-valor]"),
];

const conteoNumero = document.querySelector("#conteo-numero");

const conteoTexto = document.querySelector("#conteo-texto");

const resultados = document.querySelector("#resultados");

const sinResultados = document.querySelector("#sin-resultados");

const limpiarFiltros = document.querySelector("#limpiar-filtros");

// Estado inicial del catalogo.

const estado = {
  texto: "",

  cultura: "Todos",

  periodo: "Todos",

  autor: "Todos",

  pagina: 1,
};

/**

* Comprueba si una pieza cumple las condiciones.

* @param {HTMLElement} item

* @returns {boolean}

*/

function cumple(item) {
  const porTexto = normalizar(item.dataset.buscar ?? "").includes(estado.texto);

  const porCultura =
    estado.cultura === "Todos" || item.dataset.cultura === estado.cultura;

  const porPeriodo =
    estado.periodo === "Todos" || item.dataset.periodo === estado.periodo;

  const porAutor =
    estado.autor === "Todos" || item.dataset.autor === estado.autor;

  return porTexto && porCultura && porPeriodo && porAutor;
}

// Mostrar las piezas que cumplen las condiciones.

function mostrar() {
  let cantidad = 0;

  items.forEach((item) => {
    if (!(item instanceof HTMLElement)) return;

    const coincide = cumple(item);

    item.hidden = !coincide;

    if (coincide) {
      cantidad++;
    }
  });

  // Actualizar el conteo.

  if (conteoNumero) {
    conteoNumero.textContent = String(cantidad);
  }

  if (conteoTexto) {
    conteoTexto.textContent =
      cantidad === 1 ? "pieza encontrada" : "piezas encontradas";
  }

  // Mostrar u ocultar los resultados.

  if (resultados instanceof HTMLElement) {
    resultados.hidden = cantidad === 0;
  }

  // Mostrar el estado vacio.

  if (sinResultados instanceof HTMLElement) {
    sinResultados.hidden = cantidad !== 0;
  }
}

// Buscar mientras el usuario escribe.

if (campo instanceof HTMLInputElement) {
  campo.addEventListener("input", () => {
    estado.texto = normalizar(campo.value);

    estado.pagina = 1;

    mostrar();
  });
}

// Activar los botones de filtros.

botones.forEach((boton) => {
  if (!(boton instanceof HTMLButtonElement)) return;

  boton.addEventListener("click", () => {
    const grupo = boton.dataset.grupo;

    const valor = boton.dataset.valor ?? "Todos";

    // Actualizar el filtro correspondiente.

    if (grupo === "cultura") {
      estado.cultura = valor;
    } else if (grupo === "periodo") {
      estado.periodo = valor;
    } else if (grupo === "autor") {
      estado.autor = valor;
    } else {
      return;
    }

    // Desactivar los otros botones del mismo grupo.

    botones.forEach((otroBoton) => {
      if (
        otroBoton instanceof HTMLButtonElement &&
        otroBoton.dataset.grupo === grupo
      ) {
        otroBoton.setAttribute(
          "aria-pressed",

          "false",
        );
      }
    });

    // Activar el boton seleccionado.

    boton.setAttribute("aria-pressed", "true");

    estado.pagina = 1;

    mostrar();
  });
});

// Restablecer la busqueda y los filtros.

function limpiar() {
  estado.texto = "";

  estado.cultura = "Todos";

  estado.periodo = "Todos";

  estado.autor = "Todos";

  estado.pagina = 1;

  if (campo instanceof HTMLInputElement) {
    campo.value = "";
  }

  botones.forEach((boton) => {
    if (!(boton instanceof HTMLButtonElement)) return;

    boton.setAttribute(
      "aria-pressed",

      boton.dataset.valor === "Todos" ? "true" : "false",
    );
  });

  mostrar();

  if (campo instanceof HTMLInputElement) {
    campo.focus();
  }
}

// Activar el boton de limpieza.

if (limpiarFiltros) {
  limpiarFiltros.addEventListener("click", limpiar);
}

// Mostrar el estado inicial.

mostrar();
