(function () {
  'use strict';

  const SA = (typeof module !== 'undefined' && typeof require === 'function')
    ? require('../js/citas-logica.js')
    : window.SA;


  const config = {
    horarioSemana: ['08:00', '09:00', '10:00', '11:00', '15:00', '16:00', '17:00', '18:00'],
    horarioSabado: ['08:00', '09:00', '10:00', '11:00', '12:00'],
    ocupadosPorDia: { '1': ['09:00', '16:00'], '6': ['09:00'] },
    ocupadosPorFecha: { '2026-12-14': ['10:00'] }
  };
  const hoy = new Date(2026, 10, 29);

  const casos = [
    ['fechaMinima: mañana de hoy', () => SA.fechaMinima(hoy) === '2026-11-30'],
    ['fechaMinima: cambio de año', () => SA.fechaMinima(new Date(2026, 11, 31)) === '2027-01-01'],
    ['esDomingo: 06/12/2026 es domingo', () => SA.esDomingo('2026-12-06') === true],
    ['esDomingo: 07/12/2026 es lunes', () => SA.esDomingo('2026-12-07') === false],
    ['parseFechaISO: rechaza 30 de febrero', () => SA.parseFechaISO('2026-02-30') === null],
    ['mensajeFecha: domingo se rechaza', () => SA.mensajeFecha('2026-12-06', hoy).includes('domingo')],
    ['mensajeFecha: fecha de hoy se rechaza', () => SA.mensajeFecha('2026-11-29', hoy).includes('anticipación')],
    ['mensajeFecha: martes 08/12 es válido', () => SA.mensajeFecha('2026-12-08', hoy) === ''],
    ['validarCelular: 912345678 válido', () => SA.validarCelular('912345678') === true],
    ['validarCelular: no empieza con 9', () => SA.validarCelular('812345678') === false],
    ['validarCelular: 8 dígitos inválido', () => SA.validarCelular('91234567') === false],
    ['validarEdad: 0 inválida', () => SA.validarEdad('0') === false],
    ['validarEdad: 1 y 100 válidas', () => SA.validarEdad('1') && SA.validarEdad('100')],
    ['validarEdad: 101 y 12.5 inválidas', () => !SA.validarEdad('101') && !SA.validarEdad('12.5')],
    ['validarNombre: acepta tildes', () => SA.validarNombre('María Ñahui') === true],
    ['validarNombre: rechaza números', () => SA.validarNombre('Ana123') === false],
    ['horariosDelDia: domingo sin atención', () => SA.horariosDelDia('2026-12-06', config).estado === 'sin-atencion'],
    ['horariosDelDia: fecha inválida', () => SA.horariosDelDia('hola', config).estado === 'invalida'],
    ['horariosDelDia: lunes 14/12 tiene 5 libres de 8', () => {
      const r = SA.horariosDelDia('2026-12-14', config);
      return r.estado === 'ok' && r.horarios.length === 8 && SA.contarLibres(r.horarios) === 5;
    }],
    ['horariosDelDia: 10:00 del 14/12 está ocupado', () => SA.horariosDelDia('2026-12-14', config).horarios.find((h) => h.hora === '10:00').libre === false],
    ['horariosDelDia: sábado usa horario corto', () => SA.horariosDelDia('2026-12-12', config).horarios.length === 5],
    ['turnoDeHora: 12:00 mañana, 13:00 tarde', () => SA.turnoDeHora('12:00') === 'manana' && SA.turnoDeHora('13:00') === 'tarde'],
    ['formatearFecha: 14/12/2026', () => SA.formatearFecha('2026-12-14') === '14/12/2026']
  ];

  let fallos = 0;
  const lista = (typeof document !== 'undefined') ? document.getElementById('resultados') : null;

  casos.forEach(function (caso) {
    let ok = false;
    try { ok = Boolean(caso[1]()); } catch (e) { ok = false; }
    if (!ok) fallos += 1;
    const texto = (ok ? '✔ ' : '✘ ') + caso[0];
    if (lista) {
      const li = document.createElement('li');
      li.className = ok ? 'ok' : 'mal';
      li.textContent = texto;
      lista.appendChild(li);
    } else {
      console.log(texto);
    }
  });

  const resumen = casos.length - fallos + ' de ' + casos.length + ' pruebas correctas';
  if (lista) {
    document.getElementById('resumen').textContent = resumen;
  } else {
    console.log('\n' + resumen);
    if (fallos > 0) process.exitCode = 1;
  }
})();
