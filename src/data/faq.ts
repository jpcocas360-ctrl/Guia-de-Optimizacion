export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: '¿Esto es seguro? ¿Puedo romper mi Windows?',
    answer: 'Las herramientas de esta web son gratuitas y de código abierto, pero modifican ajustes del sistema. Si marcas todo sin leer, puedes desinstalar algo que necesitas o dejar una función sin configurar. Por eso el primer paso siempre es crear un punto de restauración y aplicar solo lo que entiendes.',
  },
  {
    question: '¿Necesito saber programar o usar PowerShell?',
    answer: 'No. WinScript y Winhance tienen ventanas con casillas e interruptores. PowerShell solo aparece para pegar un comando de instalación copiado de la web oficial, y en esta web tienes el botón de copiar.',
  },
  {
    question: '¿Cuál elijo si es la primera vez?',
    answer: 'Si tienes Windows 11, empieza por WinScript. Si tienes Windows 10 o quieres una sola herramienta para todo, usa Winhance. WinUtil es estupenda cuando ya tienes algo de práctica. Tiny11 Builder es para crear una instalación nueva, no para optimizar la que ya tienes.',
  },
  {
    question: '¿De verdad se nota más velocidad?',
    answer: 'Sí, sobre todo en equipos con pocos recursos, muchos programas de inicio o disco duro mecánico. Quitar bloatware, telemetría y apps de inicio libera memoria y CPU. La mejora más grande en un equipo lento suele ser cambiar el disco duro por un SSD.',
  },
  {
    question: '¿Puedo volver atrás si algo sale mal?',
    answer: 'En la mayoría de los casos sí: con el punto de restauración o desactivando el ajuste en la misma herramienta. Las aplicaciones que se desinstalan se pueden volver a instalar desde Microsoft Store o desde su web oficial. Algunos cambios marcados como permanentes no se recuperan desde la app.',
  },
  {
    question: '¿Las herramientas son oficiales de Microsoft?',
    answer: 'No. Son proyectos independientes de la comunidad y no están afiliados a Microsoft. Descárgalas siempre desde su web oficial o su repositorio de GitHub enlazados aquí, nunca desde sitios de descargas que las reempaquetan.',
  },
  {
    question: '¿Qué es una ISO modificada y es legal?',
    answer: 'Es una imagen de instalación de Windows a la que se le han quitado aplicaciones o ajustado opciones. Modificar una imagen para uso personal es posible, pero necesitas una licencia válida de Windows y no tienes soporte de Microsoft. En esta web solo enlazamos el constructor oficial de Tiny11 y las imágenes publicadas por su autor, NTDEV.',
  },
  {
    question: '¿Por qué Defender dice que WinScript o Winhance son un virus?',
    answer: 'Ambas herramientas desactivan telemetría y cambian opciones del sistema, así que Windows Defender y otros antivirus pueden marcarlas como sospechosas. Es un falso positivo conocido. Aun así, descarga solo desde sus enlaces oficiales y, si algo no te da confianza, no lo ejecutes.',
  },
  {
    question: '¿Debo desactivar Windows Update o Defender?',
    answer: 'No en un equipo principal. Te ahorras unos pocos recursos a cambio de quedarte sin parches de seguridad y sin antivirus. Si quieres probarlo, hazlo en una máquina virtual y con una copia de seguridad.',
  },
  {
    question: '¿Funciona en Windows 10 y en Windows 11?',
    answer: 'Winhance y WinUtil funcionan en ambos. WinScript está pensado para Windows 11 y Tiny11 Builder trabaja con imágenes de Windows 11 desde la versión 22H2.',
  },
  {
    question: '¿Qué encontraré en las guías de Linux?',
    answer: 'Hay seis guías: una comparativa de distribuciones con enlaces oficiales, cómo crear un USB y probar Linux, cómo instalar Ubuntu, preparar un arranque dual con Windows, empezar tras la instalación y probarlo en VirtualBox. Haz una copia de seguridad antes de tocar particiones.',
  },
];

export interface Termino {
  termino: string;
  definicion: string;
}

export const glosario: Termino[] = [
  { termino: 'ISO', definicion: 'Archivo que contiene una copia completa de un disco de instalación de Windows. Se usa para crear un USB de arranque o instalar en una máquina virtual.' },
  { termino: 'Bloatware', definicion: 'Aplicaciones y servicios preinstalados que casi nadie usa (juegos, pruebas gratuitas, accesos directos) y que ocupan espacio y recursos.' },
  { termino: 'Telemetría', definicion: 'Datos sobre el uso del dispositivo y de las aplicaciones que Windows envía a Microsoft. Se puede reducir, pero no eliminar del todo en versiones normales.' },
  { termino: 'Tweak', definicion: 'Ajuste fino del sistema, normalmente en el registro o en un servicio, para cambiar cómo funciona Windows.' },
  { termino: 'Script', definicion: 'Archivo de texto con instrucciones que el equipo ejecuta en orden. Los de esta web se ejecutan en PowerShell.' },
  { termino: 'PowerShell', definicion: 'Programa de Windows donde se escriben o pegan comandos. Lo abres buscando "PowerShell" en el menú Inicio y eligiendo "Ejecutar como administrador".' },
  { termino: 'Winget', definicion: 'Gestor de programas oficial de Windows que instala y actualiza aplicaciones desde la línea de comandos.' },
  { termino: 'Punto de restauración', definicion: 'Copia de seguridad de ajustes y controladores del sistema a la que puedes volver si algo falla. No guarda tus archivos personales.' },
  { termino: 'Máquina virtual', definicion: 'Programa que simula un PC dentro de tu PC. Sirve para probar una ISO o un ajuste sin tocar tu instalación real.' },
  { termino: 'USB arrancable', definicion: 'Memoria USB preparada para que el equipo inicie desde ella e instale o repare Windows. Se crea con programas como Rufus o Ventoy.' },
  { termino: 'SHA-256', definicion: 'Una huella digital de un archivo. Si coincide con la publicada por el autor, sabes que la descarga no se ha alterado.' },
  { termino: 'BIOS o UEFI', definicion: 'Programa interno de la placa que inicia el equipo. Desde ahí se elige arrancar desde el USB cuando instalas Windows.' },
];
