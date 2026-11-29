/*
 * app.js
 * ------
 * Lógica de la interfaz (HTML sobre la cámara):
 *   - Cambiar entre temas (sistema solar / cuerpo humano / máquinas).
 *   - Construir las escenas 3D bajo el marcador bajo demanda.
 *   - Mostrar la explicación de cada elemento al tocarlo o con los botones.
 *   - Mostrar/ocultar la pista según se vea o no el marcador.
 */
(function () {
  'use strict';

  var temaActual = null;
  var autoGiro = true;

  // Referencias a elementos del DOM (se rellenan al cargar).
  var mundo, panelTitulo, panelTexto, chips, pista, btnGiro;

  /* --------------------------------------------------------------- */
  /* Arranque                                                        */
  /* --------------------------------------------------------------- */
  window.addEventListener('DOMContentLoaded', function () {
    mundo       = document.getElementById('mundo');
    panelTitulo = document.getElementById('panel-titulo');
    panelTexto  = document.getElementById('panel-texto');
    chips       = document.getElementById('chips');
    pista       = document.getElementById('pista');
    btnGiro     = document.getElementById('btn-giro');

    // Botones de tema.
    document.querySelectorAll('.btn-tema').forEach(function (btn) {
      btn.addEventListener('click', function () {
        seleccionarTema(btn.getAttribute('data-tema'));
      });
    });

    // Botón de girar / detener.
    btnGiro.addEventListener('click', function () {
      autoGiro = !autoGiro;
      aplicarGiro();
      btnGiro.textContent = autoGiro ? '⏸ Detener giro' : '▶ Girar';
    });

    // Clics en objetos 3D tocables (gracias al cursor raycaster).
    var escena = document.querySelector('a-scene');
    escena.addEventListener('click', function (evt) {
      var el = evt.target;
      if (el && el.classList && el.classList.contains('seleccionable')) {
        seleccionarItem(el.getAttribute('data-id'));
      }
    });

    // Pistas según se detecte CUALQUIER marcador (sirve tanto para la
    // página de marcador plano como para la del cubo de 6 caras).
    var marcadores = document.querySelectorAll('a-marker');
    marcadores.forEach(function (m) {
      m.addEventListener('markerFound', function () { pista.classList.add('oculto'); });
      m.addEventListener('markerLost',  function () { pista.classList.remove('oculto'); });
    });

    // Tema inicial.
    seleccionarTema('sistema-solar');
  });

  /* --------------------------------------------------------------- */
  /* Cambiar de tema                                                 */
  /* --------------------------------------------------------------- */
  function seleccionarTema(clave) {
    temaActual = clave;
    var datos = window.CONTENIDO[clave];

    // Resaltar el botón activo.
    document.querySelectorAll('.btn-tema').forEach(function (btn) {
      btn.classList.toggle('activo', btn.getAttribute('data-tema') === clave);
    });

    // Reconstruir la escena 3D: vaciar y crear la del tema elegido.
    while (mundo.firstChild) { mundo.removeChild(mundo.firstChild); }
    var entidad = document.createElement('a-entity');
    entidad.setAttribute(clave, '');           // activa el componente (sistema-solar, etc.)
    entidad.setAttribute('id', 'escena-activa');
    mundo.appendChild(entidad);
    aplicarGiro();

    // Texto de introducción en el panel.
    panelTitulo.textContent = datos.icono + '  ' + datos.nombre;
    panelTexto.textContent = datos.intro;

    // Construir los "chips" (botones pequeños) según el tema.
    chips.innerHTML = '';
    if (clave === 'sistema-solar') {
      datos.cuerpos.forEach(function (c) { crearChip(c.id, c.nombre); });
    } else if (clave === 'cuerpo-humano') {
      datos.capas.forEach(function (c) { crearChip(c.id, c.nombre); });
    } else if (clave === 'maquinas') {
      datos.mecanismos.forEach(function (m) { crearChip(m.id, m.nombre); });
    }
  }

  /* --------------------------------------------------------------- */
  /* Seleccionar un elemento dentro del tema                         */
  /* --------------------------------------------------------------- */
  function seleccionarItem(id) {
    var datos = window.CONTENIDO[temaActual];
    var item = null;

    if (temaActual === 'sistema-solar') {
      item = buscar(datos.cuerpos, id);
    } else if (temaActual === 'cuerpo-humano') {
      // Puede ser una capa (piel/organos/esqueleto) o un órgano.
      item = buscar(datos.capas, id);
      if (item) {
        // Cambiar la capa visible en el modelo 3D.
        var escena = document.getElementById('escena-activa');
        if (escena && escena.components['cuerpo-humano']) {
          escena.components['cuerpo-humano'].mostrarCapa(id);
        }
      } else if (datos.organos[id]) {
        item = datos.organos[id];
      }
    } else if (temaActual === 'maquinas') {
      item = buscar(datos.mecanismos, id);
    }

    if (item) {
      panelTitulo.textContent = (datos.icono ? datos.icono + '  ' : '') + item.nombre;
      panelTexto.textContent = item.texto;
      resaltarChip(id);
    }
  }

  /* --------------------------------------------------------------- */
  /* Ayudantes                                                       */
  /* --------------------------------------------------------------- */
  function buscar(lista, id) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) { return lista[i]; }
    }
    return null;
  }

  function crearChip(id, nombre) {
    var chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = nombre;
    chip.setAttribute('data-id', id);
    chip.addEventListener('click', function () { seleccionarItem(id); });
    chips.appendChild(chip);
  }

  function resaltarChip(id) {
    document.querySelectorAll('.chip').forEach(function (chip) {
      chip.classList.toggle('activo', chip.getAttribute('data-id') === id);
    });
  }

  function aplicarGiro() {
    if (!mundo) { return; }
    if (autoGiro) {
      mundo.setAttribute('animation__giro',
        'property: rotation; to: 0 360 0; loop: true; dur: 30000; easing: linear');
    } else {
      mundo.removeAttribute('animation__giro');
    }
  }

})();
