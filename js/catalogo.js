(function () {
  'use strict';

  const contenedor = document.getElementById('lista-servicios');
  if (!contenedor) return;

  const zonaFiltros = document.getElementById('filtros');
  const estado = document.getElementById('estado-catalogo');
  const zonaError = document.getElementById('error-catalogo');

  let servicios = [];
  let categoriaActiva = 'Todos';

  document.addEventListener('DOMContentLoaded', cargar);

  async function cargar() {
    try {
      const respuesta = await fetch('data/productos.json');
      if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
      const datos = await respuesta.json();
      if (!datos || !Array.isArray(datos.servicios)) throw new Error('Formato de datos no válido');

      servicios = datos.servicios;
      construirFiltros();

      // ?cat=Estética en la URL preselecciona el filtro
      const pedida = new URLSearchParams(location.search).get('cat');
      if (pedida && categorias().includes(pedida)) categoriaActiva = pedida;

      actualizarBotones();
      pintar();
    } catch (error) {
      mostrarError(error);
    }
  }

  function categorias() {
    return ['Todos'].concat(Array.from(new Set(servicios.map(function (s) { return s.categoria; }))));
  }

  function construirFiltros() {
    zonaFiltros.textContent = '';
    categorias().forEach(function (cat) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-outline-primary';
      b.textContent = cat;
      b.dataset.categoria = cat;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        categoriaActiva = cat;
        actualizarBotones();
        pintar();
      });
      zonaFiltros.appendChild(b);
    });
  }

  function actualizarBotones() {
    zonaFiltros.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.categoria === categoriaActiva));
    });
  }

  function formatearPrecio(valor) {
    return 'S/ ' + Number(valor).toLocaleString('es-PE');
  }

  function pintar() {
    const visibles = servicios.filter(function (s) {
      return categoriaActiva === 'Todos' || s.categoria === categoriaActiva;
    });

    contenedor.textContent = '';
    visibles.forEach(function (s) { contenedor.appendChild(crearTarjeta(s)); });

    estado.textContent = 'Mostrando ' + visibles.length + ' de ' + servicios.length + ' servicios' +
      (categoriaActiva === 'Todos' ? '.' : ' de la categoría ' + categoriaActiva + '.');
  }

  function crearTarjeta(s) {
    const li = document.createElement('li');
    const tarjeta = document.createElement('article');
    tarjeta.className = 'card';

    const img = document.createElement('img');
    img.className = 'card-img-top';
    img.src = s.icono;
    img.alt = '';
    img.width = 240;
    img.height = 160;
    img.loading = 'lazy';

    const cuerpo = document.createElement('div');
    cuerpo.className = 'card-body';

    const cat = document.createElement('span');
    cat.className = 'etiqueta-cat';
    cat.textContent = s.categoria;

    const titulo = document.createElement('h3');
    titulo.className = 'card-title';
    titulo.textContent = s.nombre;

    const desc = document.createElement('p');
    desc.className = 'mb-1';
    desc.textContent = s.descripcion;

    const precio = document.createElement('p');
    precio.className = 'precio';
    precio.textContent = 'Desde ' + formatearPrecio(s.precioDesde);
    if (s.unidad) {
      const u = document.createElement('small');
      u.textContent = ' ' + s.unidad;
      precio.appendChild(u);
    }

    const enlace = document.createElement('a');
    enlace.className = 'btn btn-primary';
    enlace.href = 'contacto.html?servicio=' + encodeURIComponent(s.id) + '#cita';
    enlace.textContent = 'Reservar cita';
    const oculto = document.createElement('span');
    oculto.className = 'visually-hidden';
    oculto.textContent = ' para ' + s.nombre;
    enlace.appendChild(oculto);

    cuerpo.append(cat, titulo, desc, precio, enlace);
    tarjeta.append(img, cuerpo);
    li.appendChild(tarjeta);
    return li;
  }

  function mostrarError(error) {
    console.error('No se pudo cargar el catálogo:', error);
    contenedor.textContent = '';
    estado.textContent = '';
    zonaError.hidden = false;
    zonaError.textContent = 'No pudimos cargar los servicios. Si abriste el archivo haciendo doble clic, ' +
      'usa un servidor local (por ejemplo la extensión Live Server de VS Code) o revisa tu conexión e inténtalo de nuevo.';
  }
})();
