---
title: "Windows no arranca: qué hacer sin entrar en pánico"
description: "Pasos sencillos para recuperar el equipo si después de optimizar o instalar una ISO no inicia correctamente."
minutes: 6
level: "Principiante"
order: 10
updated: "2026-12-15"
image: "/images/guias/windows-no-arranca.svg"
imageAlt: "Ilustración de un monitor con una equis amarilla de advertencia."
categoria: "optimizar"
---

Lo primero: respira. Tus archivos siguen en el disco en la mayoría de los casos. Lo que hay que recuperar es el arranque o la configuración de Windows.

![Flujo cuando Windows no arranca: error, entorno de recuperación y reparación o reinstalación.](/images/diagramas/diagrama-recuperar.svg)

## Si ves el logo de Windows pero no llega al escritorio

1. Enciende el equipo. Cuando aparezca el logo, mantén pulsado el botón de encendido hasta que se apague.
2. Repite el proceso tres veces. La cuarta vez Windows mostrará la pantalla de recuperación.
3. Entra en **Solucionar problemas > Opciones avanzadas**.
4. Prueba en este orden: **Restaurar el sistema**, **Reparación de inicio**, **Desinstalar actualizaciones**.

## Si el equipo ni siquiera muestra imagen

1. Desconecta todos los USB y periféricos y enciende de nuevo.
2. Comprueba que el monitor está conectado a la gráfica correcta.
3. Si acabas de cambiar algo en la BIOS/UEFI (orden de arranque, Secure Boot), entra en la BIOS y restaura los valores de fábrica.

## Si instalaste una ISO modificada y falla

1. Arranca de nuevo desde el USB con el instalador **oficial** de Microsoft.
2. Elige **Reparar el equipo** para intentar arreglar el arranque.
3. Si no funciona, reinstala Windows desde la ISO oficial y recupera tus archivos desde una copia de seguridad o conectando el disco a otro equipo.

> Si no tienes copia de seguridad de tus documentos, pide ayuda antes de formatear o reinstalar. Un técnico puede copiar tus archivos antes de tocar el disco.
