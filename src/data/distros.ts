import type { VideoInfo } from './videos';

export interface Distro {
  id: string;
  nombre: string;
  lema: string;
  descripcion: string;
  paraQuien: string;
  requisitos: string;
  dificultad: 'Fácil' | 'Intermedia' | 'Avanzada';
  color: string;
  sitio: string;
  descarga: string;
  logo: string;
  vista: string;
  video?: VideoInfo;
}

export const distros: Distro[] = [
  {
    id: 'ubuntu', nombre: 'Ubuntu', lema: 'La opción fácil para empezar',
    descripcion: 'Una distribución popular con escritorio GNOME, instalador gráfico y amplia documentación.',
    paraQuien: 'Quien quiere una experiencia sencilla, soporte amplio y ayuda fácil de encontrar.',
    requisitos: 'Consulta la versión en la página oficial; el escritorio estándar necesita un equipo moderno.',
    dificultad: 'Fácil', color: '#e95420', sitio: 'https://ubuntu.com/', descarga: 'https://ubuntu.com/download/desktop', logo: '/images/distros/ubuntu-logo.png', vista: '/images/distros/ubuntu-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=b36u-nlqV0w', title: 'Ubuntu 26.04: todas las novedades', channel: 'De Windows a Linux', lang: 'es', duration: '21:13', thumb: '/images/videos/b36u-nlqV0w.jpg' },
  },
  {
    id: 'mint', nombre: 'Linux Mint', lema: 'Familiar para quien viene de Windows',
    descripcion: 'Cinnamon ofrece una barra de tareas y un menú de aplicaciones tradicionales. También hay ediciones Xfce y MATE.',
    paraQuien: 'Quien prefiere un escritorio clásico y una curva de aprendizaje suave.',
    requisitos: 'La edición Xfce suele ser más ligera; revisa los requisitos de la edición elegida.',
    dificultad: 'Fácil', color: '#87cf3e', sitio: 'https://linuxmint.com/', descarga: 'https://linuxmint.com/download.php', logo: '/images/distros/mint-logo.png', vista: '/images/distros/mint-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=PIquthJds1E', title: 'Cómo es Linux Mint 22, en español', channel: 'El Software Libre', lang: 'es', duration: '8:03', thumb: '/images/videos/PIquthJds1E.jpg' },
  },
  {
    id: 'fedora', nombre: 'Fedora Workstation', lema: 'Actual y enfocada en el escritorio',
    descripcion: 'Un sistema de escritorio con GNOME y paquetes recientes, respaldado por el Fedora Project.',
    paraQuien: 'Quien quiere software reciente y no le importa actualizar con más frecuencia.',
    requisitos: 'Comprueba el hardware recomendado y la imagen adecuada en la página oficial.',
    dificultad: 'Intermedia', color: '#51a2da', sitio: 'https://fedoraproject.org/workstation/', descarga: 'https://fedoraproject.org/workstation/download/', logo: '/images/distros/fedora-logo.png', vista: '/images/distros/fedora-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=iqZOL3hcSNk', title: 'Fedora 44 Workstation: review completa de GNOME 50', channel: 'Máquinas Linuxeras', lang: 'es', duration: '38:32', thumb: '/images/videos/iqZOL3hcSNk.jpg' },
  },
  {
    id: 'debian', nombre: 'Debian', lema: 'Estabilidad y muchas opciones',
    descripcion: 'Una distribución comunitaria muy flexible, con varias opciones de escritorio y métodos de instalación.',
    paraQuien: 'Quien valora la estabilidad y está dispuesto a elegir opciones durante la instalación.',
    requisitos: 'Dependen del escritorio y la imagen; la página oficial ofrece instaladores para distintos equipos.',
    dificultad: 'Intermedia', color: '#d70a53', sitio: 'https://www.debian.org/', descarga: 'https://www.debian.org/download', logo: '/images/distros/debian-logo.png', vista: '/images/distros/debian-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=CPBXL2WpAXg', title: 'Debian 12: cómo sacarle el máximo partido', channel: 'Reng Tech', lang: 'es', duration: '16:17', thumb: '/images/videos/CPBXL2WpAXg.jpg' },
  },
  {
    id: 'zorin', nombre: 'Zorin OS', lema: 'Diseño pulido y transición sencilla',
    descripcion: 'Una distribución basada en Ubuntu que ofrece diseños de escritorio familiares y una edición gratuita.',
    paraQuien: 'Quien quiere una apariencia cuidada y una transición guiada desde Windows.',
    requisitos: 'Consulta los requisitos de la versión y edición antes de descargar.',
    dificultad: 'Fácil', color: '#15a6c9', sitio: 'https://zorin.com/os/', descarga: 'https://zorin.com/os/download/', logo: '/images/distros/zorin-logo.png', vista: '/images/distros/zorin-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=LI9w-NuYq0k', title: 'Zorin OS 18.1: el Linux que cualquiera puede usar', channel: 'Soy David PC Tech', lang: 'es', duration: '18:06', thumb: '/images/videos/LI9w-NuYq0k.jpg' },
  },
  {
    id: 'pop-os', nombre: 'Pop!_OS', lema: 'Cómodo para crear y trabajar',
    descripcion: 'Sistema de System76 con escritorio COSMIC y descargas separadas según el hardware gráfico.',
    paraQuien: 'Quien quiere una estación de trabajo lista para usar y puede seguir sus requisitos de arranque.',
    requisitos: 'La web oficial indica imagen genérica o NVIDIA y recomienda desactivar Secure Boot para instalar.',
    dificultad: 'Intermedia', color: '#6b4ce6', sitio: 'https://system76.com/pop/', descarga: 'https://system76.com/download-pop/', logo: '/images/distros/pop-os-logo.png', vista: '/images/distros/pop-os-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=Q22fIJY4jYc', title: 'Pop!_OS 24.04 LTS: el escritorio COSMIC', channel: 'Tuxito Linux', lang: 'es', duration: '17:25', thumb: '/images/videos/Q22fIJY4jYc.jpg' },
  },
  {
    id: 'manjaro', nombre: 'Manjaro', lema: 'Rolling release con instalador gráfico',
    descripcion: 'Distribución basada en Arch que publica distintas ediciones de escritorio y actualizaciones continuas.',
    paraQuien: 'Quien quiere software reciente y acepta aprender su ciclo de actualizaciones.',
    requisitos: 'Elige la edición y revisa sus requisitos en la página del proyecto.',
    dificultad: 'Intermedia', color: '#35bf5c', sitio: 'https://manjaro.org/', descarga: 'https://manjaro.org/download/', logo: '/images/distros/manjaro-logo.png', vista: '/images/distros/manjaro-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=CwIn9sAAoTI', title: 'Manjaro Linux 26.1.0: review en español', channel: 'DistroStars', lang: 'es', duration: '16:04', thumb: '/images/videos/CwIn9sAAoTI.jpg' },
  },
  {
    id: 'arch', nombre: 'Arch Linux', lema: 'Control detallado para usuarios expertos',
    descripcion: 'Sistema minimalista con instalación y configuración manuales y documentación comunitaria extensa.',
    paraQuien: 'Quien ya tiene experiencia con Linux y quiere configurar el sistema desde la base.',
    requisitos: 'Requiere conexión y seguir cuidadosamente la guía oficial de instalación.',
    dificultad: 'Avanzada', color: '#1793d1', sitio: 'https://archlinux.org/', descarga: 'https://archlinux.org/download/', logo: '/images/distros/arch-logo.png', vista: '/images/distros/arch-vista.webp',
    video: { url: 'https://www.youtube.com/watch?v=QUZjYj0oTxY', title: 'Arch es fácil: introducción y guía a Arch Linux', channel: 'Kimu x64', lang: 'es', duration: '24:40', thumb: '/images/videos/QUZjYj0oTxY.jpg' },
  },
];
