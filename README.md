# Portal de artículos — Trabajo final, Parte 1

**Aplicaciones en Internet** · Grado en Ingeniería Telemática · ETSIT, Universidad Politécnica de Cartagena · Curso 2026-27

Portal de lectura y clasificación de artículos con estilo propio y JavaScript para explorar la
lista sin recargar la página: búsqueda en vivo, ordenación, dos vistas (tarjetas y compacta),
contador de resultados y botón para volver al estado inicial.

- **Sitio publicado:** [labit601.upct.es/~ai4/Trabajo Primera Parte](http://labit601.upct.es/~ai4/Trabajo%20Primera%20Parte/index.html)
- **Autor:** Juan Pedro Martínez · trabajo individual

## Funcionalidades

| Control | Qué hace |
|---|---|
| **Buscar artículo** | Filtra mientras escribes por título, autor y resumen. No distingue mayúsculas ni tildes (`Lucía` = `lucia`). |
| **Ordenar por** | Más recientes · Más antiguos · Título A-Z · Autor A-Z. Recoloca los artículos en la página. |
| **Vista de tarjetas / compacta** | Tarjetas con imagen y resumen, o una fila por artículo con título, autor y fecha. El botón activo queda marcado. |
| **Contador** | «Encontrados X de Y», con un mensaje cuando ningún artículo coincide. |
| **Restablecer vista** | Vacía la búsqueda, vuelve a ordenar por fecha (más reciente primero) y activa las tarjetas. |

Búsqueda, orden y vista son independientes: cambiar una no deshace las otras.

Además del listado, el sitio incluye la vista de artículo completo y los formularios de
inicio de sesión, registro y publicación de un artículo nuevo (solo maquetación, sin envío
real). El diseño se adapta a pantallas estrechas (≤ 768 px).

## Tecnologías

- HTML5 semántico, validado en el W3C
- CSS propio, sin frameworks (parte del `estilo.css` de la práctica 2)
- JavaScript puro (vanilla), sin librerías externas

## Estructura

```
portal/
├── index.html                    Página principal con la lista de artículos
├── articulo.html                 Vista de artículo completo
├── login.html                    Inicio de sesión
├── registro.html                 Crear cuenta
├── nuevo-articulo.html           Publicar un artículo
├── terminos-y-condiciones.html   Términos enlazados desde el registro
└── static/
    ├── articles.css              Estilos generales, vista de tarjetas, vista compacta y móvil
    ├── articulos.js              Búsqueda, ordenación, cambio de vista y restablecer
    └── img/                      Imágenes de los artículos
```

## Cómo funciona

Todo trabaja sobre los artículos que ya están en el HTML; no hay peticiones al servidor.

- **HTML:** cada `<article>` marca sus datos con clases (`card-title`, `card-author`,
  `card-date`, `card-summary`) y los controles tienen `id` propio.
- **JavaScript:** lee esos datos de cada artículo, oculta los que no coinciden con el atributo
  `hidden`, reordena moviendo los nodos dentro de `#lista-articulos` y cambia de vista
  poniendo o quitando una clase.
- **CSS:** contiene las dos vistas. La compacta se activa con la clase `vista-compacta` en el
  contenedor, y el botón de la vista activa se resalta con `aria-pressed="true"`.

## Cómo probarlo en local

Abrir `index.html` en el navegador. No hace falta servidor.

## Organización del trabajo

El trabajo está dividido en tareas (T0–T17). Cada tarea es una
[issue](https://github.com/jpMartinezDev/portal-articulos/issues?q=is%3Aissue) de este
repositorio con sus criterios de aceptación, y cada commit empieza por la tarea y cita su issue:

```
T13: cambio de vista con aria-pressed y estilo del botón activo. Closes #14
```

El primer commit contiene el HTML y las imágenes de partida **sin modificar**. Sirve de línea
base para ver, commit a commit, qué se ha cambiado.
