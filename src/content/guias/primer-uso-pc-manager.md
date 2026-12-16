---
title: "PC Manager paso a paso: mantenimiento fácil y oficial de Microsoft"
description: "Instala Microsoft PC Manager, mejora el rendimiento con un clic y revisa almacenamiento, inicio y ventanas emergentes sin tocar el registro."
minutes: 6
level: "Principiante"
order: 2
updated: "2026-12-15"
image: "/images/guias/primer-uso-pc-manager.svg"
imageAlt: "Ilustración de un cohete despegando, símbolo de la mejora de rendimiento de PC Manager."
categoria: "optimizar"
---

Microsoft PC Manager es una aplicación gratuita de Microsoft para Windows 10 (versión 19042 o posterior) y Windows 11. Reúne en una sola ventana las tareas básicas de mantenimiento: liberar memoria, borrar archivos temporales, revisar el almacenamiento y controlar qué aplicaciones se abren con Windows. Es la opción más sencilla para empezar porque no toca el registro ni desactiva servicios.

![Caja de herramientas de Microsoft PC Manager con utilidades rápidas de Windows.](/images/herramientas/pc-manager-herramientas.webp)

## 1. Antes de empezar

- Crea tu [punto de restauración](/guias/punto-de-restauracion/), aunque PC Manager es de riesgo bajo.
- Guarda tu trabajo y cierra los programas abiertos.
- Ten a mano tus contraseñas: no hace falta, pero si más adelante PC Manager repara la barra de tareas o el navegador, agradecerás saber cuáles tenías.

## 2. Instala PC Manager

La forma más fiable es descargarla desde la web oficial de Microsoft:

1. Entra en [pcmanager.microsoft.com](https://pcmanager.microsoft.com/) y pulsa **Descargar**.
2. Si se abre Microsoft Store, pulsa **Obtener** o **Instalar**.
3. Si tu país no la muestra en la tienda, usa el instalador que ofrece la propia web oficial.

También puedes instalarla desde PowerShell si está disponible en tu región:

```powershell
winget install --id 9PM860492SZD --source msstore -e
```

> Descárgala solo desde `pcmanager.microsoft.com` o desde Microsoft Store. Aunque es una app oficial, la disponibilidad cambia según el país.

## 3. Primer arranque: revisa las dos casillas

Al abrirla por primera vez verás una pantalla de bienvenida con dos opciones marcadas:

- **Iniciar PC Manager al iniciar sesión:** déjala marcada solo si quieres que se abra sola con Windows. Si no, desmárcala.
- **Restaurar la configuración predeterminada de Windows:** devuelve el navegador predeterminado, la barra de tareas y otros ajustes a su estado de fábrica. Si no lo necesitas, desmárcala.

Después pulsa **Empezar**.

## 4. Qué hace cada sección

1. **Inicio:** muestra el uso de memoria, los archivos temporales y el botón **Mejorar el rendimiento** (Boost). Púlsalo cuando el equipo vaya lento: libera memoria y borra temporales.
2. **Protección:** comprueba el estado de seguridad, las actualizaciones y el navegador predeterminado, repara la barra de tareas y bloquea ventanas emergentes.
3. **Almacenamiento o limpieza profunda:** analiza el disco, detecta archivos grandes, temporales y restos de programas, y te deja elegir qué borrar antes de confirmar.
4. **Aplicaciones:** controla la administración de procesos, las **aplicaciones de inicio** y la desinstalación en profundidad.
5. **Caja de herramientas:** utilidades rápidas de Windows en un solo lugar.
6. **Minibarra:** un acceso flotante con el uso de memoria y accesos directos, si decides activarla.

## 5. Primera pasada recomendada

- Pulsa **Mejorar el rendimiento** una vez y mira cuánta memoria se libera.
- Entra en **Almacenamiento**, analiza y revisa la lista antes de borrar: deja marcado solo lo que reconozcas.
- En **Aplicaciones > Aplicaciones de inicio**, desactiva los programas que no necesitas al encender el equipo.
- En **Protección**, activa el bloqueo de ventanas emergentes si te molestan los anuncios de otras apps.
- No uses la opción de restaurar ajustes predeterminados salvo que quieras volver de verdad a fábrica.

## 6. Deshacer cambios

- **Mejorar el rendimiento** y la limpieza de temporales no cambian ajustes: no hay nada que deshacer.
- Si activaste o desactivaste programas de inicio, vuelve a la misma lista y cámbialo.
- Si usaste las funciones de reparación de Protección, revisa el navegador predeterminado y la barra de tareas en Configuración.
- Si algo no te convence, restaura tu [punto de restauración](/guias/punto-de-restauracion/).

Cuando quieras dar el siguiente paso, pasa a [WinScript](/guias/primer-uso-winscript/) en Windows 11 o a [Winhance](/guias/primer-uso-winhance/) en Windows 10 u 11.
