---
title: "Descarga Windows desde Microsoft y verifica la ISO"
description: "Encuentra la imagen oficial adecuada y comprueba su huella antes de crear un USB."
minutes: 5
level: "Principiante"
order: 13
updated: "2026-12-15"
image: "/images/guias/descargar-windows-oficial.svg"
imageAlt: "ISO oficial de Windows lista para descargar y verificar"
categoria: "reinstalar"
---

Descarga Windows desde la página de [descargas de Microsoft](https://www.microsoft.com/software-download/). Elige Windows 10 u 11 según la licencia, compatibilidad y necesidad del equipo; no uses una ISO reempaquetada por una web de terceros.

![Flujo para descargar y verificar una ISO oficial antes de usarla.](/images/diagramas/diagrama-sha256.svg)

## Pasos

1. Abre la página oficial de Microsoft y busca la sección de descarga de la versión que necesitas.
2. Sigue el método que ofrece la página: herramienta de creación de medios o descarga de imagen ISO.
3. Si aparece una selección de idioma o edición, anota lo que eliges y confirma que coincide con la licencia del equipo.
4. Espera a que termine la descarga. No interrumpas el proceso ni cambies el nombre de la ISO sin necesidad.
5. Si Microsoft publica una suma de comprobación para esa versión, compárala con la [guía de SHA-256](/guias/verificar-sha256/).
6. Crea el USB siguiendo [Rufus o Ventoy](/guias/usb-arrancable-rufus-ventoy/).

La página de Microsoft puede cambiar la disponibilidad de versiones, idiomas y métodos. Consulta allí los requisitos actuales. Una ISO oficial no reemplaza la licencia de Windows, ni confirma que el equipo cumpla los requisitos de hardware.
