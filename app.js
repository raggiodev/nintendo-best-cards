const franquicias = [
  {
    id: 'super-mario',
    nombre: 'Super Mario',
    descripcion: 'La franquicia más emblemática de Nintendo, con plataformas y spin-offs para todas las edades.',
    lanzamiento: 1985,
  },
  {
    id: 'the-legend-of-zelda',
    nombre: 'The Legend of Zelda',
    descripcion: 'Aventura, exploración y puzles en Hyrule junto a Link y la princesa Zelda.',
    lanzamiento: 1986,
  },
  {
    id: 'metroid',
    nombre: 'Metroid',
    descripcion: 'Acción y exploración sci-fi protagonizada por Samus Aran.',
    lanzamiento: 1986,
  },
  {
    id: 'kirby',
    nombre: 'Kirby',
    descripcion: 'Plataformas coloridas con habilidades copiables y gran accesibilidad.',
    lanzamiento: 1992,
  },
  {
    id: 'donkey-kong',
    nombre: 'Donkey Kong',
    descripcion: 'Aventuras de plataformas llenas de ritmo y desafíos en la jungla.',
    lanzamiento: 1981,
  },
  {
    id: 'pokemon',
    nombre: 'Pokémon',
    descripcion: 'Captura, entrenamiento y combates con criaturas en una de las sagas más populares del mundo.',
    lanzamiento: 1996,
  },
];

const personajes = [
  { nombre: 'Mario', franquicia: 'Super Mario', rol: 'Héroe principal' },
  { nombre: 'Luigi', franquicia: 'Super Mario', rol: 'Compañero y hermano de Mario' },
  { nombre: 'Peach', franquicia: 'Super Mario', rol: 'Princesa del Reino Champiñón' },
  { nombre: 'Bowser', franquicia: 'Super Mario', rol: 'Antagonista clásico' },
  { nombre: 'Link', franquicia: 'The Legend of Zelda', rol: 'Héroe de Hyrule' },
  { nombre: 'Zelda', franquicia: 'The Legend of Zelda', rol: 'Princesa y sabia' },
  { nombre: 'Samus Aran', franquicia: 'Metroid', rol: 'Cazarrecompensas espacial' },
  { nombre: 'Kirby', franquicia: 'Kirby', rol: 'Héroe rosado de Dream Land' },
  { nombre: 'Donkey Kong', franquicia: 'Donkey Kong', rol: 'Guardián de la selva' },
  { nombre: 'Pikachu', franquicia: 'Pokémon', rol: 'Pokémon icónico de tipo eléctrico' },
];

function marcarNavegacionActiva() {
  const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
  const enlaces = document.querySelectorAll('nav a[data-page]');

  enlaces.forEach((enlace) => {
    const objetivo = enlace.dataset.page;
    if (objetivo === paginaActual) {
      enlace.classList.add('active');
      enlace.setAttribute('aria-current', 'page');
    }
  });
}

function renderFranquicias() {
  const contenedor = document.querySelector('[data-franquicias-lista]');
  if (!contenedor) return;

  contenedor.innerHTML = franquicias
    .map(
      (franquicia) => `
        <article class="card">
          <h3>${franquicia.nombre}</h3>
          <p>${franquicia.descripcion}</p>
          <p class="meta">Lanzamiento: ${franquicia.lanzamiento}</p>
        </article>
      `,
    )
    .join('');
}

function renderPersonajes() {
  const contenedor = document.querySelector('[data-personajes-lista]');
  if (!contenedor) return;

  contenedor.innerHTML = personajes
    .map(
      (personaje) => `
        <article class="card">
          <h3>${personaje.nombre}</h3>
          <p><strong>Franquicia:</strong> ${personaje.franquicia}</p>
          <p>${personaje.rol}</p>
        </article>
      `,
    )
    .join('');
}

function inicializarFormularioContacto() {
  const formulario = document.querySelector('[data-contact-form]');
  const mensaje = document.querySelector('[data-contact-feedback]');

  if (!formulario || !mensaje) return;

  formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    const datos = new FormData(formulario);
    const nombre = String(datos.get('nombre') || '').trim();
    const email = String(datos.get('email') || '').trim();
    const consulta = String(datos.get('consulta') || '').trim();

    if (!nombre || !email || !consulta) {
      mensaje.textContent = 'Por favor, completá todos los campos antes de enviar.';
      mensaje.className = 'feedback error';
      return;
    }

    mensaje.textContent = `¡Gracias ${nombre}! Recibimos tu mensaje y te responderemos pronto.`;
    mensaje.className = 'feedback success';
    formulario.reset();
  });
}

function renderDestacadosInicio() {
  const contenedor = document.querySelector('[data-destacados]');
  if (!contenedor) return;

  const destacados = personajes.slice(0, 4);

  contenedor.innerHTML = destacados
    .map(
      (personaje) => `
        <article class="card">
          <h3>${personaje.nombre}</h3>
          <p>${personaje.franquicia}</p>
        </article>
      `,
    )
    .join('');
}

marcarNavegacionActiva();
renderFranquicias();
renderPersonajes();
inicializarFormularioContacto();
renderDestacadosInicio();
