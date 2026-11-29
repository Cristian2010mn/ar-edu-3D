/*
 * scenes.js
 * ---------
 * Define las escenas 3D como componentes de A-Frame. Cada componente
 * construye su geometría con primitivas (esferas, cilindros, cajas) para
 * que la app sea totalmente autónoma: no depende de descargar modelos 3D
 * externos pesados, así carga rápido y funciona sin conexión.
 *
 * Componentes registrados:
 *   - sistema-solar
 *   - cuerpo-humano
 *   - maquinas
 *
 * Cada parte "tocable" lleva la clase CSS .seleccionable y un atributo
 * data-id, que app.js usa para mostrar la explicación correspondiente.
 */

/* Componente "billboard": hace que una entidad (p. ej. una etiqueta de
 * texto) mire siempre a la cámara, aunque su padre esté girando/orbitando.
 * Calcula la rotación local que cancela la del padre y copia la de la cámara. */
AFRAME.registerComponent('mirar-camara', {
  tick: function () {
    var cam = this.el.sceneEl && this.el.sceneEl.camera;
    if (!cam) { return; }
    this._cq = this._cq || new THREE.Quaternion();
    this._pq = this._pq || new THREE.Quaternion();
    cam.getWorldQuaternion(this._cq);
    this.el.object3D.parent.getWorldQuaternion(this._pq);
    this._pq.invert();
    this.el.object3D.quaternion.copy(this._pq.multiply(this._cq));
  }
});

/* Pequeño ayudante para crear entidades de A-Frame con atributos. */
function crearEntidad(tag, atributos) {
  var el = document.createElement(tag);
  for (var clave in atributos) {
    if (atributos.hasOwnProperty(clave)) {
      el.setAttribute(clave, atributos[clave]);
    }
  }
  return el;
}

/* Crea una etiqueta de texto flotante. */
function crearEtiqueta(texto, posicion, anchura) {
  return crearEntidad('a-entity', {
    text: 'value: ' + texto + '; align: center; color: #ffffff; width: ' +
          (anchura || 1.2) + '; baseline: bottom',
    position: posicion,
    'mirar-camara': ''
  });
}

/* Marca una entidad como tocable para que app.js reciba sus clics. */
function hacerSeleccionable(el, id) {
  el.classList.add('seleccionable');
  el.setAttribute('data-id', id);
  // Un poco de realimentación visual al pasar el cursor/tocar.
  el.setAttribute('class', el.getAttribute('class'));
  return el;
}

/* ================================================================== */
/* SISTEMA SOLAR                                                      */
/* ================================================================== */
AFRAME.registerComponent('sistema-solar', {
  init: function () {
    var datos = window.CONTENIDO['sistema-solar'].cuerpos;
    var raiz = this.el;

    datos.forEach(function (cuerpo) {
      if (cuerpo.id === 'sol') {
        // El Sol va en el centro y emite luz.
        var sol = crearEntidad('a-sphere', {
          radius: cuerpo.radio,
          color: cuerpo.color,
          'material': 'emissive: ' + cuerpo.color + '; emissiveIntensity: 0.9; shader: flat'
        });
        hacerSeleccionable(sol, cuerpo.id);
        raiz.appendChild(sol);

        // Luz puntual para iluminar a los planetas desde el Sol.
        raiz.appendChild(crearEntidad('a-entity', {
          light: 'type: point; intensity: 0.9; distance: 4; color: #fff6d5'
        }));
        raiz.appendChild(crearEtiqueta('Sol', '0 ' + (cuerpo.radio + 0.06) + ' 0', 1.4));
        return;
      }

      // Cada planeta cuelga de un "pivote" que gira: así orbita el Sol.
      var pivote = crearEntidad('a-entity', { rotation: '0 0 0' });
      if (cuerpo.periodo > 0) {
        pivote.setAttribute('animation', 'property: rotation; to: 0 360 0; loop: true; dur: ' +
          (cuerpo.periodo * 1000) + '; easing: linear');
      }

      // Órbita visible (anillo fino en el plano horizontal).
      var orbita = crearEntidad('a-ring', {
        'radius-inner': cuerpo.dist - 0.002,
        'radius-outer': cuerpo.dist + 0.002,
        rotation: '-90 0 0',
        color: '#8899aa',
        material: 'opacity: 0.35; transparent: true; shader: flat; side: double'
      });
      raiz.appendChild(orbita);

      // El planeta, desplazado a la distancia de su órbita.
      var planeta = crearEntidad('a-sphere', {
        radius: cuerpo.radio,
        color: cuerpo.color,
        position: cuerpo.dist + ' 0 0'
      });
      hacerSeleccionable(planeta, cuerpo.id);

      // Anillos para Saturno y Urano.
      if (cuerpo.anillo) {
        var anillo = crearEntidad('a-ring', {
          'radius-inner': cuerpo.radio * 1.4,
          'radius-outer': cuerpo.radio * 2.2,
          rotation: '-75 0 0',
          color: '#d9c89a',
          material: 'opacity: 0.8; transparent: true; shader: flat; side: double'
        });
        planeta.appendChild(anillo);
      }

      planeta.appendChild(crearEtiqueta(cuerpo.nombre, '0 ' + (cuerpo.radio + 0.05) + ' 0', 1.2));
      pivote.appendChild(planeta);
      raiz.appendChild(pivote);
    });
  }
});

/* ================================================================== */
/* CUERPO HUMANO                                                      */
/* ================================================================== */
AFRAME.registerComponent('cuerpo-humano', {
  init: function () {
    var raiz = this.el;
    var organos = window.CONTENIDO['cuerpo-humano'].organos;

    // Grupo escalado y elevado para que el cuerpo "se pare" sobre el marcador.
    var cuerpo = crearEntidad('a-entity', { scale: '0.55 0.55 0.55', position: '0 0 0' });
    raiz.appendChild(cuerpo);

    /* ---- Capa PIEL (cuerpo translúcido) ---- */
    var piel = crearEntidad('a-entity', { id: 'capa-piel', visible: 'true' });
    var colorPiel = '#e8b89b';
    var matPiel = 'opacity: 0.55; transparent: true';
    piel.appendChild(crearEntidad('a-sphere',   { radius: 0.17, position: '0 1.75 0', color: colorPiel, material: matPiel })); // cabeza
    piel.appendChild(crearEntidad('a-cylinder', { radius: 0.03, height: 0.1, position: '0 1.55 0', color: colorPiel, material: matPiel })); // cuello
    piel.appendChild(crearEntidad('a-cylinder', { radius: 0.26, height: 0.75, position: '0 1.1 0', color: colorPiel, material: matPiel })); // torso
    // brazos
    piel.appendChild(crearEntidad('a-cylinder', { radius: 0.06, height: 0.8, position: '-0.33 1.15 0', rotation: '0 0 8', color: colorPiel, material: matPiel }));
    piel.appendChild(crearEntidad('a-cylinder', { radius: 0.06, height: 0.8, position: '0.33 1.15 0', rotation: '0 0 -8', color: colorPiel, material: matPiel }));
    // piernas
    piel.appendChild(crearEntidad('a-cylinder', { radius: 0.09, height: 0.9, position: '-0.12 0.45 0', color: colorPiel, material: matPiel }));
    piel.appendChild(crearEntidad('a-cylinder', { radius: 0.09, height: 0.9, position: '0.12 0.45 0', color: colorPiel, material: matPiel }));
    cuerpo.appendChild(piel);

    /* ---- Capa ÓRGANOS ---- */
    var capaOrganos = crearEntidad('a-entity', { id: 'capa-organos', visible: 'false' });
    // cerebro
    var cerebro = crearEntidad('a-sphere', { radius: 0.12, position: '0 1.75 0.02', color: '#f2a6c0' });
    hacerSeleccionable(cerebro, 'cerebro');
    cerebro.appendChild(crearEtiqueta(organos.cerebro.nombre, '0 0.2 0', 1.0));
    capaOrganos.appendChild(cerebro);
    // corazón
    var corazon = crearEntidad('a-sphere', { radius: 0.09, position: '-0.05 1.25 0.12', color: '#d6334a', scale: '1 1.2 1' });
    hacerSeleccionable(corazon, 'corazon');
    corazon.appendChild(crearEtiqueta(organos.corazon.nombre, '0 0.2 0', 1.0));
    capaOrganos.appendChild(corazon);
    // pulmones
    var pulmonIzq = crearEntidad('a-sphere', { radius: 0.1, position: '-0.14 1.28 0.08', color: '#e38f8f', scale: '0.8 1.3 0.7' });
    var pulmonDer = crearEntidad('a-sphere', { radius: 0.1, position: '0.14 1.28 0.08', color: '#e38f8f', scale: '0.8 1.3 0.7' });
    hacerSeleccionable(pulmonIzq, 'pulmones');
    hacerSeleccionable(pulmonDer, 'pulmones');
    pulmonDer.appendChild(crearEtiqueta(organos.pulmones.nombre, '0 0.24 0', 1.0));
    capaOrganos.appendChild(pulmonIzq);
    capaOrganos.appendChild(pulmonDer);
    // estómago
    var estomago = crearEntidad('a-sphere', { radius: 0.1, position: '-0.06 1.0 0.12', color: '#e0a85a', scale: '1 1.2 0.8' });
    hacerSeleccionable(estomago, 'estomago');
    estomago.appendChild(crearEtiqueta(organos.estomago.nombre, '0 0.22 0', 1.0));
    capaOrganos.appendChild(estomago);
    // intestinos
    var intestino = crearEntidad('a-sphere', { radius: 0.16, position: '0 0.82 0.1', color: '#d98c5f', scale: '1.1 0.7 0.6' });
    hacerSeleccionable(intestino, 'intestino');
    intestino.appendChild(crearEtiqueta(organos.intestino.nombre, '0 0.2 0', 1.0));
    capaOrganos.appendChild(intestino);
    cuerpo.appendChild(capaOrganos);

    /* ---- Capa ESQUELETO ---- */
    var esqueleto = crearEntidad('a-entity', { id: 'capa-esqueleto', visible: 'false' });
    var hueso = '#f2efe4';
    esqueleto.appendChild(crearEntidad('a-sphere',   { radius: 0.14, position: '0 1.75 0', color: hueso })); // cráneo
    esqueleto.appendChild(crearEntidad('a-cylinder', { radius: 0.03, height: 0.95, position: '0 1.1 0', color: hueso })); // columna
    // costillas (varias elipses simuladas con toros aplanados)
    for (var i = 0; i < 4; i++) {
      var y = 1.4 - i * 0.12;
      esqueleto.appendChild(crearEntidad('a-torus', {
        radius: 0.17 - i * 0.005, 'radius-tubular': 0.012,
        position: '0 ' + y + ' 0', rotation: '90 0 0',
        color: hueso, 'scale': '1 0.6 1'
      }));
    }
    esqueleto.appendChild(crearEntidad('a-box', { width: 0.3, height: 0.04, depth: 0.14, position: '0 1.5 0', color: hueso })); // clavículas
    esqueleto.appendChild(crearEntidad('a-box', { width: 0.34, height: 0.14, depth: 0.14, position: '0 0.9 0', color: hueso })); // pelvis
    // brazos y piernas (huesos finos)
    esqueleto.appendChild(crearEntidad('a-cylinder', { radius: 0.025, height: 0.8, position: '-0.33 1.15 0', rotation: '0 0 8', color: hueso }));
    esqueleto.appendChild(crearEntidad('a-cylinder', { radius: 0.025, height: 0.8, position: '0.33 1.15 0', rotation: '0 0 -8', color: hueso }));
    esqueleto.appendChild(crearEntidad('a-cylinder', { radius: 0.03, height: 0.9, position: '-0.12 0.45 0', color: hueso }));
    esqueleto.appendChild(crearEntidad('a-cylinder', { radius: 0.03, height: 0.9, position: '0.12 0.45 0', color: hueso }));
    cuerpo.appendChild(esqueleto);
  },

  /* Muestra solo la capa indicada (piel | organos | esqueleto). */
  mostrarCapa: function (idCapa) {
    ['piel', 'organos', 'esqueleto'].forEach(function (nombre) {
      var capa = document.getElementById('capa-' + nombre);
      if (capa) { capa.setAttribute('visible', nombre === idCapa); }
    });
  }
});

/* ================================================================== */
/* MÁQUINAS SIMPLES                                                   */
/* ================================================================== */
AFRAME.registerComponent('maquinas', {
  init: function () {
    var raiz = this.el;

    /* ---- ENGRANAJES (arriba izquierda) ---- */
    var grupoEng = crearEntidad('a-entity', { position: '-0.45 0.55 0' });
    grupoEng.appendChild(this.crearEngranaje(0.18, 12, '#6ab0d6', '0 0 0', 6, true));
    grupoEng.appendChild(this.crearEngranaje(0.12, 8, '#d6a76a', '0.33 0 0', 4, false));
    var engSel = crearEntidad('a-entity', {});
    hacerSeleccionable(engSel, 'engranajes');
    grupoEng.appendChild(engSel);
    grupoEng.appendChild(crearEtiqueta('Engranajes', '0.15 0.3 0', 1.4));
    raiz.appendChild(grupoEng);

    /* ---- PALANCA (arriba derecha) ---- */
    var grupoPal = crearEntidad('a-entity', { position: '0.5 0.5 0' });
    // fulcro (triángulo = cono bajo)
    grupoPal.appendChild(crearEntidad('a-cone', { 'radius-bottom': 0.08, 'radius-top': 0, height: 0.14, position: '0 0.07 0', color: '#8a8a8a' }));
    // barra que bascula
    var barra = crearEntidad('a-box', { width: 0.6, height: 0.03, depth: 0.08, position: '0 0.15 0', color: '#c48f3f' });
    barra.setAttribute('animation', 'property: rotation; from: 0 0 12; to: 0 0 -12; dir: alternate; loop: true; dur: 2000; easing: easeInOutSine');
    // carga en un extremo
    barra.appendChild(crearEntidad('a-box', { width: 0.12, height: 0.12, depth: 0.12, position: '-0.26 0.08 0', color: '#b03030' }));
    grupoPal.appendChild(barra);
    var palSel = crearEntidad('a-entity', {});
    hacerSeleccionable(palSel, 'palanca');
    grupoPal.appendChild(palSel);
    grupoPal.appendChild(crearEtiqueta('Palanca', '0 0.4 0', 1.4));
    raiz.appendChild(grupoPal);

    /* ---- POLEA (abajo izquierda) ---- */
    var grupoPol = crearEntidad('a-entity', { position: '-0.45 0.0 0' });
    // soporte
    grupoPol.appendChild(crearEntidad('a-box', { width: 0.03, height: 0.5, depth: 0.03, position: '0 0.25 0', color: '#8a8a8a' }));
    // rueda de la polea que gira
    var rueda = crearEntidad('a-torus', { radius: 0.09, 'radius-tubular': 0.02, position: '0 0.5 0', rotation: '0 90 0', color: '#6ab0d6' });
    rueda.setAttribute('animation', 'property: rotation; from: 0 90 0; to: 0 90 360; loop: true; dur: 3000; easing: linear');
    grupoPol.appendChild(rueda);
    // cuerda y peso
    grupoPol.appendChild(crearEntidad('a-cylinder', { radius: 0.004, height: 0.35, position: '0.09 0.32 0', color: '#eeeeee' }));
    var peso = crearEntidad('a-box', { width: 0.1, height: 0.1, depth: 0.1, position: '0.09 0.1 0', color: '#b03030' });
    peso.setAttribute('animation', 'property: position; from: 0.09 0.1 0; to: 0.09 0.22 0; dir: alternate; loop: true; dur: 3000; easing: easeInOutSine');
    grupoPol.appendChild(peso);
    var polSel = crearEntidad('a-entity', {});
    hacerSeleccionable(polSel, 'polea');
    grupoPol.appendChild(polSel);
    grupoPol.appendChild(crearEtiqueta('Polea', '0 0.68 0', 1.4));
    raiz.appendChild(grupoPol);

    /* ---- PLANO INCLINADO (abajo derecha) ---- */
    var grupoPlano = crearEntidad('a-entity', { position: '0.45 0.0 0' });
    // rampa (cuña)
    var rampa = crearEntidad('a-box', { width: 0.5, height: 0.02, depth: 0.2, position: '0 0.15 0', rotation: '0 0 -22', color: '#c48f3f' });
    grupoPlano.appendChild(rampa);
    grupoPlano.appendChild(crearEntidad('a-box', { width: 0.5, height: 0.02, depth: 0.2, position: '0 0.0 0', color: '#8a8a8a' })); // base
    // caja que sube por la rampa
    var caja = crearEntidad('a-box', { width: 0.08, height: 0.08, depth: 0.08, color: '#b03030' });
    caja.setAttribute('animation', 'property: position; from: -0.2 0.09 0; to: 0.2 0.26 0; dir: alternate; loop: true; dur: 2500; easing: easeInOutSine');
    grupoPlano.appendChild(caja);
    var planoSel = crearEntidad('a-entity', {});
    hacerSeleccionable(planoSel, 'plano');
    grupoPlano.appendChild(planoSel);
    grupoPlano.appendChild(crearEtiqueta('Plano inclinado', '0 0.4 0', 1.6));
    raiz.appendChild(grupoPlano);
  },

  /* Crea una rueda dentada: un cilindro central + dientes alrededor. */
  crearEngranaje: function (radio, dientes, color, posicion, periodo, horario) {
    var engranaje = crearEntidad('a-entity', { position: posicion });
    engranaje.appendChild(crearEntidad('a-cylinder', { radius: radio, height: 0.05, color: color }));
    engranaje.appendChild(crearEntidad('a-cylinder', { radius: radio * 0.25, height: 0.06, color: '#444' })); // eje
    for (var i = 0; i < dientes; i++) {
      var ang = (i / dientes) * Math.PI * 2;
      var x = Math.cos(ang) * radio;
      var z = Math.sin(ang) * radio;
      engranaje.appendChild(crearEntidad('a-box', {
        width: 0.04, height: 0.05, depth: 0.04,
        position: x + ' 0 ' + z,
        rotation: '0 ' + (-ang * 180 / Math.PI) + ' 0',
        color: color
      }));
    }
    var destino = horario ? '0 360 0' : '0 -360 0';
    engranaje.setAttribute('animation', 'property: rotation; to: ' + destino +
      '; loop: true; dur: ' + (periodo * 1000) + '; easing: linear');
    return engranaje;
  }
});
