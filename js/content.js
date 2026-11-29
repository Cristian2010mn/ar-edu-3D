/*
 * content.js
 * -----------
 * Todo el contenido educativo (textos en español) y los datos que
 * alimentan las escenas 3D. Separar los datos de la lógica facilita
 * añadir o traducir temas sin tocar el resto del código.
 *
 * Se expone como variable global `CONTENIDO` (scripts clásicos, sin módulos).
 */

window.CONTENIDO = {

  /* ---------------------------------------------------------------- */
  /* SISTEMA SOLAR                                                    */
  /* ---------------------------------------------------------------- */
  'sistema-solar': {
    nombre: 'Sistema Solar',
    icono: '🪐',
    intro: 'El Sol y los ocho planetas que giran a su alrededor. Toca un planeta para leer sobre él. Las distancias y tamaños están exagerados para que se vean bien.',
    // Datos para dibujar los planetas. dist = radio de la órbita,
    // radio = tamaño del planeta, periodo = segundos por vuelta (a menor
    // número, más rápido gira), anillo = si tiene anillos.
    cuerpos: [
      { id: 'sol',      nombre: 'Sol',      color: '#ffcf33', emisivo: true,  radio: 0.16, dist: 0.00, periodo: 0,   anillo: false,
        texto: 'El Sol es una estrella de gas incandescente. Concentra el 99,8% de la masa del sistema solar y su gravedad mantiene a los planetas en órbita. En su núcleo fusiona hidrógeno en helio, liberando la luz y el calor que hacen posible la vida en la Tierra.' },
      { id: 'mercurio', nombre: 'Mercurio', color: '#9e9e9e', emisivo: false, radio: 0.025, dist: 0.26, periodo: 8,  anillo: false,
        texto: 'El planeta más pequeño y el más cercano al Sol. No tiene casi atmósfera, por lo que pasa de un calor extremo de día a un frío intenso de noche.' },
      { id: 'venus',    nombre: 'Venus',    color: '#e6b87a', emisivo: false, radio: 0.04, dist: 0.34, periodo: 12, anillo: false,
        texto: 'Parecido a la Tierra en tamaño, pero con una atmósfera densa de CO₂ que atrapa el calor. Es el planeta más caliente, con temperaturas que funden el plomo.' },
      { id: 'tierra',   nombre: 'Tierra',   color: '#3a7bd5', emisivo: false, radio: 0.045, dist: 0.44, periodo: 16, anillo: false,
        texto: 'Nuestro hogar. El único planeta conocido con agua líquida en superficie y vida. Su atmósfera y campo magnético nos protegen de la radiación solar.' },
      { id: 'marte',    nombre: 'Marte',    color: '#c1440e', emisivo: false, radio: 0.035, dist: 0.54, periodo: 22, anillo: false,
        texto: 'El planeta rojo, por el óxido de hierro de su suelo. Tiene los volcanes más altos y cañones más profundos del sistema solar, y es el principal objetivo de la exploración humana.' },
      { id: 'jupiter',  nombre: 'Júpiter',  color: '#d9a066', emisivo: false, radio: 0.11, dist: 0.68, periodo: 34, anillo: false,
        texto: 'El planeta más grande, un gigante de gas. Su Gran Mancha Roja es una tormenta mayor que la Tierra que lleva siglos activa.' },
      { id: 'saturno',  nombre: 'Saturno',  color: '#e3d6a3', emisivo: false, radio: 0.095, dist: 0.84, periodo: 46, anillo: true,
        texto: 'Famoso por sus espectaculares anillos, formados por miles de millones de fragmentos de hielo y roca. Es tan poco denso que flotaría en el agua.' },
      { id: 'urano',    nombre: 'Urano',    color: '#9fe3e0', emisivo: false, radio: 0.07, dist: 0.98, periodo: 60, anillo: true,
        texto: 'Un gigante helado que gira «tumbado» de lado. Su color azul verdoso se debe al metano de su atmósfera.' },
      { id: 'neptuno',  nombre: 'Neptuno',  color: '#3b5bdb', emisivo: false, radio: 0.068, dist: 1.10, periodo: 74, anillo: false,
        texto: 'El planeta más lejano, de un azul intenso. Tiene los vientos más veloces del sistema solar, de hasta 2.000 km/h.' }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* CUERPO HUMANO                                                    */
  /* ---------------------------------------------------------------- */
  'cuerpo-humano': {
    nombre: 'Cuerpo Humano',
    icono: '🧍',
    intro: 'Explora el cuerpo por capas. Usa los botones para ver la piel, los órganos o el esqueleto. Cuando veas los órganos, puedes tocar cada uno para leer su función.',
    // Capas que se activan desde los botones.
    capas: [
      { id: 'piel',      nombre: 'Piel',
        texto: 'La piel es el órgano más grande del cuerpo. Nos protege de los microbios, regula la temperatura y nos permite sentir el tacto, el calor y el frío.' },
      { id: 'organos',   nombre: 'Órganos',
        texto: 'Los órganos internos trabajan en equipo para mantenernos vivos. Toca cada órgano para conocer su función.' },
      { id: 'esqueleto', nombre: 'Esqueleto',
        texto: 'El esqueleto tiene 206 huesos en el adulto. Da forma y soporte al cuerpo, protege los órganos y, junto con los músculos, nos permite movernos.' }
    ],
    // Órganos que aparecen (y se pueden tocar) en la capa "organos".
    organos: {
      cerebro:  { nombre: 'Cerebro',  texto: 'El cerebro es el centro de control: procesa la información de los sentidos, gobierna el pensamiento, la memoria y el movimiento.' },
      corazon:  { nombre: 'Corazón',  texto: 'El corazón es un músculo que bombea sangre a todo el cuerpo, llevando oxígeno y nutrientes a cada célula. Late unas 100.000 veces al día.' },
      pulmones: { nombre: 'Pulmones', texto: 'Los pulmones toman oxígeno del aire y expulsan dióxido de carbono. Ese intercambio de gases ocurre en millones de diminutos sacos llamados alvéolos.' },
      estomago: { nombre: 'Estómago', texto: 'El estómago mezcla los alimentos con jugos digestivos para descomponerlos, iniciando la absorción de nutrientes.' },
      intestino:{ nombre: 'Intestinos', texto: 'En los intestinos se absorben los nutrientes y el agua de los alimentos digeridos; lo que sobra se expulsa como desecho.' }
    }
  },

  /* ---------------------------------------------------------------- */
  /* MÁQUINAS SIMPLES                                                 */
  /* ---------------------------------------------------------------- */
  'maquinas': {
    nombre: 'Máquinas',
    icono: '⚙️',
    intro: 'Las máquinas simples nos ayudan a hacer fuerza con menos esfuerzo. Toca cada mecanismo para ver cómo funciona.',
    mecanismos: [
      { id: 'engranajes', nombre: 'Engranajes',
        texto: 'Dos ruedas dentadas que encajan y transmiten movimiento. Giran en sentidos opuestos; si una es más grande, cambia la velocidad y la fuerza. Son la base de relojes, bicicletas y motores.' },
      { id: 'palanca', nombre: 'Palanca',
        texto: 'Una barra rígida que gira sobre un punto de apoyo (fulcro). Permite levantar cargas pesadas aplicando menos fuerza en el extremo más largo. Una tijera o un balancín son palancas.' },
      { id: 'polea', nombre: 'Polea',
        texto: 'Una rueda con una cuerda que cambia la dirección de la fuerza. Con varias poleas combinadas se puede levantar mucho peso tirando con poca fuerza, como en una grúa.' },
      { id: 'plano', nombre: 'Plano inclinado',
        texto: 'Una rampa que permite subir una carga poco a poco en lugar de levantarla de golpe. Cuanto más larga y suave es la pendiente, menos fuerza hace falta. La rosca de un tornillo es un plano inclinado enrollado.' }
    ]
  }
};
