---
title: "Crea un USB arrancable con Rufus o Ventoy"
description: "Prepara un USB para instalar Windows desde una ISO oficial o desde tu Tiny11, sin sustos."
minutes: 5
level: "Intermedio"
order: 7
updated: "2026-12-15"
image: "/images/guias/usb-arrancable.svg"
imageAlt: "Ilustración de un conector USB con una marca de verificación."
categoria: "reinstalar"
---

Para instalar Windows desde una ISO necesitas un USB de al menos 8 GB (16 GB si es una ISO de Windows 11 normal). El proceso borra todo lo que haya en el USB.

![Flujo: ISO oficial, grabación con Rufus o Ventoy y arranque del USB.](/images/diagramas/diagrama-usb.svg)

## Opción A: Rufus (la más conocida)

1. Descarga Rufus desde su web oficial `rufus.ie` y ábrelo.
2. En **Dispositivo**, elige tu USB.
3. En **Selección de arranque**, pulsa **ELEGIR** y busca tu archivo ISO.
4. Deja las opciones que vienen por defecto salvo que sepas lo que haces, y pulsa **EMPEZAR**.
5. Acepta los avisos y espera a que termine.

## Opción B: Ventoy (varios ISOs en un solo USB)

Ventoy instala un pequeño gestor de arranque en el USB y luego tú copias los archivos ISO como si fueran documentos.

1. Descarga Ventoy desde `ventoy.net` y ejecuta el instalador gráfico.
2. Elige tu USB y pulsa **Install**. Se borrará su contenido.
3. Cuando termines, copia tus archivos ISO al USB. Al arrancar desde él verás un menú para elegir cuál usar.

## Cómo arrancar desde el USB

1. Conecta el USB y reinicia el equipo.
2. Pulsa la tecla de menú de arranque (suele ser F12, F11, F9 o Esc; aparece un mensaje al encender).
3. Elige el USB en la lista.

> Si el USB no aparece, entra en la BIOS/UEFI y comprueba que el arranque seguro no esté bloqueando el medio, o prueba otro puerto. En equipos con una ISO modificada, desactivar el arranque seguro puede ser necesario; vuelve a activarlo cuando termines si instalaste Windows oficial.
