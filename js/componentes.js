(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    iniciarAcordeones();
    iniciarCarruseles();
    iniciarLightbox();
  });


  function iniciarAcordeones() {
    document.querySelectorAll('[data-acordeon]').forEach(function (acordeon) {
      const botones = Array.from(acordeon.querySelectorAll('.acordeon-boton'));

      botones.forEach(function (boton, i) {
        const panel = document.getElementById(boton.getAttribute('aria-controls'));
        if (!panel) return;

        boton.addEventListener('click', function () {
          const abierto = boton.getAttribute('aria-expanded') === 'true';
          boton.setAttribute('aria-expanded', String(!abierto));
          panel.hidden = abierto;
        });

        // Flechas, Inicio y Fin mueven el foco entre preguntas
        boton.addEventListener('keydown', function (e) {
          let destino = null;
          if (e.key === 'ArrowDown') destino = botones[(i + 1) % botones.length];
          else if (e.key === 'ArrowUp') destino = botones[(i - 1 + botones.length) % botones.length];
          else if (e.key === 'Home') destino = botones[0];
          else if (e.key === 'End') destino = botones[botones.length - 1];
          if (destino) { e.preventDefault(); destino.focus(); }
        });
      });
    });
  }


  function iniciarCarruseles() {
    document.querySelectorAll('[data-carrusel]').forEach(function (carrusel) {
      const slides = Array.from(carrusel.querySelectorAll('.carrusel-slide'));
      const anterior = carrusel.querySelector('[data-anterior]');
      const siguiente = carrusel.querySelector('[data-siguiente]');
      const indicador = carrusel.querySelector('.carrusel-indicador');
      if (slides.length === 0 || !anterior || !siguiente) return;

      let actual = 0;

      function mostrar(n) {
        actual = (n + slides.length) % slides.length;
        slides.forEach(function (s, i) { s.hidden = i !== actual; });
        if (indicador) indicador.textContent = (actual + 1) + ' de ' + slides.length;
      }

      anterior.addEventListener('click', function () { mostrar(actual - 1); });
      siguiente.addEventListener('click', function () { mostrar(actual + 1); });


      carrusel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(actual - 1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(actual + 1); }
      });

      mostrar(0);
    });
  }


  function iniciarLightbox() {
    const dialogo = document.getElementById('lightbox');
    const items = Array.from(document.querySelectorAll('.galeria-item'));
    if (!dialogo || items.length === 0 || typeof dialogo.showModal !== 'function') return;

    const imagen = document.getElementById('lb-img');
    const pie = document.getElementById('lb-texto');
    const cerrar = document.getElementById('lb-cerrar');
    const anterior = document.getElementById('lb-anterior');
    const siguiente = document.getElementById('lb-siguiente');
    let indice = 0;
    let origen = null;

    function mostrar(n) {
      indice = (n + items.length) % items.length;
      const img = items[indice].querySelector('img');
      imagen.src = img.currentSrc || img.src;
      imagen.alt = img.alt;
      pie.textContent = (indice + 1) + ' de ' + items.length + ' · ' + img.alt;
    }

    items.forEach(function (item, i) {
      item.addEventListener('click', function () {
        origen = item;
        mostrar(i);
        dialogo.showModal();
        cerrar.focus();
      });
    });

    cerrar.addEventListener('click', function () { dialogo.close(); });
    anterior.addEventListener('click', function () { mostrar(indice - 1); });
    siguiente.addEventListener('click', function () { mostrar(indice + 1); });

    dialogo.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(indice - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(indice + 1); }
    });


    dialogo.addEventListener('click', function (e) {
      if (e.target === dialogo) dialogo.close();
    });


    dialogo.addEventListener('close', function () {
      if (origen) origen.focus();
    });
  }
})();
