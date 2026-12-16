---
title: "Prepara Windows y Linux en el mismo equipo"
description: "Reduce riesgos antes de configurar un arranque dual y evita tocar las particiones sin entenderlas."
minutes: 8
level: "Avanzado"
order: 19
updated: "2026-12-15"
image: "/images/guias/linux-junto-a-windows.svg"
imageAlt: "Linux y Windows en el mismo equipo"
categoria: "linux"
---

Un arranque dual permite elegir entre Windows y Linux al encender. Implica cambiar particiones y el gestor de arranque; un error puede impedir iniciar uno de los sistemas o borrar datos. Si no tienes experiencia con particiones, usa primero una máquina virtual.

![Esquema de particiones para compartir el disco entre Windows y Linux.](/images/diagramas/diagrama-particiones.svg)

## Preparación segura

1. Haz una copia de seguridad externa de tus archivos y confirma que puedes abrirla.
2. Guarda la clave de recuperación de BitLocker si el cifrado está activado. Un cambio de arranque puede hacer que Windows la solicite.
3. Instala todas las actualizaciones de Windows y reinicia.
4. Confirma en Administración de discos que hay espacio sin asignar suficiente para Linux. No borres ni formatees particiones que no reconozcas.
5. Revisa la guía oficial de instalación de la distribución elegida y su compatibilidad con UEFI y Secure Boot.

## Durante la instalación

Si el instalador ofrece explícitamente **instalar junto a Windows**, comprueba en el resumen que conserva Windows y señala el disco correcto. Si solo ofrece borrar el disco, particionado manual o las opciones no coinciden con lo esperado, cancela. No sigas una receta genérica de particiones: los equipos y sus configuraciones cambian.

Al terminar, el menú de arranque puede permitir elegir un sistema. Si Windows no aparece, no formatees ni reinstales a ciegas. Arranca desde un medio de recuperación o busca las instrucciones del fabricante y de la distribución.

Para aprender sin modificar el disco, usa [VirtualBox](/guias/probar-linux-virtualbox/) o arranca el modo de prueba desde el [USB de Linux](/guias/usb-arrancable-linux/).
