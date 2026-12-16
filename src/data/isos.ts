export interface IsoItem {
  nombre: string;
  archivo: string;
  detalle: string;
  tamano: string;
  fecha: string;
  riesgo: 'warn' | 'danger';
  etiqueta: string;
}

export const isosNtdev: IsoItem[] = [
  {
    nombre: 'tiny11 25H2',
    archivo: 'tiny11_25H2_Nov25.iso',
    detalle: 'Edición normal: conserva Windows Update, Defender y recuperación. Quita aplicaciones preinstaladas y permite saltar requisitos de hardware.',
    tamano: '5,3 GB',
    fecha: 'noviembre de 2025',
    riesgo: 'warn',
    etiqueta: 'Recomendada si no quieres construir la tuya',
  },
  {
    nombre: 'tiny11 25H2 (octubre de 2025)',
    archivo: 'tiny11_25H2_Oct25.iso',
    detalle: 'Versión anterior de la edición normal. Útil si la más reciente te da algún problema.',
    tamano: '5,1 GB',
    fecha: 'octubre de 2025',
    riesgo: 'warn',
    etiqueta: 'Versión anterior',
  },
  {
    nombre: 'tiny11 25H2 ARM64',
    archivo: 'tiny11_25H2_Oct25_arm64.iso',
    detalle: 'Para equipos con procesador ARM (algunos portátiles Snapdragon). No sirve en Intel ni AMD.',
    tamano: '5,2 GB',
    fecha: 'octubre de 2025',
    riesgo: 'warn',
    etiqueta: 'Solo equipos ARM',
  },
  {
    nombre: 'tiny11 Core 25H2',
    archivo: 'tiny11core_25H2_Nov25.iso',
    detalle: 'Imagen mínima sin Windows Update, sin recuperación y con Defender desactivado. Solo para máquinas virtuales de prueba.',
    tamano: '3,1 GB',
    fecha: 'noviembre de 2025',
    riesgo: 'danger',
    etiqueta: 'Solo para pruebas en máquina virtual',
  },
];

export const isosArm64 = [
  { nombre: 'tiny11 Core ARM64', archivo: 'tiny11core_25H2_Oct25_arm64.iso', tamano: '3,1 GB', fecha: 'octubre de 2025' },
];

export const enlacesIso = {
  archive: 'https://archive.org/details/tiny11_25H2',
  archiveDownload: 'https://archive.org/download/tiny11_25H2/',
  builderRepo: 'https://github.com/ntdevlabs/tiny11builder',
  builderReleases: 'https://github.com/ntdevlabs/tiny11builder/releases',
  isoOficial: 'https://www.microsoft.com/software-download/windows11',
  rufus: 'https://rufus.ie/es/',
  ventoy: 'https://www.ventoy.net/en/index.html',
  vmVirtualBox: 'https://www.virtualbox.org/',
};

export const pasosIso: { title: string; body: string }[] = [
  {
    title: '1. Comprueba que tu equipo puede con ello',
    body: 'Necesitas unos 25 GB libres, una conexión estable y, si vas a probar la ISO, una máquina virtual o un PC que puedas Permitirte reinstalar. Una ISO modificada no tiene soporte de Microsoft y siempre puede fallar.',
  },
  {
    title: '2. Descarga una ISO oficial de Windows 11',
    body: 'Entra en la web oficial de Microsoft y descarga la imagen de Windows 11 (o consigue una ISO oficial de 22H2 o superior). Tiny11 Builder la usará como base, así que no necesitas descargar Windows de ningún otro sitio.',
  },
  {
    title: '3. Descarga y abre Tiny11 Builder',
    body: 'Ve a GitHub Releases y baja el ZIP x64 (o ARM64 si tu equipo es ARM). Descomprime todo el ZIP y ejecuta Tiny11Builder.exe. Acepta el aviso de administrador.',
  },
  {
    title: '4. Elige el modo y la imagen',
    body: 'Para un equipo real usa Tiny11 o Custom. Evita Core salvo que sea una máquina virtual de prueba. Selecciona tu ISO oficial o deja que la app descargue la imagen oficial, revisa las opciones y pulsa para construir la nueva ISO.',
  },
  {
    title: '5. Prueba antes de instalar',
    body: 'Crea un USB arrancable con Rufus o Ventoy, o monta la ISO en una máquina virtual (VirtualBox o Hyper-V). Comprueba que arranca, que funciona el wifi, el sonido y los programas que usas.',
  },
  {
    title: '6. Instala solo si todo funciona',
    body: 'Haz copia de seguridad de tus archivos. Instala Windows con la ISO modificada solo si la prueba salió bien y tienes una licencia válida. Si algo falla, vuelve a la ISO oficial de Microsoft.',
  },
];
