export type Risk = 'bajo' | 'medio' | 'alto';
export type Ease = 'Muy fácil' | 'Fácil' | 'Intermedio' | 'Avanzado';

export interface InstallMethod {
  label: string;
  code: string;
  note?: string;
}

export interface ToolImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ToolVideo {
  url: string;
  title: string;
  channel: string;
  lang: 'es' | 'en';
  duration: string;
  thumb: string;
  note?: string;
}

export interface Tool {
  slug: string;
  name: string;
  maker: string;
  tagline: string;
  summary: string;
  os: string[];
  osLabel: string;
  ease: Ease;
  risk: Risk;
  license: string;
  freeText: string;
  web: string;
  repo?: string;
  releases?: string;
  docs?: string;
  install: InstallMethod[];
  whatItDoes: string[];
  bestFor: string[];
  caution: string[];
  undo: string;
  guide?: { label: string; href: string };
  image: ToolImage;
  imageFit?: 'cover' | 'contain';
  gallery?: ToolImage[];
  video?: ToolVideo;
  verifiedOn: string;
}

export const riesgoMeta: Record<Risk, { label: string; descripcion: string; variant: 'safe' | 'warn' | 'danger' }> = {
  bajo: {
    label: 'Riesgo bajo',
    descripcion: 'Cambios que se pueden revertir fácilmente y no afectan al arranque ni a la seguridad.',
    variant: 'safe',
  },
  medio: {
    label: 'Riesgo medio',
    descripcion: 'Toca ajustes del sistema. Crea un punto de restauración antes y revisa lo que marcas.',
    variant: 'warn',
  },
  alto: {
    label: 'Riesgo alto',
    descripcion: 'Puede requerir reinstalar Windows o dejar el equipo sin actualizaciones ni antivirus. Solo para equipos de prueba o con copia de seguridad.',
    variant: 'danger',
  },
};

export const herramientas: Tool[] = [
  {
    slug: 'pc-manager',
    name: 'PC Manager',
    maker: 'Microsoft',
    tagline: 'La app oficial de Microsoft para limpiar y acelerar tu PC con un clic.',
    summary:
      'Aplicación gratuita de Microsoft para Windows 10 y Windows 11 que reúne en una sola ventana el mantenimiento básico del equipo: liberar memoria, borrar archivos temporales, revisar el almacenamiento, controlar qué apps arrancan con Windows y bloquear ventanas emergentes.',
    os: ['Windows 10 (versión 19042 o posterior)', 'Windows 11'],
    osLabel: 'Windows 10 y 11',
    ease: 'Muy fácil',
    risk: 'bajo',
    license: 'Gratuita de Microsoft (código cerrado)',
    freeText: 'Gratis',
    web: 'https://pcmanager.microsoft.com/',
    install: [
      {
        label: 'Descargar desde la web oficial de Microsoft',
        code: 'https://pcmanager.microsoft.com/',
        note: 'Pulsa Descargar. Si tu región no la muestra en Microsoft Store, la propia web ofrece el instalador oficial.',
      },
      {
        label: 'Instalar desde Microsoft Store con Winget',
        code: 'winget install --id 9PM860492SZD --source msstore -e',
        note: 'Abre PowerShell y pega el comando. Requiere aceptar los términos de Microsoft Store y que la app esté disponible en tu país.',
      },
    ],
    whatItDoes: [
      'Mejorar el rendimiento (Boost): libera memoria y borra archivos temporales con un clic.',
      'Limpieza profunda y gestión de almacenamiento: detecta archivos grandes, temporales y restos para recuperar espacio.',
      'Comprobación de estado: resume memoria, disco, inicio y seguridad en una sola pantalla.',
      'Administración de aplicaciones: controla qué programas se abren con Windows y desinstala en profundidad.',
      'Protección: bloquea ventanas emergentes, revisa actualizaciones y repara ajustes básicos como la barra de tareas o el navegador predeterminado.',
      'Caja de herramientas y minibarra con accesos rápidos a utilidades de Windows.',
    ],
    bestFor: [
      'Es tu primera vez: prefieres algo oficial de Microsoft, en español y sin riesgo.',
      'Quieres un mantenimiento rápido y periódico sin tocar el registro ni servicios.',
      'Te molestan las ventanas emergentes o quieres revisar qué apps arrancan con Windows.',
    ],
    caution: [
      'No hace milagros: libera memoria y archivos temporales, pero no cambia planes de energía ni servicios en profundidad.',
      'En la bienvenida vienen marcadas dos casillas: iniciar con Windows y restaurar ajustes predeterminados. Desmarca la segunda si no quieres que devuelva Edge o la barra de tareas a su estado de fábrica.',
      'La disponibilidad en Microsoft Store depende del país; descárgala solo desde la web oficial de Microsoft.',
      'La limpieza profunda borra archivos: revisa siempre lo que dejas marcado antes de continuar.',
    ],
    undo: 'El Boost y la limpieza de temporales no son ajustes permanentes: no hay nada que deshacer. Si usaste las funciones de protección para restaurar ajustes de Windows, revisa qué cambió y vuelve a configurarlo a tu gusto. Para deshacer cambios de verdad, usa tu punto de restauración.',
    guide: { label: 'Ver guía de PC Manager paso a paso', href: '/guias/primer-uso-pc-manager/' },
    image: {
      src: '/images/herramientas/pc-manager.webp',
      alt: 'Ventana principal de Microsoft PC Manager con el botón Boost, el uso de memoria y el estado de la comprobación de mantenimiento.',
    },
    imageFit: 'contain',
    gallery: [
      {
        src: '/images/herramientas/pc-manager-rendimiento.webp',
        alt: 'Pantalla de mejora del rendimiento de Microsoft PC Manager.',
        caption: 'Mejorar el rendimiento: libera memoria y borra archivos temporales.',
      },
      {
        src: '/images/herramientas/pc-manager-almacenamiento.webp',
        alt: 'Pantalla de limpieza y gestión de almacenamiento de Microsoft PC Manager.',
        caption: 'Limpieza profunda y gestión de almacenamiento.',
      },
      {
        src: '/images/herramientas/pc-manager-herramientas.webp',
        alt: 'Caja de herramientas de Microsoft PC Manager con utilidades rápidas de Windows.',
        caption: 'Caja de herramientas con utilidades rápidas.',
      },
    ],
    video: {
      url: 'https://www.youtube.com/watch?v=Ao9d-WcDST0',
      title: 'Cómo usar Microsoft PC Manager',
      channel: 'Yoney Gallardo',
      lang: 'es',
      duration: '8:20',
      thumb: '/images/videos/Ao9d-WcDST0.jpg',
    },
    verifiedOn: '15/12/2026',
  },
  {
    slug: 'winscript',
    name: 'WinScript',
    maker: 'flick9000',
    tagline: 'Elige ajustes con casillas y genera tu propio script.',
    summary:
      'Aplicación de código abierto con una interfaz parecida a la Configuración de Windows. Marcas lo que quieres (quitar bloatware, privacidad, rendimiento, instalar programas) y WinScript crea un script que aplica solo esos cambios.',
    os: ['Windows 11'],
    osLabel: 'Windows 11',
    ease: 'Fácil',
    risk: 'medio',
    license: 'GPL-3.0',
    freeText: 'Gratis y de código abierto',
    web: 'https://winscript.cc/',
    repo: 'https://github.com/flick9000/winscript',
    releases: 'https://github.com/flick9000/winscript/releases',
    docs: 'https://docs.winscript.cc/',
    install: [
      { label: 'Instalar con Winget (recomendado)', code: 'winget install winscript', note: 'Abre PowerShell o Terminal como administrador y pega el comando.' },
      { label: 'Versión portable (sin instalar)', code: 'irm "https://winscript.cc/irm" | iex', note: 'Descarga y ejecuta la última versión directamente. Solo desde la web oficial.' },
    ],
    whatItDoes: [
      'Desinstala aplicaciones preinstaladas que no usas (bloatware) y componentes opcionales.',
      'Desactiva la telemetría y ajustes de privacidad de Windows, Office y algunas apps de terceros.',
      'Aplica mejoras de rendimiento: plan de energía, servicios en segundo plano, retraso del ratón.',
      'Instala varios programas de una vez con Winget o Chocolatey.',
      'También tiene versión web para preparar el script sin instalar nada.',
    ],
    bestFor: [
      'Quieres elegir ajuste por ajuste y entender qué hace cada uno.',
      'Usas Windows 11 y prefieres una ventana con casillas antes que comandos.',
      'Te gusta poder revisar el script generado antes de ejecutarlo.',
    ],
    caution: [
      'No marques todo: el propio autor recomienda elegir solo lo que entiendes.',
      'Algunas opciones quitan Microsoft Store, Edge o OneDrive y no se restauran con un clic.',
      'Defender puede marcar el ejecutable como falso positivo porque modifica ajustes del sistema.',
    ],
    undo: 'Guarda el script generado y revisa la documentación: la mayoría de ajustes se revierten marcando la opción contraria o restaurando el punto de restauración. Lo que desinstalas debe volver a instalarse desde Microsoft Store o desde la web oficial.',
    guide: { label: 'Ver guía de WinScript paso a paso', href: '/guias/primer-uso-winscript/' },
    image: {
      src: '/images/herramientas/winscript.webp',
      alt: 'Ventana de WinScript con la lista de categorías a la izquierda y el script generado en la pestaña Run Script.',
    },
    gallery: [
      {
        src: '/images/herramientas/winscript-debloat.webp',
        alt: 'Pestaña Debloat de WinScript con aplicaciones preinstaladas de Windows.',
        caption: 'Pestaña Debloat: quita apps preinstaladas que no usas.',
      },
      {
        src: '/images/herramientas/winscript-performance.webp',
        alt: 'Ajustes de rendimiento de WinScript.',
        caption: 'Ajustes de rendimiento y energía.',
      },
    ],
    video: {
      url: 'https://www.youtube.com/watch?v=EqfM6zk4wgM',
      title: 'Cómo usar WinScript y desbloquear el verdadero potencial de tu PC',
      channel: 'Duvenox',
      lang: 'es',
      duration: '16:19',
      thumb: '/images/videos/EqfM6zk4wgM.jpg',
    },
    verifiedOn: '15/12/2026',
  },
  {
    slug: 'winhance',
    name: 'Winhance',
    maker: 'memstechtips',
    tagline: 'Optimiza, personaliza y prepara instalaciones nuevas de Windows.',
    summary:
      'Aplicación de escritorio para Windows 10 y 11 que reúne en un solo lugar la limpieza de aplicaciones, los ajustes de privacidad y rendimiento, la personalización visual y la creación de archivos de instalación desatendida.',
    os: ['Windows 10 x64', 'Windows 11'],
    osLabel: 'Windows 10 y 11',
    ease: 'Fácil',
    risk: 'medio',
    license: 'PolyForm Shield 1.0.0',
    freeText: 'Gratis para uso personal y profesional',
    web: 'https://winhance.net/',
    repo: 'https://github.com/memstechtips/Winhance',
    releases: 'https://github.com/memstechtips/Winhance/releases',
    docs: 'https://winhance.net/docs',
    install: [
      { label: 'Instalar desde PowerShell', code: 'irm "https://get.winhance.net" | iex', note: 'Abre PowerShell como administrador y pega el comando.' },
      { label: 'Descargar instalador o portable', code: 'https://winhance.net/', note: 'En la web oficial o en GitHub Releases. El instalador incluye la versión instalable y la portable.' },
    ],
    whatItDoes: [
      'Quita aplicaciones y características de Windows con una lista buscable y explicaciones.',
      'Aplica ajustes recomendados de privacidad, rendimiento, planes de energía, notificaciones y Windows Update.',
      'Personaliza tema, barra de tareas, menú Inicio, Explorador y región.',
      'Crea un archivo de respuesta (autounattend.xml) para automatizar la instalación.',
      'WIMUtil integrado: añade controladores y ese archivo a una ISO oficial de Microsoft para crear tu propio instalador.',
    ],
    bestFor: [
      'Tienes Windows 10 o Windows 11 y quieres una sola herramienta para todo.',
      'Quieres empezar con un conjunto recomendado y luego revisar ajuste por ajuste.',
      'Te interesa preparar un USB de instalación personalizado sin fórmulas raras.',
    ],
    caution: [
      'La sección Unattend y WIMUtil es más potente: revísala con calma o déjala para más adelante.',
      'Algunas aplicaciones eliminadas están marcadas como permanentes y no se pueden reinstalar desde la app.',
      'Los cambios aplicados en modo Normal afectan al equipo al momento; haz antes un punto de restauración.',
    ],
    undo: 'La mayoría de interruptores se desactivan de nuevo en la misma ficha. Además incluye acciones rápidas para volver a los valores predeterminados de Windows y permite exportar e importar tu configuración. Las apps marcadas como permanentes no se pueden recuperar desde Winhance.',
    guide: { label: 'Ver guía de Winhance paso a paso', href: '/guias/primer-uso-winhance/' },
    image: {
      src: '/images/herramientas/winhance.png',
      alt: 'Ventana de Winhance en la sección Software & Apps, con la cuadrícula de aplicaciones de Windows y su estado.',
    },
    video: {
      url: 'https://www.youtube.com/watch?v=m4i9wroDOjA',
      title: 'Debloat, Optimize & Customize Windows 11 with Ease | Winhance Full Tutorial/Walkthrough',
      channel: 'Memory',
      lang: 'en',
      duration: '1:24:34',
      thumb: '/images/videos/m4i9wroDOjA.jpg',
      note: 'Tutorial completo del autor de Winhance, en inglés. Si no dominas el inglés, empieza por nuestra guía en español.',
    },
    verifiedOn: '15/12/2026',
  },
  {
    slug: 'winutil',
    name: 'WinUtil',
    maker: 'Chris Titus Tech',
    tagline: 'El clásico script todo en uno de la comunidad.',
    summary:
      'Herramienta gratuita y de código abierto que se ejecuta como script de PowerShell. Muestra una ventana con pestañas para instalar programas, aplicar ajustes (tweaks), arreglar componentes de Windows y crear una ISO personalizada.',
    os: ['Windows 10', 'Windows 11'],
    osLabel: 'Windows 10 y 11',
    ease: 'Intermedio',
    risk: 'medio',
    license: 'MIT',
    freeText: 'Gratis y de código abierto',
    web: 'https://christitus.com/win',
    repo: 'https://github.com/ChrisTitusTech/winutil',
    releases: 'https://github.com/ChrisTitusTech/winutil/releases',
    docs: 'https://github.com/ChrisTitusTech/winutil#readme',
    install: [
      { label: 'Ejecutar el script', code: 'irm "https://christitus.com/win" | iex', note: 'Abre PowerShell como administrador y pega el comando. No requiere instalación.' },
      { label: 'Instalar desde Winget', code: 'winget install --id ChrisTitusTech.winutil -e', note: 'Instala una entrada en el menú Inicio para abrirlo fácilmente.' },
    ],
    whatItDoes: [
      'Instala o actualiza programas populares agrupados por categorías.',
      'Aplica ajustes de rendimiento, privacidad y escritorio con una vista de cambios antes de confirmar.',
      'Arregla Windows Update, la tienda, fuentes o el fondo de escritorio con la herramienta de reparación.',
      'Crea una ISO personalizada a partir de una ISO oficial que tú descargues.',
    ],
    bestFor: [
      'Ya tienes algo de soltura con PowerShell y quieres una herramienta muy completa.',
      'Quieres reparar Windows Update o la Microsoft Store sin reinstalar.',
      'Prefieres una herramienta mantenida por una comunidad grande y con actualizaciones frecuentes.',
    ],
    caution: [
      'Es la más potente de todas y también la que más ajustes toca: lee la descripción de cada tweak antes de marcarlo.',
      'Los ajustes de privacidad y servicios pueden desactivar funciones que uses (Xbox, impresoras, notificaciones).',
      'Ejecuta siempre la versión oficial y no variantes modificadas por terceros.',
    ],
    undo: 'La pestaña de ajustes permite volver a los valores por defecto con el botón de restablecer, y el punto de restauración recupera el estado anterior. Para programas instalados, desinstálalos desde Configuración.',
    guide: { label: 'Ver guía de WinUtil paso a paso', href: '/guias/primer-uso-winutil/' },
    image: {
      src: '/images/herramientas/winutil.png',
      alt: 'Ventana de WinUtil en la pestaña Tweaks, con la lista de ajustes esenciales y los interruptores de personalización.',
    },
    video: {
      url: 'https://www.youtube.com/watch?v=_B7c6J5xtTg',
      title: 'Windows Utility 2026: The Biggest Update Yet',
      channel: 'Chris Titus Tech',
      lang: 'en',
      duration: '12:04',
      thumb: '/images/videos/_B7c6J5xtTg.jpg',
      note: 'Vídeo del creador de WinUtil, en inglés, sobre la versión más reciente.',
    },
    verifiedOn: '15/12/2026',
  },
  {
    slug: 'tiny11-builder',
    name: 'Tiny11 Builder',
    maker: 'NTDEV',
    tagline: 'Crea tu propia ISO reducida desde una imagen oficial de Windows 11.',
    summary:
      'Aplicación para Windows que toma una ISO oficial de Windows 11 (la descargas tú de Microsoft) y genera una nueva imagen más ligera, sin aplicaciones preinstaladas y con la opción de saltar requisitos como TPM, Secure Boot o cuenta de Microsoft.',
    os: ['Windows 11 (22H2 o superior)', 'Imagen ARM64 o x64'],
    osLabel: 'Windows 11 (22H2+)',
    ease: 'Avanzado',
    risk: 'alto',
    license: 'Código visible en GitHub (sin licencia SPDX declarada)',
    freeText: 'Gratis',
    web: 'https://github.com/ntdevlabs/tiny11builder',
    repo: 'https://github.com/ntdevlabs/tiny11builder',
    releases: 'https://github.com/ntdevlabs/tiny11builder/releases',
    docs: 'https://github.com/ntdevlabs/tiny11builder#readme',
    install: [
      { label: 'Descargar la aplicación', code: 'https://github.com/ntdevlabs/tiny11builder/releases', note: 'Elige x64 para Intel/AMD o ARM64 para equipos ARM. Descomprime el ZIP completo antes de abrir Tiny11Builder.exe.' },
      { label: 'ISO oficial de Windows 11', code: 'https://www.microsoft.com/software-download/windows11', note: 'Tiny11 Builder parte de una imagen oficial de Microsoft: no descargues Windows de otros sitios.' },
    ],
    whatItDoes: [
      'Tres modos: Tiny11 (conserva Windows Update, Defender y recuperación), Custom (eliges qué quitar) y Tiny11 Core (para máquinas virtuales de prueba).',
      'Quita aplicaciones y componentes opcionales de la imagen.',
      'Puede saltar los requisitos de hardware y la cuenta de Microsoft durante la instalación.',
      'Descarga por ti la imagen oficial o usa una ISO que ya tengas.',
    ],
    bestFor: [
      'Quieres una instalación limpia y ligera en un equipo antiguo o de pocos recursos.',
      'Prefieres construir tu propia ISO antes que descargar una hecha por terceros.',
      'Vas a probar primero en una máquina virtual.',
    ],
    caution: [
      'El modo Core no recibe actualizaciones, no tiene recuperación y desactiva Defender: solo para pruebas en máquina virtual.',
      'Las eliminaciones avanzadas de Custom pueden romper el arranque, aplicaciones o idiomas.',
      'Una ISO modificada no tiene soporte de Microsoft y necesita una licencia válida de Windows.',
      'Prueba siempre el resultado en una máquina virtual antes de instalarlo en tu equipo principal.',
    ],
    undo: 'Vuelve a instalar Windows con la ISO oficial de Microsoft o con tu archivo de copia de seguridad. La app no modifica la ISO original, así que puedes generar otra imagen cuando quieras. Si el equipo no arranca, usa un USB con el instalador oficial para reparar o reinstalar.',
    guide: { label: 'Ver guía para crear tu ISO', href: '/guias/crear-iso-tiny11/' },
    image: {
      src: '/images/herramientas/tiny11-builder.png',
      alt: 'Pantalla de bienvenida de Tiny11 Builder con los tres modos: Tiny11, Tiny11 Core y Custom.',
    },
    gallery: [
      {
        src: '/images/herramientas/tiny11-builder-ajustes.png',
        alt: 'Pantalla de ajustes de compilación de Tiny11 Builder.',
        caption: 'Ajustes de compilación antes de generar la ISO.',
      },
    ],
    video: {
      url: 'https://www.youtube.com/watch?v=LfEWIz5mQ8A',
      title: 'tiny11 builder, reimagined. Now with a new interface and more features!',
      channel: 'NTDEV',
      lang: 'en',
      duration: '1:45',
      thumb: '/images/videos/LfEWIz5mQ8A.jpg',
      note: 'Presentación breve del autor (en inglés) de la nueva interfaz de Tiny11 Builder.',
    },
    verifiedOn: '15/12/2026',
  },
];

export function getTool(slug: string) {
  return herramientas.find((t) => t.slug === slug);
}
