# Portal de artículos — Trabajo final, Parte 1

**Aplicaciones en Internet** · Grado en Ingeniería Telemática · ETSIT, Universidad Politécnica de Cartagena · Curso 2026-27

Estilo e interactividad con JavaScript en el portal de lectura y clasificación de artículos:
búsqueda en vivo, ordenación, cambio entre vista de tarjetas y vista compacta, contador de
resultados y botón de restablecer. Todo sobre los artículos ya renderizados en la página, sin
recargarla.

- **Sitio publicado:** _pendiente_ (labit601.upct.es)
- **Autor:** Juan Pedro Martínez · trabajo individual

## Tecnologías

- HTML5
- CSS propio, sin frameworks (parte del `estilo.css` de la práctica 2)
- JavaScript puro (vanilla), sin librerías externas

## Estructura

```
portal/
├── index.html            Página principal con la lista de artículos
├── articulo.html         Vista de artículo completo
├── login.html            Inicio de sesión
├── registro.html         Crear cuenta
├── nuevo-articulo.html   Publicar un artículo
└── static/
    ├── articles.css      Estilos generales, vista de tarjetas y vista compacta
    ├── articulos.js      Búsqueda, ordenación, cambio de vista y restablecer
    └── img/              Imágenes de los artículos
```

## Organización del trabajo

El trabajo está dividido en tareas (T0–T17). Cada tarea es una issue de este repositorio con
sus criterios de aceptación.

**Convención de commits:** cada commit empieza por la tarea y cita su issue.

```
T10: búsqueda en vivo por título, autor y resumen (#11)
```

El primer commit contiene el HTML y las imágenes de partida **sin modificar**. Sirve de
línea base para ver, commit a commit, qué se ha cambiado.

## Cómo probarlo en local

Abrir `index.html` en el navegador. No hace falta servidor: no hay peticiones AJAX.
