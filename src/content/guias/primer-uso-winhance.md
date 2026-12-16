---
title: "Winhance paso a paso: optimiza Windows 10 u 11 con interruptores"
description: "Instala Winhance, aplica la configuración recomendada y aprende a deshacer cada cambio."
minutes: 7
level: "Principiante"
order: 4
updated: "2026-12-15"
image: "/images/herramientas/winhance.png"
imageAlt: "Ventana de Winhance con la lista de aplicaciones de Windows en la sección Software y Apps."
categoria: "optimizar"
---

Winhance funciona en Windows 10 y 11. Tiene secciones separadas para quitar aplicaciones, optimizar, personalizar y crear instalaciones nuevas. Cada interruptor explica qué cambia antes de que lo actives.

![Interruptores recomendados: desactiva telemetrÃ­a y publicidad, revisa el inicio y mantÃ©n Windows Update y Defender activos.](/images/diagramas/diagrama-interruptores.svg)

## 1. Antes de empezar

- Crea tu [punto de restauración](/guias/punto-de-restauracion/).
- Cierra los programas abiertos.
- Ten claro qué usas: si necesitas Microsoft Store, Edge, OneDrive o Xbox, no los quites.

## 2. Instala Winhance

Abre **PowerShell como administrador** y pega:

```powershell
irm "https://get.winhance.net" | iex
```

El instalador te deja elegir entre la versión instalable y la portable. La portable se puede llevar en un USB y no deja accesos directos. También puedes descargar el instalador desde [winhance.net](https://winhance.net/).

> Descarga siempre desde `winhance.net` o desde el GitHub del autor. Si Defender te avisa de que es sospechoso, es un falso positivo conocido porque la app cambia ajustes del sistema.

## 3. Las cinco secciones, en lenguaje llano

1. **Software y aplicaciones:** lista de aplicaciones de Windows que puedes quitar y programas externos que puedes instalar con Winget. Revisa una por una.
2. **Optimizar:** privacidad, energía, rendimiento, Windows Update, notificaciones y sonido. Puedes aplicar el conjunto recomendado y luego revisar tarjeta por tarjeta.
3. **Personalizar:** tema oscuro, barra de tareas, menú Inicio, Explorador, reloj e idioma.
4. **Unattend:** crea un archivo de respuesta para automatizar una instalación desde cero. Déjalo para más adelante.
5. **WIMUtil:** añade esos ajustes y controladores a una ISO oficial de Microsoft. Es la parte más avanzada.

## 4. Primera pasada recomendada

- En **Optimizar**, pulsa el botón de configuración recomendada si lo ves, o activa al menos los bloques de privacidad y rendimiento que entiendas.
- En **Software y aplicaciones**, quita solo lo que no uses. Fíjate en las etiquetas: algunas apps son permanentes y no se reinstalan desde la app.
- Deja **Unattend** y **WIMUtil** para cuando te sientas cómodo o para una segunda lectura.

## 5. Deshacer cambios

- Vuelve a abrir Winhance y desactiva el interruptor que cambiaste.
- Usa las acciones rápidas de restaurar valores de Windows de cada sección.
- Guarda tu configuración en un archivo desde los ajustes de Winhance para reutilizarla o revisar qué tenías aplicado.
- Si algo va mal de verdad, usa el [punto de restauración](/guias/punto-de-restauracion/).
