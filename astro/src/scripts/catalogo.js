// catalogo.js

// Controla la busqueda, los filtros y la paginacion.

import { normalizar } from "./normalizar.js";

// Elementos del catalogo.

const campo = document.querySelector("#buscar");

const items = [...document.querySelectorAll(".rejilla > li")].filter(
  (item) => item instanceof HTMLElement,
);

const botones = [
  ...document.querySelectorAll("button[data-grupo][data-valor]"),
].filter((boton) => boton instanceof HTMLButtonElement);

const conteoNumero = document.querySelector("#conteo-numero");

const conteoTexto = document.querySelector("#conteo-texto");

const resultados = document.querySelector("#resultados");

const sinResultados = document.querySelector("#sin-resultados");

const limpiarFiltros = document.querySelector("#limpiar-filtros");

// Elementos de la paginacion.

const paginacion = document.querySelector("#paginacion");

const anterior = document.querySelector("#pagina-anterior");

const siguiente = document.querySelector("#pagina-siguiente");

const numeros = [
  ...document.querySelectorAll("#paginacion button[data-pagina]"),
].filter((boton) => boton instanceof HTMLButtonElement);

// Cantidad de piezas por pagina.

const cantidadConfigurada = Number(
  paginacion?.getAttribute("data-por-pagina") ?? 9,
);

const POR_PAGINA =
  Number.isInteger(cantidadConfigurada) && cantidadConfigurada > 0
    ? cantidadConfigurada
    : 9;

// Estado inicial del catalogo.

const estado = {
  texto: "",

  cultura: "Todos",

  periodo: "Todos",

  autor: "Todos",

  pagina: 1,
};

let totalPaginas = 1;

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

// Actualizar los controles de paginacion.

function actualizarPaginacion() {
  if (paginacion instanceof HTMLElement) {
    paginacion.hidden = totalPaginas <= 1;
  }

  if (anterior instanceof HTMLButtonElement) {
    anterior.disabled = estado.pagina <= 1;
  }

  if (siguiente instanceof HTMLButtonElement) {
    siguiente.disabled = estado.pagina >= totalPaginas;
  }

  numeros.forEach((boton) => {
    const pagina = Number(boton.dataset.pagina);

    // Ocultar las paginas que ya no son necesarias.

    boton.hidden = pagina > totalPaginas;

    // Identificar la pagina seleccionada.

    if (pagina === estado.pagina && !boton.hidden) {
      boton.setAttribute("aria-current", "page");
    } else {
      boton.removeAttribute("aria-current");
    }
  });
}

// Mostrar las piezas correspondientes.

function mostrar() {
  // Obtener todas las coincidencias.

  const coincidencias = items.filter(cumple);

  const cantidad = coincidencias.length;

  // Calcular la cantidad de paginas disponibles.

  totalPaginas = Math.max(
    1,

    Math.ceil(cantidad / POR_PAGINA),
  );

  // Evitar paginas fuera del rango disponible.

  estado.pagina = Math.max(
    1,

    Math.min(estado.pagina, totalPaginas),
  );

  // Calcular el rango de la pagina actual.

  const inicio = (estado.pagina - 1) * POR_PAGINA;

  const fin = inicio + POR_PAGINA;

  // Seleccionar las piezas de la pagina actual.

  const piezasVisibles = new Set(coincidencias.slice(inicio, fin));

  // Mostrar solamente las piezas seleccionadas.

  items.forEach((item) => {
    item.hidden = !piezasVisibles.has(item);
  });

  // Actualizar el conteo total de coincidencias.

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

  actualizarPaginacion();
}

// Buscar mientras el usuario escribe.

if (campo instanceof HTMLInputElement) {
  campo.addEventListener("input", () => {
    estado.texto = normalizar(campo.value);

    // Regresar a la primera pagina.

    estado.pagina = 1;

    mostrar();
  });
}

// Activar los botones de filtros.

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    const grupo = boton.dataset.grupo;

    const valor = boton.dataset.valor ?? "Todos";

    if (grupo === "cultura") {
      estado.cultura = valor;
    } else if (grupo === "periodo") {
      estado.periodo = valor;
    } else if (grupo === "autor") {
      estado.autor = valor;
    } else {
      return;
    }

    // Desactivar los botones del mismo grupo.

    botones.forEach((otroBoton) => {
      if (otroBoton.dataset.grupo === grupo) {
        otroBoton.setAttribute(
          "aria-pressed",

          "false",
        );
      }
    });

    // Activar el filtro seleccionado.

    boton.setAttribute("aria-pressed", "true");

    // Regresar a la primera pagina.

    estado.pagina = 1;

    mostrar();
  });
});

// Boton anterior.

if (anterior instanceof HTMLButtonElement) {
  anterior.addEventListener("click", () => {
    if (estado.pagina > 1) {
      estado.pagina--;

      mostrar();
    }
  });
}

// Boton siguiente.

if (siguiente instanceof HTMLButtonElement) {
  siguiente.addEventListener("click", () => {
    if (estado.pagina < totalPaginas) {
      estado.pagina++;

      mostrar();
    }
  });
}

// Botones numerados.

numeros.forEach((boton) => {
  boton.addEventListener("click", () => {
    const pagina = Number(boton.dataset.pagina);

    if (Number.isInteger(pagina) && pagina >= 1 && pagina <= totalPaginas) {
      estado.pagina = pagina;

      mostrar();
    }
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

// Mostrar el estado inicial del catalogo.

mostrar();
