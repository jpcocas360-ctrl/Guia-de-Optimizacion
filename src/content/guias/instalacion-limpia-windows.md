---
title: "Haz una instalación limpia de Windows 11"
description: "Instala desde un USB oficial y evita borrar por error el disco equivocado."
minutes: 10
level: "Avanzado"
order: 14
updated: "2026-12-15"
image: "/images/guias/instalacion-limpia-windows.svg"
imageAlt: "Instalación limpia de Windows 11 paso a paso"
categoria: "reinstalar"
---

Una instalación limpia suele borrar los datos del disco elegido. Sigue la guía oficial de Microsoft y estas comprobaciones generales. Si la pantalla de particiones no coincide con lo que esperas, cancela.

![Esquema de particiones EFI, MSR, Windows y espacio libre en un disco.](/images/diagramas/diagrama-particiones.svg)

## Antes de arrancar

Completa [la preparación](/guias/preparar-reinstalacion-windows/), verifica tu copia de seguridad y crea el USB desde una ISO de [Microsoft](https://www.microsoft.com/software-download/). Desconecta discos externos para reducir el riesgo de elegir uno por accidente.

## Instalar

1. Arranca el equipo desde el USB usando el menú de arranque temporal del fabricante.
2. Selecciona idioma y teclado, y luego inicia la instalación.
3. Si pregunta por una clave, sigue la opción que corresponda a tu licencia y edición. No introduzcas claves encontradas en Internet.
4. Lee la pantalla de instalación personalizada y comprueba el modelo y capacidad del disco.
5. Eliminar o formatear particiones borra sus datos. Si no sabes qué particiones son, no las modifiques.
6. Confirma solo cuando el resumen indique el disco y las acciones que esperabas. Espera a que Windows copie los archivos y reinicie.
7. Retira el USB cuando el instalador lo solicite o si el equipo vuelve a iniciar el instalador desde el principio.

Después, sigue las instrucciones iniciales de Windows, conecta Internet y revisa las actualizaciones. No descargues activadores ni controladores de páginas desconocidas. Consulta [cómo prepararte](/guias/preparar-reinstalacion-windows/) y [qué revisar después](/guias/recuperacion-despues-de-reinstalar/).
