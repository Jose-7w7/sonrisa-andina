(function () {
  'use strict';

  const SA = window.SA;
  const form = document.getElementById('form-cita');
  if (!SA || !form) return;

  const estado = document.getElementById('estado-form');


  const reglas = {
    nombre: function (v) {
      if (!v.trim()) return 'Escribe el nombre del paciente.';
      if (!SA.validarNombre(v)) return 'Usa solo letras, entre 3 y 60 caracteres.';
      return '';
    },
    edad: function (v) {
      if (!v.trim()) return 'Escribe la edad del paciente.';
      if (!SA.validarEdad(v)) return 'La edad debe ser un número entero de 1 a 100.';
      return '';
    },
    celular: function (v) {
      if (!v.trim()) return 'Escribe un celular de contacto.';
      if (!SA.validarCelular(v)) return 'El celular tiene 9 dígitos y empieza con 9 (ejemplo ficticio: 912345678).';
      return '';
    },
    servicio: function (v) { return v ? '' : 'Elige el servicio de interés.'; },
    fecha: function (v) { return SA.mensajeFecha(v); },
    turno: function (v) { return v ? '' : 'Elige mañana o tarde.'; },
    comentarios: function (v) { return v.length > 300 ? 'Máximo 300 caracteres.' : ''; }
  };

  form.noValidate = true;

  function validarCampo(nombre) {
    const campo = form.elements[nombre];
    const error = document.getElementById('error-' + nombre);
    if (!campo || !error) return true;
    const mensaje = reglas[nombre](campo.value);
    error.textContent = mensaje;
    if (mensaje) {
      campo.setAttribute('aria-invalid', 'true');
      return false;
    }
    campo.removeAttribute('aria-invalid');
    return true;
  }


  Object.keys(reglas).forEach(function (nombre) {
    const campo = form.elements[nombre];
    if (!campo) return;
    campo.addEventListener('blur', function () { validarCampo(nombre); });
    campo.addEventListener('input', function () {
      if (campo.getAttribute('aria-invalid') === 'true') validarCampo(nombre);
    });
    campo.addEventListener('change', function () { validarCampo(nombre); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    estado.textContent = '';

    const invalidos = Object.keys(reglas).filter(function (n) { return !validarCampo(n); });

    if (invalidos.length > 0) {
      const aviso = document.createElement('p');
      aviso.className = 'fallo mb-0';
      aviso.textContent = 'Revisa el formulario: hay ' + invalidos.length + ' campo' +
        (invalidos.length === 1 ? '' : 's') + ' por corregir.';
      estado.appendChild(aviso);
      form.elements[invalidos[0]].focus();
      return;
    }

  
    const hora = form.elements.hora.value;
    const textoServicio = form.elements.servicio.selectedOptions[0].textContent;
    const turno = form.elements.turno.value === 'manana' ? 'mañana' : 'tarde';

    const caja = document.createElement('p');
    caja.className = 'exito mb-0';
    caja.textContent = 'Solicitud registrada (simulación). Servicio: ' + textoServicio +
      '. Fecha: ' + SA.formatearFecha(form.elements.fecha.value || '') +
      (hora ? ' a las ' + hora : ' (turno ' + turno + ')') +
      '. Esta demostración no envía datos reales: en una clínica real recibirías una confirmación por WhatsApp.';
    estado.appendChild(caja);

    form.reset();
    Object.keys(reglas).forEach(function (n) {
      const c = form.elements[n];
      if (c) c.removeAttribute('aria-invalid');
      const er = document.getElementById('error-' + n);
      if (er) er.textContent = '';
    });
    document.dispatchEvent(new Event('cita-enviada'));
    caja.setAttribute('tabindex', '-1');
    caja.focus();
  });
})();
