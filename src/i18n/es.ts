import type { Dict } from './types'

// Every visible Spanish string on the page. Same shape as en.ts.
export const es: Dict = {
  meta: {
    title: 'Umi: una compañera que vive en tu PC',
    description:
      'Umi es una compañera anime sin conexión para Windows. Habla contigo, te recuerda y abre tus apps, todo en tu propia PC.',
  },
  header: {
    home: 'Inicio de Umi',
    nav: 'Principal',
    what: 'Qué hace',
    how: 'Cómo funciona',
    pricing: 'Precios',
    github: 'GitHub',
    join: 'Únete a la lista',
    language: 'Idioma',
  },
  hero: {
    title: 'Una compañera que vive en tu PC.',
    lead: 'Umi es una chica anime en tu escritorio. Habla contigo en voz alta, recuerda lo que te importa y abre tus apps cuando se lo pides. Funciona por completo en tu propia computadora: sin nube, sin cuenta, sin enviar nada a ningún lado.',
    join: 'Únete a la lista',
    see: 'Mira cómo funciona',
    figure: 'Mao, un personaje Live2D de ejemplo en lugar de Umi',
    modelNote: 'Modelo de ejemplo: Mao, de Live2D Inc. El modelo propio de Umi se está dibujando.',
    you: 'Tú',
    tryLine:
      'Prueba una frase. Te responde en español o en inglés, según el idioma en que le hables.',
    tryGroup: 'Prueba a decir',
  },
  features: {
    title: 'Parte amiga, parte manos en tu PC.',
    lead: 'Tiene su propia voz, su cara y sus opiniones. Y también hace cosas, para que dejes de cambiar de ventana por cada detalle.',
    items: [
      {
        title: 'Habla y escucha',
        body: 'Háblale o escríbele. Te responde en voz alta con su propia voz y una cara que se mueve al hablar, en español o en inglés.',
      },
      {
        title: 'Te recuerda',
        body: 'Tu nombre, tus juegos, el examen que te tenía nervioso. Su memoria vive en un archivo en tu PC, y puedes pedirle que olvide lo que quieras.',
      },
      {
        title: 'Maneja tus apps',
        body: 'Abre, cierra o cambia a cualquier app de tu menú Inicio. Sube o baja el volumen, minimiza todo y silencia tu micrófono mientras te alejas.',
      },
      {
        title: 'Pregunta antes de lo importante',
        body: 'Apagar la PC o cerrar tu lanzador de juegos espera tu "sí". Al apagar, tienes 30 segundos para decir "cancela".',
      },
      {
        title: 'Se hace a un lado cuando juegas',
        body: 'Abre un juego de Steam, Epic, Riot o la app de Xbox y ella libera tu tarjeta gráfica. Ciérralo y vuelve.',
      },
      {
        title: 'Se queda en tu PC',
        body: 'Todos los modelos corren en tu propio equipo. Sin suscripción a una IA en la nube, sin cuenta, sin telemetría. Funciona con el internet desconectado.',
      },
    ],
  },
  how: {
    titleBefore: 'Dijiste "',
    titleAfter: '". Esto es todo lo que pasó.',
    lead: 'Todo pasó en tu PC, con el internet desconectado si quieres. Elige otra frase para seguirla.',
    group: 'Sigue una frase',
    heard: 'Te escuchó',
    heardNote: 'Tu voz se convirtió en texto en tu tarjeta gráfica. El audio nunca se guarda.',
    answered: 'Te respondió',
    face: 'Cara',
    answeredNote:
      'Escrito en personaje por un modelo de lenguaje en tu PC, dicho con su propia voz y con lo que recuerda de ti.',
  },
  demo: [
    {
      you: 'Umi, abre Steam',
      heard: 'umi, abre steam',
      umi: '¡Abriendo Steam! No te desveles hasta las 3 otra vez, ¿eh?',
      action: 'Steam abierto',
      mood: 'burlona',
      didTitle: 'Buscó en tu menú Inicio',
      didNote:
        'Encontró el nombre y lo abrió. Si Steam ya está abierto, trae su ventana al frente.',
      rows: [
        { label: 'Steam', state: 'Abierto', hit: true },
        { label: 'Stardew Valley', state: 'No coincide', hit: false },
        { label: 'Spotify', state: 'No coincide', hit: false },
      ],
    },
    {
      you: 'Silencia mi micrófono 20 minutos',
      heard: 'silencia mi micrófono veinte minutos',
      umi: 'Listo. Tu micrófono está apagado por 20 minutos. ¡Ve por algo de comer!',
      action: 'Micrófono en silencio 20 min',
      mood: 'feliz',
      didTitle: 'Cambió el sonido de Windows',
      didNote:
        'Nada escucha la habitación mientras no estás. Haz clic en su ventana y vuelve antes.',
      rows: [
        { label: 'Micrófono', state: 'En silencio', hit: true },
        { label: 'Se activa solo', state: 'En 20 minutos', hit: false },
        { label: 'Volumen', state: 'Sin cambios', hit: false },
      ],
    },
    {
      you: 'Apaga la PC',
      heard: 'apaga la pc',
      umi: '¿Seguro? Dime que sí y la apago en 30 segundos.',
      action: 'Esperando tu sí',
      mood: 'preocupada',
      didTitle: 'Esperó tu sí',
      didNote: 'Apagar la PC y cerrar Steam o Epic siempre esperan tu respuesta.',
      rows: [
        { label: 'Apagado', state: 'Esperando', hit: true },
        { label: 'Dices “sí”', state: 'Cuenta de 30 s', hit: false },
        { label: 'Dices “cancela”', state: 'No pasa nada', hit: false },
      ],
    },
    {
      you: 'Close all windows',
      heard: 'close all windows',
      umi: 'Tidying up your room~ Everything’s closed.',
      action: 'Ventanas cerradas',
      mood: 'feliz',
      didTitle: 'Cerró tus ventanas abiertas',
      didNote: 'Se cierran todas las ventanas de apps, menos la suya.',
      rows: [
        { label: 'Brave', state: 'Cerrada', hit: true },
        { label: 'Discord', state: 'Cerrada', hit: true },
        { label: 'Umi', state: 'Sigue abierta', hit: false },
      ],
    },
    {
      you: '¿Te acuerdas de mi examen?',
      heard: '¿te acuerdas de mi examen?',
      umi: '¡Claro! Lo pasaste el martes, y sigo orgullosa de ti.',
      action: 'De su memoria',
      mood: 'cariñosa',
      didTitle: 'Buscó en su memoria',
      didNote: 'Su memoria es un archivo en tu PC. Dile “olvida eso” y desaparece.',
      rows: [
        { label: 'Pasó el examen el martes', state: 'Encontrado', hit: true },
        { label: 'Estaba nervioso la noche antes', state: 'Relacionado', hit: false },
        { label: 'Le gustan los juegos tranquilos', state: 'No relacionado', hit: false },
      ],
    },
  ],
  custom: {
    title: 'O conviértela en alguien totalmente distinto.',
    lead: 'Umi es la primera compañera. También hacemos compañeros por encargo: tu personaje, tus idiomas, tu voz, en tu PC.',
    steps: [
      {
        title: 'Cuéntanos quién es',
        body: 'Nombre, personalidad, lo que le gusta y lo que no, cómo habla, qué idiomas habla y cómo se ve.',
      },
      {
        title: 'La creamos y la afinamos',
        body: 'Escribimos su personaje, diseñamos su voz, montamos su modelo Live2D y la probamos en conversaciones largas hasta que siga siendo ella misma.',
      },
      {
        title: 'Instálala y salúdala',
        body: 'Un instalador para Windows. Después de la primera descarga, nunca vuelve a necesitar internet.',
      },
    ],
  },
  openSource: {
    title: 'Código abierto, cada línea de ella.',
    body: 'El código de Umi es público en GitHub. Puedes leer exactamente lo que hace en tu PC, compilarla tú mismo gratis o cambiarla como quieras. Al comprar obtienes el instalador listo para usar, ayuda para configurarla y los compañeros a medida que creamos.',
    link: 'Ver el código en GitHub',
  },
  pricing: {
    title: 'Pagas una vez. Es tuya.',
    umi: {
      name: 'Umi',
      price: '$29',
      body: 'Pago único por el instalador listo para usar, con todas las actualizaciones de esta versión. El código sigue gratis en GitHub.',
      points: [
        'Voz, cara, memoria y control de apps',
        'Español e inglés',
        'Se pausa sola mientras juegas',
      ],
      cta: 'Únete a la lista',
    },
    custom: {
      name: 'Tu propio compañero',
      price: 'Desde $499',
      body: 'Hecho por encargo. Te damos un precio después de saber quién debe ser.',
      points: [
        'Todo lo de Umi',
        'Personaje, voz y modelo Live2D a medida',
        'Los idiomas que elijas',
      ],
      cta: 'Pide una cotización',
    },
    specs: {
      title: '¿Mi PC puede con ella?',
      rows: [
        { term: 'Sistema', value: 'Windows 11' },
        { term: 'Gráficos', value: 'Tarjeta NVIDIA con 12 GB de memoria' },
        { term: 'Memoria', value: '16 GB de RAM' },
        { term: 'Disco', value: '[DISK SPACE] libres' },
      ],
      note: 'Usa casi toda tu tarjeta gráfica mientras está despierta; por eso se pausa durante los juegos.',
    },
  },
  quote: {
    title: 'Cuéntanos quién debe ser.',
    lead: 'Describe el compañero que quieres y qué idiomas habla. Te responderemos por correo con una cotización. No se cobra nada hasta que la aceptes.',
    name: 'Tu nombre',
    email: 'Correo',
    emailPlaceholder: 'tu@ejemplo.com',
    description: '¿Quién debe ser?',
    descriptionHint: 'Personalidad, cómo habla, qué le gusta, cómo se ve.',
    languages: 'Idiomas',
    languagesPlaceholder: 'Español e inglés',
    submit: 'Enviar mi solicitud',
    sending: 'Enviando…',
    sent: 'Recibido. Pronto te escribiremos con una cotización.',
    slow: 'El servidor está despertando. La primera solicitud puede tardar hasta un minuto.',
    error: 'No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo.',
  },
  privacy:
    'Guardamos tu correo y tu solicitud en nuestro propio servidor solo para responderte. Nunca los compartimos ni los vendemos. Escríbenos y los borramos.',
  waitlist: {
    title: 'Sé de los primeros en conocerla.',
    lead: 'Umi todavía está en construcción. Déjanos tu correo y te escribiremos una sola vez, cuando esté lista para comprar. Sin boletines.',
    email: 'Correo',
    placeholder: 'tu@ejemplo.com',
    submit: 'Únete a la lista',
    joined: 'Ya estás en la lista. Le encantará conocerte, ¿eh?',
    sending: 'Uniéndote…',
    slow: 'El servidor está despertando. El primer registro puede tardar hasta un minuto.',
    error: 'No pudimos agregarte a la lista. Revisa tu conexión e inténtalo de nuevo.',
    honeypot: 'Deja esto vacío',
  },
  faq: {
    title: 'Preguntas',
    items: [
      {
        q: '¿Necesita internet?',
        a: 'Solo para descargarla una vez. Después funciona totalmente sin conexión.',
      },
      {
        q: '¿Se envía a algún lado lo que digo?',
        a: 'No. Tus palabras, tu voz y lo que recuerda de ti se quedan en tu PC. No hay cuenta ni telemetría.',
      },
      {
        q: '¿Va a hacer más lentos mis juegos?',
        a: 'No. Cuando empieza un juego de Steam, Epic, Riot o la app de Xbox, se descarga sola y vuelve cuando lo cierras.',
      },
      {
        q: 'Si es de código abierto, ¿qué estoy pagando?',
        a: 'Un instalador de un clic con todos los modelos listos para tu PC, ayuda si algo falla y nuestro tiempo creando compañeros a medida. Compilarla tú mismo desde GitHub sigue siendo gratis.',
      },
      {
        q: '¿Puede hacer cualquier cosa en mi PC?',
        a: 'Solo los comandos de arriba, y solo cuando se lo pides con tus propias palabras. Nunca ejecuta nada por su cuenta.',
      },
    ],
  },
  footer: {
    madeFor: 'Hecha para una PC a la vez.',
    contact: 'hello@umi.example',
    source: 'Código en GitHub',
    live2d:
      'Este contenido usa datos de muestra propiedad de Live2D Inc., que tiene sus derechos de autor.',
  },
}
