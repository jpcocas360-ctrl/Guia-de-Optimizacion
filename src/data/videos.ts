export interface VideoInfo {
  url: string;
  title: string;
  channel: string;
  lang: 'es' | 'en';
  duration: string;
  thumb: string;
  note?: string;
}

function v(
  id: string,
  title: string,
  channel: string,
  duration: string,
  lang: 'es' | 'en' = 'es',
  note?: string,
): VideoInfo {
  return {
    url: `https://www.youtube.com/watch?v=${id}`,
    title,
    channel,
    lang,
    duration,
    thumb: `/images/videos/${id}.jpg`,
    ...(note ? { note } : {}),
  };
}

export const videosGuias: Record<string, VideoInfo> = {
  'punto-de-restauracion': v(
    'XoNSwiSGfT0',
    'Habilitar y usar puntos de restauración del sistema en Windows 11',
    'SoyITPro',
    '8:12',
  ),
  'primer-uso-pc-manager': v(
    'E4b0g8LJ82w',
    'Microsoft PC Manager para optimizar Windows 11',
    'EL CANAL DE DANNY',
    '7:36',
  ),
  'primer-uso-winscript': v(
    '2a0Ayjuk8U8',
    'Acelera tu PC gratis: optimiza Windows al máximo con WinScript',
    'KAMBIG Centro de Estudios',
    '21:36',
    'es',
    'Vídeo extenso. Los primeros minutos cubren la instalación y los ajustes básicos.',
  ),
  'primer-uso-winhance': v(
    'CXXyskW0JP4',
    'Cómo utilizar Winhance para mejorar la experiencia con Windows',
    'El Informático',
    '3:50',
  ),
  'primer-uso-winutil': v(
    'fe86vlnfFOE',
    'Acelera Windows 11 gratis con WinUtil: debloat, tweaks y rendimiento',
    'Help Desk Soporte TI',
    '12:05',
  ),
  'perfiles-de-ajuste': v(
    'jtmt9yNfjOE',
    '10 ajustes para optimizar Windows 11 y acelerar tu PC',
    'Luis Ovalle',
    '16:40',
  ),
  'usb-arrancable-rufus-ventoy': v(
    'x_SR8p5S37c',
    'Cómo crear un USB arrancable de Windows 11 con Rufus',
    'DOCTOR PC',
    '6:44',
  ),
  'verificar-sha256': v(
    'np3BPdgRwIQ',
    'Hash de una ISO: ¿segura o alterada?',
    'Elendil Soluciones',
    '4:59',
  ),
  'deshacer-cambios': v(
    'yi_amYR8bjo',
    'Restaurar el PC a un punto anterior en Windows 11 sin perder archivos',
    'Erick Clavijo Morante',
    '2:22',
  ),
  'windows-no-arranca': v(
    '2cpUbWrm5Fs',
    'Windows no inicia y la reparación automática no funciona: qué hacer',
    'Centro de Consejos Técnicos',
    '8:39',
  ),
  'crear-iso-tiny11': v(
    'LfEWIz5mQ8A',
    'Tiny11 Builder: nueva interfaz y más funciones',
    'NTDEV',
    '1:45',
    'en',
    'Vídeo oficial del autor de la herramienta (en inglés).',
  ),
  'preparar-reinstalacion-windows': v(
    'nAT9KHKjclM',
    'Cómo hacer una copia de seguridad y restaurar Windows 11',
    'Tecnologías de la información',
    '3:52',
  ),
  'descargar-windows-oficial': v(
    'RpaM-yj2dCo',
    'Descargar Windows 11 oficial y pasarlo a un USB',
    'Marcelo PC',
    '4:59',
  ),
  'instalacion-limpia-windows': v(
    'uk-Bu91HM1Y',
    'Instalación limpia y mínima de Windows 11',
    'Ivan Napa',
    '11:52',
  ),
  'recuperacion-despues-de-reinstalar': v(
    'yNF3smyOd5A',
    'Qué hacer después de formatear o iniciar Windows por primera vez',
    'AlTops',
    '5:58',
  ),
  'elige-tu-distribucion-linux': v(
    'f2-bb202fKs',
    '¿Qué distribución de Linux elegir si soy nuevo?',
    'D:\\Kanikas: ./videos',
    '7:30',
  ),
  'usb-arrancable-linux': v(
    '20S8AE-39u4',
    'Crear un USB arrancable con Rufus para instalar Ubuntu',
    'TecnologiaBit',
    '12:05',
  ),
  'instala-ubuntu': v(
    'cQDOJb9FXnU',
    'Cómo instalar Ubuntu 24.04 paso a paso desde cero',
    'Enreta Sistemas',
    '9:14',
  ),
  'linux-junto-a-windows': v(
    'DCc4-57Jhug',
    'Instalar Ubuntu junto a Windows 11 (dual boot paso a paso)',
    'GCtech · Guillem Cortés',
    '11:07',
  ),
  'primeros-pasos-linux': v(
    'tSPhpnCbuto',
    'Primeros pasos después de instalar Linux Mint',
    'Francisco Molina · Tecnología simple',
    '8:04',
  ),
  'probar-linux-virtualbox': v(
    'KZMd0Qznfow',
    'Instalar Linux Mint con VirtualBox',
    'Luciano de la Rosa',
    '6:32',
  ),
};

export const videosSecciones: Record<'isos' | 'seguridad', VideoInfo> = {
  isos: v(
    'i6PFLfWwT7E',
    'Windows 11 26H2 Tiny11: versión más rápida y ligera',
    'Master Tutos 93',
    '9:36',
  ),
  seguridad: v(
    'M1Mq0jxJCPM',
    'Recuperar archivos cuando las opciones de reparación de inicio no sirven',
    'Tecnología productiva',
    '10:06',
  ),
};
