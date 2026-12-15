(function (raiz) {
  'use strict';


  const PATRONES = {
   
    nombre: /^\p{L}[\p{L} '.-]{2,59}$/u,
    
    celular: /^9\d{8}$/,
    
    edad: /^(?:[1-9]|[1-9]\d|100)$/
  };

  function validarNombre(valor) { return PATRONES.nombre.test(String(valor).trim()); }
  function validarCelular(valor) { return PATRONES.celular.test(String(valor).trim()); }
  function validarEdad(valor) { return PATRONES.edad.test(String(valor).trim()); }

 
  function parseFechaISO(texto) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto || '');
    if (!m) return null;
    const anio = Number(m[1]);
    const mes = Number(m[2]);
    const dia = Number(m[3]);
    const fecha = new Date(anio, mes - 1, dia);
    if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) return null;
    return fecha;
  }

  function aISO(fecha) {
    const p = (n) => String(n).padStart(2, '0');
    return fecha.getFullYear() + '-' + p(fecha.getMonth() + 1) + '-' + p(fecha.getDate());
  }

  function esDomingo(textoISO) {
    const f = parseFechaISO(textoISO);
    return f !== null && f.getDay() === 0;
  }

 
  function fechaMinima(hoy) {
    const base = hoy || new Date();
    return aISO(new Date(base.getFullYear(), base.getMonth(), base.getDate() + 1));
  }


  function mensajeFecha(textoISO, hoy) {
    if (!textoISO) return 'Elige una fecha para tu cita.';
    if (!parseFechaISO(textoISO)) return 'La fecha no es válida.';
    if (textoISO < fechaMinima(hoy)) return 'Elige una fecha con al menos 1 día de anticipación.';
    if (esDomingo(textoISO)) return 'Los domingos no hay atención. Elige de lunes a sábado.';
    return '';
  }

  const API = { PATRONES, validarNombre, validarCelular, validarEdad, parseFechaISO, aISO, esDomingo, fechaMinima, mensajeFecha };
  raiz.SA = Object.assign(raiz.SA || {}, API);
  if (typeof module !== 'undefined' && module.exports) module.exports = raiz.SA;
})(typeof window !== 'undefined' ? window : globalThis);
