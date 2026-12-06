## Taller 1 - Datos reales desde la API

### Coleccion MET

Coleccion MET es una aplicacion web desarrollada

con Astro que permite explorar las piezas del

Museo Metropolitano de Arte y que tiene como

objetivo facilitar la creacion de recorridos

tematicos.

### Reto UI

Permitir la creacion de recorridos tematicos

mediante la busqueda de piezas en un catalogo

extenso.

### API utilizada

The Metropolitan Museum of Art Collection API.

Endpoint de busqueda:

https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=sunflowers

Endpoint de detalle:

https://collectionapi.metmuseum.org/public/collection/v1/objects/{id}

### Adaptacion de los datos

| Variable del proyecto | Campo de la API | Descripcion |

|---|---|---|

| id | objectID | Identificador de la pieza |

| titulo | title | Titulo de la pieza |

| autor | artistDisplayName | Nombre del autor |

| cultura | culture | Cultura de origen |

| periodo | period / objectDate | Periodo o fecha historica |

| departamento | department | Departamento del museo |

| imagen | primaryImageSmall / primaryImage | Imagen de la pieza |

### Funcionalidades implementadas

- Servicio centralizado para consultar la API.

- Adaptacion de los datos al modelo del proyecto.

- Consulta inicial relacionada con girasoles.

- Recuperacion de hasta 45 piezas.

- Portada con tres piezas destacadas.

- Catalogo con datos reales.

- Generacion de opciones de filtros mediante new Set().

- Paginas de detalle mediante getStaticPaths().

- Datos de respaldo ante fallos de la API.

- Imagen alternativa para piezas sin fotografia.

- Diseno adaptable a dispositivos moviles.

- Componentes reutilizables.

### Control de errores

El servicio api.js utiliza fetch, async/await,

response.ok, try/catch y un tiempo maximo de

espera de 8000 milisegundos por solicitud.

Cuando no es posible recuperar las piezas,

se utilizan los datos de respaldo definidos

en datos-de-prueba.js.

### Identidad visual

La aplicacion utiliza una paleta de colores

en la que predominan el azul, el gris y el blanco.

### Tecnologias utilizadas

- Astro

- JavaScript

- TypeScript

- HTML5

- CSS3

- API REST

- Git

- GitHub

- GitHub Pages

### Ejecucion local

```bash

cd astro

npm ci

npm run dev

```

### Compilacion

```bash

npm run build

```

### Vista previa de la compilacion

```bash

npm run preview

```

### Publicacion

```bash

npm run deploy

```

Los archivos compilados se publican en la

rama gh-pages del repositorio.

### Funcionalidades pendientes para el Taller 2

- Buscador interactivo.

- Funcionamiento de los filtros.

- Conteo dinamico de resultados.

- Paginacion.

- Almacenamiento mediante localStorage.

- Creacion de recorridos tematicos.
