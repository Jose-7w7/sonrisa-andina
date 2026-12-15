(function (raiz) {
  'use strict';

  const V = (typeof module !== 'undefined' && module.exports && typeof require === 'function')
    ? require('./validacion.js')
    : raiz.SA;

  /**
   * Horarios de un día con su estado libre/ocupado.
   * @param {string} fechaISO
   * @param {object} config
   * @returns {{estado:'invalida'|'sin-atencion'|'ok', horarios:Array<{hora:string,libre:boolean}>}}
   */
  function horariosDelDia(fechaISO, config) {
    const fecha = V.parseFechaISO(fechaISO);
    if (!fecha) return { estado: 'invalida', horarios: [] };

    const dia = fecha.getDay(); // 0 = domingo
    if (dia === 0) return { estado: 'sin-atencion', horarios: [] };

    const base = dia === 6 ? config.horarioSabado : config.horarioSemana;
    const ocupados = new Set([
      ...((config.ocupadosPorDia && config.ocupadosPorDia[String(dia)]) || []),
      ...((config.ocupadosPorFecha && config.ocupadosPorFecha[fechaISO]) || [])
    ]);

    return {
      estado: 'ok',
      horarios: base.map((hora) => ({ hora, libre: !ocupados.has(hora) }))
    };
  }


  function turnoDeHora(hora) {
    return parseInt(String(hora).split(':')[0], 10) < 13 ? 'manana' : 'tarde';
  }

  function contarLibres(horarios) {
    return horarios.filter((h) => h.libre).length;
  }

 
  function formatearFecha(fechaISO) {
    const f = V.parseFechaISO(fechaISO);
    if (!f) return '';
    const p = (n) => String(n).padStart(2, '0');
    return p(f.getDate()) + '/' + p(f.getMonth() + 1) + '/' + f.getFullYear();
  }

  const API = { horariosDelDia, turnoDeHora, contarLibres, formatearFecha };
  raiz.SA = Object.assign(raiz.SA || {}, API);
  if (typeof module !== 'undefined' && module.exports) module.exports = raiz.SA;
})(typeof window !== 'undefined' ? window : globalThis);
