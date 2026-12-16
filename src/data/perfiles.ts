export interface Perfil {
  slug: string;
  title: string;
  problem: string;
  icon: 'gauge' | 'gamepad' | 'shield' | 'battery' | 'briefcase';
  tools: string[];
  ajustes: string[];
  evitar: string[];
  risk: 'bajo' | 'medio';
}

export const perfiles: Perfil[] = [
  {
    slug: 'pc-lento',
    title: 'PC lento o con disco duro',
    problem: 'Tarda en arrancar, se queda pensando y abres cuatro programas a la vez.',
    icon: 'gauge',
    tools: ['WinScript', 'Winhance'],
    ajustes: [
      'Quita aplicaciones preinstaladas que no uses (juegos, redes sociales, apps de terceros).',
      'Desactiva programas que arrancan solos al encender el equipo.',
      'Desactiva la telemetría y los servicios en segundo plano que no necesitas.',
      'Desactiva efectos visuales de Windows (sombras, transparencias y animaciones).',
      'Si tienes disco duro mecánico, valora cambiar a un SSD: es la mejora más grande.',
    ],
    evitar: [
      'No desactives Windows Update ni Defender en tu equipo principal.',
      'No instales "optimizadores" de pago ni limpiadores de registro.',
    ],
    risk: 'bajo',
  },
  {
    slug: 'gaming',
    title: 'Gaming',
    problem: 'Quieres más fotogramas estables y menos interrupciones mientras juegas.',
    icon: 'gamepad',
    tools: ['Winhance', 'WinScript'],
    ajustes: [
      'Activa el plan de energía Alto rendimiento o Ultimate Performance.',
      'Activa el modo de juego y desactiva grabaciones en segundo plano si no las usas.',
      'Desactiva Superfetch/SysMain solo si tienes SSD (en HDD puede ayudar a cargar juegos).',
      'Desactiva la captura en segundo plano de la Xbox Game Bar.',
      'Mantén los controladores de la tarjeta gráfica actualizados desde la web oficial.',
    ],
    evitar: [
      'No desactives Defender para "ganar FPS": el riesgo no compensa.',
      'No desactives la memoria virtual (archivo de paginación).',
    ],
    risk: 'bajo',
  },
  {
    slug: 'privacidad',
    title: 'Privacidad',
    problem: 'Te incomoda la cantidad de datos que Windows recopila y comparte.',
    icon: 'shield',
    tools: ['WinScript', 'Winhance'],
    ajustes: [
      'Desactiva la telemetría y el historial de actividad.',
      'Quita permisos de ubicación, cámara, micrófono y contactos a las apps que no los necesitan.',
      'Desactiva los anuncios y sugerencias en Inicio y en la pantalla de bloqueo.',
      'Revisa las opciones de privacidad de la cuenta de Microsoft.',
      'Desactiva el seguimiento de anuncios y el ID de publicidad.',
    ],
    evitar: [
      'No bloquees Windows Update por completo: los parches de seguridad también protegen tu privacidad.',
      'Ten cuidado con los scripts que desactivan servicios de red: pueden dejarte sin internet.',
    ],
    risk: 'bajo',
  },
  {
    slug: 'bateria',
    title: 'Batería en portátil',
    problem: 'El portátil dura poco y se calienta con tareas sencillas.',
    icon: 'battery',
    tools: ['Winhance', 'WinScript'],
    ajustes: [
      'Usa el plan de energía Equilibrado o Economizador en lugar de Alto rendimiento.',
      'Desactiva la telemetría y los servicios en segundo plano.',
      'Quita apps de inicio que no necesites.',
      'Baja el brillo y activa el ahorro de batería.',
      'Revisa en Configuración qué apps consumen batería en segundo plano.',
    ],
    evitar: [
      'No uses el plan Ultimate Performance en un portátil si buscas autonomía.',
      'No desactives la gestión térmica ni el throttling.',
    ],
    risk: 'bajo',
  },
  {
    slug: 'oficina',
    title: 'Equipo de oficina o estudio',
    problem: 'Necesitas un Windows estable, actualizado y sin sorpresas.',
    icon: 'briefcase',
    tools: ['Winhance'],
    ajustes: [
      'Aplica solo la configuración recomendada de Winhance y revisa cada tarjeta.',
      'Quita bloatware y desactiva anuncios, pero conserva Store, Edge, Defender y Update.',
      'Desactiva apps de inicio innecesarias.',
      'Crea un punto de restauración antes de tocar nada y otro después.',
      'Exporta tu configuración de Winhance para reutilizarla en otros equipos.',
    ],
    evitar: [
      'No desinstales Microsoft Store, Edge ni OneDrive: otros programas y usuarios pueden necesitarlos.',
      'No uses ISOs modificadas en equipos de trabajo.',
    ],
    risk: 'bajo',
  },
];
