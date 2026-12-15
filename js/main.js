(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    iniciarMenu();
    marcarPaginaActiva();
    iniciarTamanoLetra();
    const anio = document.getElementById('anio');
    if (anio) anio.textContent = String(new Date().getFullYear());
  });


  function iniciarMenu() {
    const boton = document.querySelector('.navbar-toggler');
    const menu = document.getElementById('menu-principal');
    if (!boton || !menu) return;

    function abrir() {
      menu.classList.add('show');
      boton.setAttribute('aria-expanded', 'true');
      boton.setAttribute('aria-label', 'Cerrar menú de navegación');
    }
    function cerrar(devolverFoco) {
      menu.classList.remove('show');
      boton.setAttribute('aria-expanded', 'false');
      boton.setAttribute('aria-label', 'Abrir menú de navegación');
      if (devolverFoco) boton.focus();
    }

    boton.addEventListener('click', function () {
      if (menu.classList.contains('show')) cerrar(false); else abrir();
    });


    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('show')) cerrar(true);
    });

  
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) cerrar(false);
    });


    const mq = window.matchMedia('(min-width: 992px)');
    const alCambiar = function (ev) { if (ev.matches) cerrar(false); };
    if (mq.addEventListener) mq.addEventListener('change', alCambiar);
  }


  function marcarPaginaActiva() {
    const actual = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('#menu-principal .nav-link').forEach(function (a) {
      const destino = (a.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      if (destino === actual) a.setAttribute('aria-current', 'page');
    });
  }


  function iniciarTamanoLetra() {
    const boton = document.getElementById('btn-letra');
    if (!boton) return;
    boton.addEventListener('click', function () {
      const activo = document.documentElement.classList.toggle('texto-grande');
      boton.setAttribute('aria-pressed', String(activo));
      boton.textContent = activo ? 'Letra normal' : 'Letra grande';
    });
  }
})();
