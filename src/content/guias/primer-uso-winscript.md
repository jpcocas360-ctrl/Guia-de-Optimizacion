---
title: "WinScript paso a paso: tu primera optimización en Windows 11"
description: "Instala o abre WinScript, elige solo los ajustes que entiendes y aplica tu primer script sin sustos."
minutes: 7
level: "Principiante"
order: 3
updated: "2026-12-15"
image: "/images/herramientas/winscript.webp"
imageAlt: "Ventana de WinScript con el script generado en la pestaña Run Script."
categoria: "optimizar"
---

WinScript te deja marcar casillas como si fueras a cambiar ajustes de Windows y genera un script que aplica solo lo que elegiste. Es ideal para empezar porque ves cada opción con su explicación antes de hacer nada.

![Pestaña Debloat de WinScript con aplicaciones preinstaladas de Windows.](/images/herramientas/winscript-debloat.webp)

![Interruptores recomendados: desactiva telemetrÃ­a y publicidad, revisa el inicio y mantÃ©n Windows Update y Defender activos.](/images/diagramas/diagrama-interruptores.svg)

## 1. Prepara el equipo

- Crea tu [punto de restauración](/guias/punto-de-restauracion/).
- Actualiza Windows desde **Configuración > Windows Update**.
- Cierra tus programas. El proceso puede reiniciar el Explorador o la interfaz.

## 2. Instala o abre WinScript

Elige una de estas dos formas. Ambas se ejecutan en PowerShell: pulsa la tecla Windows, escribe **PowerShell**, haz clic derecho en **Windows PowerShell** y elige **Ejecutar como administrador**.

**Opción A, instalar con Winget (recomendada):**

```powershell
winget install winscript
```

Después de instalarlo, ábrelo desde el menú Inicio.

**Opción B, versión portable desde la web oficial:**

```powershell
irm "https://winscript.cc/irm" | iex
```

> Pega los comandos solo desde la web oficial `winscript.cc` o el repositorio de GitHub del autor. No copies comandos de vídeos, foros o grupos de mensajería.

## 3. Recorre las categorías con calma

La ventana se parece a la Configuración de Windows y tiene cuatro bloques:

- **Debloat:** quitar aplicaciones preinstaladas que no usas. Empieza quitando juegos, redes sociales y apps de terceros. Ten cuidado con Microsoft Store, Edge o OneDrive si los usas.
- **Privacidad:** desactivar telemetría y permisos de las apps. Buenas opciones para casi todo el mundo.
- **Rendimiento:** plan de energía, servicios en segundo plano, retraso del ratón. Elige solo lo que sepas que necesitas.
- **Apps:** instalar programas de una vez con Winget. Puedes saltarte este bloque.

No hace falta marcar todo. Menos es más: es mejor una primera pasada con ajustes seguros y otra más adelante si quieres afinar.

## 4. Revisa y aplica

Pulsa **Aplicar** para que WinScript aplique los cambios. Si la opción te deja revisar o guardar el script generado, échale un vistazo: cada línea debería corresponder a algo que marcaste.

## 5. Reinicia y comprueba

Reinicia cuando termine. Revisa lo que usas a diario: wifi, sonido, tienda, impresora, OneDrive si lo usabas. Si algo se comporta raro, vuelve al punto de restauración o desmarca la opción que causó el cambio.

## Para quitar los cambios

Abre WinScript otra vez, desmarca los ajustes que aplicaste y vuelve a aplicar. Lo que se desinstaló (por ejemplo, Microsoft Store) se reinstala desde la tienda o desde la web oficial de Microsoft. Ante la duda, el [punto de restauración](/guias/punto-de-restauracion/) lo devuelve todo.
