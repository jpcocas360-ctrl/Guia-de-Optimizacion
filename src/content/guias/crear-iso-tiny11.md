---
title: "Crea tu ISO ligera de Windows 11 con Tiny11 Builder"
description: "Desde una ISO oficial de Microsoft hasta un instalador más ligero, con prueba en máquina virtual antes de tocar tu equipo."
minutes: 10
level: "Avanzado"
order: 11
updated: "2026-12-15"
image: "/images/herramientas/tiny11-builder.png"
imageAlt: "Pantalla de bienvenida de Tiny11 Builder con los modos Tiny11, Tiny11 Core y Custom."
categoria: "reinstalar"
---

Tiny11 Builder toma una imagen oficial de Windows 11, le quita aplicaciones preinstaladas y genera una ISO nueva. Es la forma más segura de tener una ISO modificada: la construyes tú a partir de la fuente oficial.

![Pantalla de ajustes de compilación de Tiny11 Builder.](/images/herramientas/tiny11-builder-ajustes.png)

## 1. Lo que necesitas

- Una ISO oficial de Windows 11 (22H2 o superior). Descárgala de `microsoft.com`.
- Unos 25 GB libres en el disco.
- La aplicación Tiny11 Builder desde GitHub Releases. Elige x64 para Intel o AMD y ARM64 para equipos ARM.
- Una licencia válida de Windows y una copia de seguridad de tus archivos.

## 2. Prepara la aplicación

1. Descarga el ZIP de Tiny11 Builder y **descomprímelo entero**.
2. Abre `Tiny11Builder.exe` y acepta el aviso de administrador.
3. Cuando la app lo pida, elige tu ISO oficial o deja que descargue ella una imagen oficial.

## 3. Elige el modo

- **Tiny11:** la opción recomendada para un equipo real. Conserva Windows Update, Defender y recuperación.
- **Custom:** eliges qué quitar. No marques cosas que no entiendas: algunas pueden romper el arranque o los idiomas.
- **Tiny11 Core:** sin actualizaciones, sin recuperación y sin Defender. Solo para máquinas virtuales de prueba.

## 4. Construye la ISO

Revisa las opciones, elige dónde guardar el resultado y pulsa el botón para construir. Tardará varios minutos. La ISO original no se modifica.

## 5. Prueba antes de instalar

Crea un USB arrancable con [Rufus o Ventoy](/guias/usb-arrancable-rufus-ventoy/) o monta la ISO en VirtualBox o Hyper-V. Comprueba que arranca, que funcionan el wifi, el sonido y tus programas.

## 6. Instala con cuidado

Si la prueba salió bien y tienes copia de seguridad, instala en tu equipo. Si algo falla, vuelve a la ISO oficial de Microsoft: no hay soporte de Microsoft para imágenes modificadas.

> Tiny11 Builder está pensado para imágenes de Windows 11 desde 22H2. No funciona con Windows Server ni con todas las versiones Insider.
