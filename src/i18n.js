/* English / Spanish strings shared by the intro page and the game.
   Static text: data-i18n="key" (text), data-i18n-aria="key" (aria-label), data-i18n-content="key" (meta content).
   Language buttons: any element with data-lang="en|es". The choice is remembered in localStorage. */
(function (g) {
  'use strict';
  const pl = (n, one, many) => n === 1 ? one : many;
  const DICT = {
    en: {
      language: 'Language',
      /* intro */
      heroAria: 'A billiards table in a garage at dusk',
      heroSvgAria: 'A blue-cloth carom billiards table under a pendant lamp in a Florida garage, with the roll-up door open on a palm-lined sunset',
      metaDesc: 'Garage Billiards: practise three-cushion billiards on your phone with real spin and cushion physics.',
      play: 'Play', addHome: 'Add to Home Screen', gotIt: 'Got it',
      helpIOS: 'Tap the Share button at the bottom of Safari, then choose Add to Home Screen. Open Garage Billiards from the new icon to play full screen.',
      helpAndroid: 'Open the browser menu (the three dots), then choose Install app or Add to Home screen. Open Garage Billiards from the new icon to play full screen.',
      helpOther: 'In your browser, open the menu or the address bar install icon and choose Install or Add to Home screen.',
      /* game */
      tableAria: 'Billiards table. Drag to aim the cue ball.', controlsAria: 'Shot controls',
      home: 'Home', menu: 'Menu', tipAria: 'Cue tip position on the cue ball',
      power: 'Power', shoot: 'Shoot', centreHit: 'Centre hit', retryShot: 'Retry shot', nextShot: 'Next shot', skip: 'Skip', close: 'Close',
      sessionStats: 'Session stats', points: 'Points', run: 'Run', bestRun: 'Best run',
      practice: 'Practice', retrySame: 'Retry same shot', newLayout: 'New layout', openingPos: 'Opening position',
      aimLine: 'Aim line', pathTrail: 'Path trail', diamondNums: 'Diamond numbers', squirt: 'Cue deflection',
      playback: 'Playback', playbackAria: 'Playback speed',
      helpNote: 'Turn off the aim line to practise reading the shot yourself. Drag on the table to aim; the farther your finger is from the cue ball, the finer the control. Keys: arrows aim, Space shoots, R retries, N new layout.',
      fullScreen: 'Full screen', enterFS: 'Enter full screen', exitFS: 'Exit full screen', installApp: 'Install app',
      fsStandalone: 'You are already running full screen.',
      fsCan: 'Install the app from your browser menu (Add to Home screen) to always start full screen.',
      fsError: 'Your browser would not enter full screen. Try Add to Home screen instead.',
      fsIOS: 'Safari cannot hide its toolbar. Tap Share, then Add to Home Screen, and open the game from that icon to play full screen.',
      fsOther: 'Add this page to your home screen from the browser menu to play full screen.',
      shotReport: 'Shot report',
      reportEmpty: 'Take a shot. Each cushion contact is listed here in diamonds, so you can compare it with your diamond system.',
      reportNote: 'Diamonds are counted from the left corner on the long rails (0 to 8) and from the bottom corner on the short rails (0 to 4). Three cushions must be touched before the second ball.',
      rotate: 'Turn your phone sideways to play', backHome: 'Back to home',
      /* game, dynamic */
      balls: ['White', 'Yellow', 'Red'],
      walls: { left: 'left short rail', right: 'right short rail', bottom: 'bottom long rail', top: 'top long rail' },
      cushionsChip: p => 'Cushions ' + p.n + '/3',
      scoreLine: p => p.pts + '/' + p.att + ' · run ' + p.run,
      point: 'Point', noPoint: 'No point',
      pointText: p => p.a + ' first, then ' + p.b + ' after ' + p.n + ' cushions.',
      whyLate: p => 'The second ball was touched after ' + p.n + ' ' + pl(p.n, 'cushion', 'cushions') + '. It needs 3.',
      whyNone: 'The cue ball did not touch either ball.',
      whyOne: p => 'The cue ball only touched the ' + p.ball + ' ball. It must touch both.',
      noSide: 'no side', centreHeight: 'centre height',
      mmSide: p => p.mm + ' mm ' + (p.dir > 0 ? 'right' : 'left'), mmHigh: p => p.mm + ' mm ' + (p.dir > 0 ? 'high' : 'low'),
      shotLine: p => 'Shot: <b>' + p.speed + ' m/s</b>, ' + (p.centre ? 'centre ball' : 'tip ' + p.tip),
      tipSide: p => p.mm + ' mm ' + (p.dir > 0 ? 'right' : 'left'),
      tipAnd: p => p.mm + ' mm ' + (p.dir > 0 ? 'high' : 'low'),
      cushionLine: p => 'Cushion on the <b>' + p.wall + '</b>, diamond <b>' + p.d + '</b>',
      touchLine: p => 'Touched the <b>' + p.ball + '</b> ball after ' + p.c + ' ' + pl(p.c, 'cushion', 'cushions'),
      scored: 'Scored.'
    },
    es: {
      language: 'Idioma',
      heroAria: 'Una mesa de billar en un garaje al atardecer',
      heroSvgAria: 'Una mesa de billar carambola con paño azul bajo una lámpara colgante en un garaje de Florida, con la puerta enrollable abierta a un atardecer con palmeras',
      metaDesc: 'Garage Billiards: practica billar a tres bandas en tu teléfono con efecto real y física de bandas.',
      play: 'Jugar', addHome: 'Añadir a pantalla de inicio', gotIt: 'Entendido',
      helpIOS: 'Toca el botón Compartir en la parte inferior de Safari y elige Añadir a pantalla de inicio. Abre Garage Billiards desde el nuevo icono para jugar a pantalla completa.',
      helpAndroid: 'Abre el menú del navegador (los tres puntos) y elige Instalar app o Añadir a pantalla de inicio. Abre Garage Billiards desde el nuevo icono para jugar a pantalla completa.',
      helpOther: 'En tu navegador, abre el menú o el icono de instalación de la barra de direcciones y elige Instalar o Añadir a pantalla de inicio.',
      tableAria: 'Mesa de billar. Arrastra para apuntar la bola blanca.', controlsAria: 'Controles del tiro',
      home: 'Inicio', menu: 'Menú', tipAria: 'Posición de la punta del taco en la bola blanca',
      power: 'Potencia', shoot: 'Tirar', centreHit: 'Golpe al centro', retryShot: 'Repetir tiro', nextShot: 'Siguiente tiro', skip: 'Saltar', close: 'Cerrar',
      sessionStats: 'Estadísticas de la sesión', points: 'Puntos', run: 'Racha', bestRun: 'Mejor racha',
      practice: 'Práctica', retrySame: 'Repetir el mismo tiro', newLayout: 'Nueva posición', openingPos: 'Posición de salida',
      aimLine: 'Línea de puntería', pathTrail: 'Rastro de trayectoria', diamondNums: 'Números de diamantes', squirt: 'Desvío del taco',
      playback: 'Velocidad', playbackAria: 'Velocidad de reproducción',
      helpNote: 'Desactiva la línea de puntería para practicar a leer el tiro tú mismo. Arrastra sobre la mesa para apuntar; cuanto más lejos esté tu dedo de la bola blanca, más fino es el control. Teclas: las flechas apuntan, Espacio tira, R repite, N nueva posición.',
      fullScreen: 'Pantalla completa', enterFS: 'Entrar en pantalla completa', exitFS: 'Salir de pantalla completa', installApp: 'Instalar app',
      fsStandalone: 'Ya estás jugando a pantalla completa.',
      fsCan: 'Instala la app desde el menú del navegador (Añadir a pantalla de inicio) para abrirla siempre a pantalla completa.',
      fsError: 'Tu navegador no pudo entrar en pantalla completa. Prueba con Añadir a pantalla de inicio.',
      fsIOS: 'Safari no puede ocultar su barra de herramientas. Toca Compartir, luego Añadir a pantalla de inicio, y abre el juego desde ese icono para jugar a pantalla completa.',
      fsOther: 'Añade esta página a tu pantalla de inicio desde el menú del navegador para jugar a pantalla completa.',
      shotReport: 'Informe del tiro',
      reportEmpty: 'Haz un tiro. Cada contacto con la banda aparece aquí en diamantes, para que lo compares con tu sistema de diamantes.',
      reportNote: 'Los diamantes se cuentan desde la esquina izquierda en las bandas largas (0 a 8) y desde la esquina inferior en las bandas cortas (0 a 4). Hay que tocar tres bandas antes de la segunda bola.',
      rotate: 'Gira el teléfono para jugar en horizontal', backHome: 'Volver al inicio',
      balls: ['Blanca', 'Amarilla', 'Roja'],
      walls: { left: 'corta izquierda', right: 'corta derecha', bottom: 'larga inferior', top: 'larga superior' },
      cushionsChip: p => 'Bandas ' + p.n + '/3',
      scoreLine: p => p.pts + '/' + p.att + ' · racha ' + p.run,
      point: 'Punto', noPoint: 'Sin punto',
      pointText: p => 'Primero la ' + p.a.toLowerCase() + ', luego la ' + p.b.toLowerCase() + ' tras ' + p.n + ' bandas.',
      whyLate: p => 'La segunda bola se tocó tras ' + p.n + ' ' + pl(p.n, 'banda', 'bandas') + '. Necesita 3.',
      whyNone: 'La blanca no tocó ninguna bola.',
      whyOne: p => 'La blanca solo tocó la bola ' + p.ball + '. Debe tocar las dos.',
      noSide: 'sin efecto lateral', centreHeight: 'altura central',
      mmSide: p => p.mm + ' mm a la ' + (p.dir > 0 ? 'derecha' : 'izquierda'), mmHigh: p => p.mm + ' mm ' + (p.dir > 0 ? 'arriba' : 'abajo'),
      shotLine: p => 'Tiro: <b>' + p.speed + ' m/s</b>, ' + (p.centre ? 'bola al centro' : 'punta ' + p.tip),
      tipSide: p => p.mm + ' mm a la ' + (p.dir > 0 ? 'derecha' : 'izquierda'),
      tipAnd: p => p.mm + ' mm ' + (p.dir > 0 ? 'arriba' : 'abajo'),
      cushionLine: p => 'Banda <b>' + p.wall + '</b>, diamante <b>' + p.d + '</b>',
      touchLine: p => 'Tocó la bola <b>' + p.ball + '</b> tras ' + p.c + ' ' + pl(p.c, 'banda', 'bandas'),
      scored: 'Punto anotado.'
    }
  };

  let lang = 'en';
  try { lang = localStorage.getItem('gb.lang') || ''; } catch (e) { lang = ''; }
  if (lang !== 'en' && lang !== 'es') lang = /^es/i.test(navigator.language || '') ? 'es' : 'en';
  const listeners = [];

  function t(key, p) {
    let v = DICT[lang][key]; if (v === undefined) v = DICT.en[key]; if (v === undefined) return key;
    return typeof v === 'function' ? v(p || {}) : v;
  }
  const num = (x, d) => { const s = Number(x).toFixed(d); return lang === 'es' ? s.replace('.', ',') : s; };

  function apply() {
    const q = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
    q('[data-i18n]', e => { e.textContent = t(e.dataset.i18n); });
    q('[data-i18n-aria]', e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
    q('[data-i18n-content]', e => { e.setAttribute('content', t(e.dataset.i18nContent)); });
    q('[data-lang]', e => { e.setAttribute('aria-pressed', e.dataset.lang === lang ? 'true' : 'false'); });
    document.documentElement.lang = lang;
  }
  function set(l) {
    if (l !== 'en' && l !== 'es') return;
    lang = l; try { localStorage.setItem('gb.lang', l); } catch (e) {}
    apply(); listeners.forEach(f => f(l));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-lang]'); if (b) set(b.dataset.lang);
  });
  g.I18N = { t, num, apply, set, onChange: f => listeners.push(f), get lang() { return lang; } };
  apply();
})(window);
