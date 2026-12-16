---
title: "Instala Ubuntu paso a paso"
description: "Prepara una copia de seguridad, prueba el instalador y elige con cuidado el disco donde instalar."
minutes: 10
level: "Intermedio"
order: 18
updated: "2026-12-15"
image: "/images/guias/instala-ubuntu.svg"
imageAlt: "Instalación de Ubuntu paso a paso"
categoria: "linux"
---

Esta guía resume el flujo habitual del instalador de Ubuntu Desktop. Las pantallas pueden cambiar entre versiones. Lee la [documentación oficial de instalación](https://ubuntu.com/tutorials/install-ubuntu-desktop) antes de empezar.

![Cuatro pasos de la instalación limpia: arrancar del USB, idioma, disco y reinicio.](/images/diagramas/diagrama-instalacion.svg)

## Antes de empezar

- Guarda tus archivos importantes en un disco externo o en otro lugar seguro.
- Conecta el portátil a la corriente y ten disponible una conexión a Internet.
- Descarga la ISO desde [ubuntu.com](https://ubuntu.com/download/desktop), comprueba su SHA-256 y crea el USB siguiendo [esta guía](/guias/usb-arrancable-linux/).
- Si es tu primer contacto, arranca el modo **Probar Ubuntu** y revisa Wi-Fi, sonido y pantalla.

## Instalar

1. Desde la sesión Live, abre **Install Ubuntu** (el nombre puede variar) y selecciona idioma y distribución del teclado.
2. Elige instalación interactiva y las opciones de aplicaciones que prefieras. Las opciones de terceros pueden requerir conexión y confirmación adicional.
3. Lee la pantalla de **tipo de instalación** con especial cuidado.
4. Si quieres reemplazar todo el contenido de un disco, verifica que elegiste el disco correcto. Esa opción elimina sus particiones y archivos.
5. Si quieres conservar Windows, detente aquí y consulta primero [arranque dual](/guias/linux-junto-a-windows/). No elijas borrar el disco.
6. Completa zona horaria y datos de usuario, confirma el resumen y espera a que termine.
7. Reinicia cuando lo indique el instalador y retira el USB al pedírtelo.

## Después de instalar

Conéctate a Internet, instala las actualizaciones desde la herramienta del sistema y reinicia si te lo solicita. Revisa que funcionen audio, cámara, suspensión y Wi-Fi. Guarda una copia de tus archivos en una ubicación independiente.

Si el instalador muestra un disco o una opción de particionado que no entiendes, cancela y pide ayuda antes de confirmar. Nunca adivines en la pantalla que escribe cambios en el disco.
