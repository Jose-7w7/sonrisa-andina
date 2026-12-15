(function () {
  'use strict';

  const SA = window.SA;
  const selServicio = document.getElementById('servicio');
  const inpFecha = document.getElementById('fecha');
  const zona = document.getElementById('lista-horarios');
  const mensaje = document.getElementById('mensaje-horarios');
  const inpHora = document.getElementById('hora');
  const selTurno = document.getElementById('turno');
  const anuncio = document.getElementById('anuncio-cita');
  if (!SA || !selServicio || !inpFecha || !zona) return;

  let configuracion = null;

  document.addEventListener('DOMContentLoaded', iniciar);

  async function iniciar() {
    inpFecha.min = SA.fechaMinima();

    // Servicio preseleccionado desde el catálogo: contacto.html?servicio=limpieza-dental
    const pedido = new URLSearchParams(location.search).get('servicio');
    if (pedido && Array.from(selServicio.options).some(function (o) { return o.value === pedido; })) {
      selServicio.value = pedido;
    }

    selServicio.addEventListener('change', actualizar);
    inpFecha.addEventListener('change', actualizar);
    selTurno.addEventListener('change', verificarTurno);
    document.addEventListener('cita-enviada', limpiarHorarios);

    try {
      const respuesta = await fetch('data/horarios.json');
      if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
      configuracion = await respuesta.json();
      actualizar();
    } catch (error) {
      console.error('No se pudieron cargar los horarios:', error);
      mensaje.textContent = 'No pudimos cargar los horarios. Usa un servidor local (Live Server) o escribe tu turno preferido en el formulario.';
    }
  }

  function limpiarHorarios() {
    zona.textContent = '';
    inpHora.value = '';
    mensaje.textContent = 'Elige un servicio y una fecha para ver los horarios libres.';
  }

  function actualizar() {
    zona.textContent = '';
    inpHora.value = '';
    if (!configuracion) return;

    if (!selServicio.value) {
      mensaje.textContent = 'Primero elige un servicio.';
      return;
    }
    if (!inpFecha.value) {
      mensaje.textContent = 'Ahora elige una fecha para ver los horarios libres.';
      return;
    }

    const errorFecha = SA.mensajeFecha(inpFecha.value);
    if (errorFecha) {
      mensaje.textContent = errorFecha;
      return;
    }

    const resultado = SA.horariosDelDia(inpFecha.value, configuracion);
    if (resultado.estado === 'sin-atencion') {
      mensaje.textContent = 'Los domingos no hay atención. Elige otra fecha de lunes a sábado.';
      return;
    }

    const libres = SA.contarLibres(resultado.horarios);
    mensaje.textContent = libres === 0
      ? 'No quedan horarios libres el ' + SA.formatearFecha(inpFecha.value) + '. Prueba con otra fecha.'
      : 'Horarios del ' + SA.formatearFecha(inpFecha.value) + ': ' + libres + ' libre' + (libres === 1 ? '' : 's') + '. Elige uno.';

    resultado.horarios.forEach(function (h, i) {
      const etiqueta = document.createElement('label');
      etiqueta.className = 'chip-horario';

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'horario';
      radio.value = h.hora;
      radio.disabled = !h.libre;
      radio.id = 'horario-' + i;

      const texto = document.createElement('span');
      texto.textContent = h.hora;
      if (!h.libre) {
        const oc = document.createElement('span');
        oc.className = 'visually-hidden';
        oc.textContent = ' (ocupado)';
        texto.appendChild(oc);
      }

      radio.addEventListener('change', function () { elegir(h.hora); });
      etiqueta.append(radio, texto);
      zona.appendChild(etiqueta);
    });
  }

  function elegir(hora) {
    const turno = SA.turnoDeHora(hora);
    inpHora.value = hora;
    selTurno.value = turno;
    selTurno.dispatchEvent(new Event('input', { bubbles: true }));
    anuncio.textContent = 'Elegiste el ' + SA.formatearFecha(inpFecha.value) + ' a las ' + hora +
      ' (turno ' + (turno === 'manana' ? 'mañana' : 'tarde') + '). El formulario se completó con ese horario.';
  }

  function verificarTurno() {
    if (inpHora.value && SA.turnoDeHora(inpHora.value) !== selTurno.value) {
      inpHora.value = '';
      const marcado = zona.querySelector('input:checked');
      if (marcado) marcado.checked = false;
      anuncio.textContent = 'Cambiaste el turno; vuelve a elegir una hora libre.';
    }
  }
})();
