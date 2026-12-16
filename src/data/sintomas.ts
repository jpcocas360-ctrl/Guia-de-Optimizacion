export interface Sintoma {
  id: string;
  label: string;
  descripcion: string;
  href: string;
  image: string;
  tags: string[];
}

export const sintomas: Sintoma[] = [
  {
    id: 'pc-lento',
    label: 'Mi PC va lento',
    descripcion: 'Tarda en arrancar o se queda pensando',
    href: '/guias/perfiles-de-ajuste/#pc-lento-o-con-disco-duro',
    image: '/images/guias/perfiles-de-ajuste.svg',
    tags: ['lento', 'rendimiento', 'disco', 'arranque'],
  },
  {
    id: 'no-arranca',
    label: 'Windows no arranca',
    descripcion: 'Pantalla negra, error o bucle de reinicio',
    href: '/guias/windows-no-arranca/',
    image: '/images/guias/windows-no-arranca.svg',
    tags: ['arranque', 'pantalla negra', 'error', 'bucle'],
  },
  {
    id: 'reinstalar',
    label: 'Quiero reinstalar Windows',
    descripcion: 'Dejarlo limpio sin perder tus archivos',
    href: '/guias/preparar-reinstalacion-windows/',
    image: '/images/guias/reinstalar-windows.svg',
    tags: ['reinstalar', 'formatear', 'limpio', 'instalar'],
  },
  {
    id: 'bateria',
    label: 'La batería dura poco',
    descripcion: 'El portátil se agota o se calienta',
    href: '/guias/perfiles-de-ajuste/#bateria-en-portatil',
    image: '/images/guias/perfiles-de-ajuste.svg',
    tags: ['bateria', 'portatil', 'calor', 'energia'],
  },
  {
    id: 'ruido',
    label: 'Hace ruido o se calienta',
    descripcion: 'Ventilador siempre encendido o equipo lento',
    href: '/guias/primer-uso-pc-manager/',
    image: '/images/herramientas/pc-manager.webp',
    tags: ['ruido', 'calor', 'ventilador', 'limpieza'],
  },
  {
    id: 'linux',
    label: 'Quiero probar Linux',
    descripcion: 'Sin borrar Windows ni arriesgar datos',
    href: '/guias/probar-linux-virtualbox/',
    image: '/images/guias/linux.svg',
    tags: ['linux', 'ubuntu', 'mint', 'virtualbox'],
  },
  {
    id: 'iso',
    label: 'Verificar una ISO',
    descripcion: 'Comprobar que la descarga no está dañada',
    href: '/guias/verificar-sha256/',
    image: '/images/guias/verificar-sha256.svg',
    tags: ['iso', 'sha256', 'descarga', 'usb'],
  },
  {
    id: 'virus',
    label: 'Ventanas o programas raros',
    descripcion: 'Publicidad, barras o algo se instaló solo',
    href: '/seguridad/',
    image: '/images/seguridad.svg',
    tags: ['virus', 'malware', 'publicidad', 'seguridad'],
  },
];
