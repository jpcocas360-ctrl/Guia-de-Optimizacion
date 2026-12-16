---
title: "Prueba Linux en una máquina virtual"
description: "Explora una distribución dentro de Windows antes de instalarla en el disco del equipo."
minutes: 7
level: "Intermedio"
order: 21
updated: "2026-12-15"
image: "/images/guias/probar-linux-virtualbox.svg"
imageAlt: "Probar Linux en una máquina virtual"
categoria: "linux"
---

![Linux ejecutándose dentro de una máquina virtual sobre Windows.](/images/diagramas/diagrama-virtualbox.svg)

Una máquina virtual ejecuta un sistema invitado dentro de Windows. Sirve para explorar el escritorio y el instalador, aunque el rendimiento y algunos dispositivos no serán iguales que en un equipo real.

1. Descarga VirtualBox únicamente desde [virtualbox.org](https://www.virtualbox.org/wiki/Downloads) y la ISO desde el sitio oficial de la distribución.
2. En VirtualBox, crea una máquina nueva y selecciona el tipo Linux correcto.
3. Asigna memoria y espacio de disco virtual acordes con los requisitos oficiales. Deja recursos suficientes para Windows.
4. Adjunta la ISO como unidad óptica virtual y arranca la máquina.
5. Elige el modo de prueba si está disponible. No hace falta instalar Linux en el disco real para explorarlo.

El disco virtual es un archivo en Windows. No compartas carpetas personales con la máquina virtual si no lo necesitas, y no descargues herramientas de extensión desde sitios no oficiales. Si la máquina virtual no arranca, comprueba la ayuda de VirtualBox y la configuración de virtualización del fabricante; no cambies opciones de firmware sin consultar el manual.

Para instalar Linux en el equipo real, consulta primero la [guía de distribuciones](/guias/elige-tu-distribucion-linux/) y conserva una copia de seguridad.
