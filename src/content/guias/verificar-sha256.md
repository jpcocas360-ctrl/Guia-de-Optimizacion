---
title: "Comprueba que tu descarga no está alterada (SHA-256)"
description: "Aprende a verificar la huella de una ISO o un instalador con PowerShell en menos de dos minutos."
minutes: 3
level: "Principiante"
order: 8
updated: "2026-12-15"
image: "/images/guias/verificar-sha256.svg"
imageAlt: "Ilustración de un documento con una marca de verificación verde."
categoria: "reinstalar"
---

Un hash SHA-256 es una huella digital del archivo. Si la que sale en tu equipo coincide exactamente con la que publica el autor, la descarga está completa y no se ha modificado por el camino.

![Flujo para verificar una ISO: descarga, cálculo del hash SHA-256 y comparación con el valor oficial.](/images/diagramas/diagrama-sha256.svg)

## Paso a paso

1. Abre **PowerShell** (no hace falta como administrador) y escribe este comando cambiando la ruta por la de tu archivo:

```powershell
Get-FileHash "C:\Users\TuUsuario\Downloads\tiny11_25H2_Nov25.iso" -Algorithm SHA256
```

2. Espera a que termine. Verás una línea con **Hash** y una cadena larga de números y letras.
3. Compara esa cadena con la que publica el autor. Deben coincidir letra por letra; no importan las mayúsculas.

## Si no coincide

- Borra el archivo y vuelve a descargarlo desde el enlace oficial.
- Si vuelve a fallar, no lo uses: puede estar corrupto o manipulado.
- No confíes en hashes que aparezcan solo en foros o vídeos: búscalos en la web o repositorio oficial del autor.

> Algunos archivos no tienen hash publicado (por ejemplo, ciertas ISOs antigua de archive.org). En ese caso, descarga solo desde el enlace del autor y pruébalo antes en una máquina virtual.
