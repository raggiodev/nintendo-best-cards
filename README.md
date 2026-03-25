# Nintendo Best Cards

Sitio web estático para explorar franquicias y personajes icónicos de Nintendo.

## Mejoras implementadas

- Navegación lateral con estado activo por página.
- Sección de inicio con personajes destacados.
- Listados completos de franquicias y personajes renderizados dinámicamente con JavaScript.
- Formulario de contacto funcional con validación básica en cliente.
- Estilos renovados y diseño responsive.

## Estructura

- `index.html`: portada del proyecto.
- `pages/franquicias.html`: listado de franquicias.
- `pages/personajes.html`: listado de personajes.
- `pages/contacto.html`: formulario de contacto.
- `app.js`: lógica de render dinámico e interacción.
- `styles.css`: estilos globales.

## Cómo ejecutar

Como es un proyecto estático, podés abrir `index.html` directamente en el navegador.
Si preferís levantar un servidor local:

```bash
python3 -m http.server 8000
```

Luego visitá `http://localhost:8000`.
