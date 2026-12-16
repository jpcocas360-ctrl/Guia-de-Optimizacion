---
title: "Crea un USB para probar o instalar Linux"
description: "Prepara una memoria USB desde Windows y conserva tus archivos antes de borrar el dispositivo."
minutes: 6
level: "Principiante"
order: 17
updated: "2026-12-15"
image: "/images/guias/usb-arrancable-linux.svg"
imageAlt: "USB arrancable para probar o instalar Linux"
categoria: "linux"
---

Necesitas una memoria USB vacía de al menos 8 GB y la ISO descargada desde el sitio oficial de la distribución. **Crear el instalador borra todo el contenido del USB**, así que copia antes sus archivos a otro lugar.

![Flujo: ISO de Linux, grabación con Rufus y arranque del USB sin tocar el disco.](/images/diagramas/diagrama-usb.svg)

## Crear el USB con Rufus

1. Descarga Rufus desde [rufus.ie](https://rufus.ie/) y ábrelo.
2. Conecta el USB y revisa con cuidado el nombre y la capacidad del dispositivo seleccionado.
3. En **Selección de arranque**, elige **Disco o imagen ISO** y pulsa **Seleccionar**.
4. Busca la ISO oficial que descargaste. Deja las opciones recomendadas por Rufus salvo que la guía de tu distribución indique otra cosa.
5. Pulsa **Empezar**, confirma que se borrará el USB y espera a que indique que está listo.

También puedes usar la aplicación oficial de escritura de la distribución, si ofrece una para Windows. Descárgala solo desde el sitio del proyecto.

## Arrancar en modo de prueba

1. Deja el USB conectado y reinicia el PC.
2. Abre el menú de arranque temporal (la tecla depende del fabricante; consulta su manual).
3. Elige la entrada del USB que comience por **UEFI** si aparece.
4. En el menú de Linux, elige **Probar**, **Try** o **Live** para iniciar sin instalar.

Prueba Wi-Fi, sonido, pantalla, cámara y accesorios que uses. El modo Live funciona desde el USB y no debería modificar el disco interno; los archivos de esa sesión temporal se pierden al apagar. No pulses **Instalar** hasta tener una copia de seguridad.

## Arrancar en modo de prueba

1. Deja el USB conectado y reinicia el PC.
2. Abre el menú de arranque temporal (la tecla depende del fabricante: consulta su manual; suele mostrarse al encender).
3. Elige la entrada del USB que comience por **UEFI** si aparece.
4. En el menú de Linux, elige la opción para probarlo sin instalar.

El modo de prueba se ejecuta desde el USB y no debería cambiar el disco interno. Aun así, no pulses **Instalar** hasta estar listo y tener copia de seguridad. Si el USB no inicia, vuelve al menú de arranque y prueba otra entrada UEFI o recrea el medio.

Después de probarlo, apaga desde el menú del sistema y retira el USB. Para instalar, sigue la [guía de instalación de Ubuntu](/guias/instala-ubuntu/); los pasos pueden cambiar según la distribución. Si solo quieres explorar Linux, también puedes probarlo en [VirtualBox](/guias/probar-linux-virtualbox/).
