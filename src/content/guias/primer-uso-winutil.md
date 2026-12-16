---
title: "WinUtil paso a paso: la navaja suiza de Windows"
description: "Cómo ejecutar WinUtil, aplicar ajustes con cabeza y usar su herramienta de reparación."
minutes: 8
level: "Intermedio"
order: 5
updated: "2026-12-15"
image: "/images/herramientas/winutil.png"
imageAlt: "Ventana de WinUtil en la pestaña Tweaks con la lista de ajustes esenciales."
categoria: "optimizar"
---

WinUtil es un script gratuito y de código abierto de Chris Titus Tech. Se abre como una ventana con pestañas: instalar programas, aplicar ajustes, reparar Windows y crear una ISO personalizada.

![Flujo de instalaciÃ³n de programas en WinUtil: elegir, instalar con Winget y actualizar.](/images/diagramas/diagrama-instalar.svg)

## 1. Ejecútalo

Abre **PowerShell como administrador** y pega:

```powershell
irm "https://christitus.com/win" | iex
```

No instala nada de forma permanente: descarga el script y muestra la ventana. Si quieres abrirlo desde el menú Inicio, instálalo con Winget:

```powershell
winget install --id ChrisTitusTech.winutil -e
```

## 2. Pestaña Install

Sirve para instalar programas conocidos de una vez. Marca lo que uses de verdad y aplica. No instales paquetes que no conoces solo porque aparezcan en la lista.

## 3. Pestaña Tweaks

Es la más potente y también la que más cuidado requiere. Verás una lista con descripciones de ajustes para escritorio, privacidad, rendimiento y servicios.

- Empieza por los ajustes de privacidad y por quitar programas de inicio.
- Antes de aplicar, revisa la lista de cambios que la propia herramienta muestra.
- No actives ajustes de "servicios" o "network" si no sabes exactamente para qué sirven: puedes quedarte sin impresora o sin red.
- Después de aplicar, reinicia.

Para deshacer, vuelve a la pestaña Tweaks, usa el botón de valores por defecto o tu [punto de restauración](/guias/punto-de-restauracion/).

## 4. Pestaña Config

Aquí se arreglan problemas típicos: Windows Update que no encuentra actualizaciones, Microsoft Store que no abre, iconos de escritorio que desaparecen o el tema visual. Activa la casilla de reparación y pulsa el botón correspondiente.

## 5. Pestaña Updates

Configura cómo se instalan las actualizaciones: por defecto, solo seguridad o desactivadas. En un equipo principal, lo sensato es dejar las actualizaciones activadas o, como mucho, retrasarlas.

> Evita la opción de desactivar Windows Update por completo en tu equipo de uso diario. Si quieres experimentar, hazlo en una máquina virtual.
