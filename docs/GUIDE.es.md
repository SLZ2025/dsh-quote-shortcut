# Citar el texto seleccionado con un atajo de teclado

Cita con el teclado el texto seleccionado de una respuesta en **DeepSeek Harness**.

DeepSeek Harness ya ofrece una acción nativa de cita al seleccionar texto en una respuesta.
Este plugin lleva esa acción al teclado: selecciona el texto, pulsa `Alt+R` y la selección
se inserta como cita de Markdown en el cuadro de mensaje activo. No hace falta copiar,
pegar ni volver a escribir.

## Requisitos

- DeepSeek Harness con el cliente Web (la aplicación de escritorio lo incluye).
- Compatibilidad declarada con DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`.

## Instalación

1. Abre **Plugins** en DeepSeek Harness.
2. Instala el paquete `dsh-quote-shortcut@0.2.0`.
3. Si la parte cliente no se activa de inmediato, **recarga la página una vez**.

Para desarrollo local, entrega al instalador la ruta absoluta de este directorio en lugar
del nombre del paquete npm.

## Uso

1. Selecciona texto en una respuesta para que esté disponible la acción nativa de cita.
2. Pulsa `Alt+R` en DeepSeek Harness Desktop para Windows, macOS o Linux.
3. El texto seleccionado se inserta como cita de Markdown en el cuadro de mensaje activo.

En un perfil Web basado en navegador no hay atajo predeterminado; asígnalo en los ajustes.
Si no hay una selección de texto utilizable o hay un diálogo modal abierto, el atajo no se
captura y las demás acciones siguen funcionando.

## Cambiar el atajo

Abre **Ajustes → Atajos de teclado** (`Ctrl+/` en Windows), busca `引用选中文本`,
`quote` o `quote selection`, selecciona el comando y graba la combinación que prefieras.
Ahí también puedes quitar la asignación o restaurar la predeterminada.

La etiqueta del comando se muestra actualmente como `引用选中文本` en todos los idiomas
de la interfaz; sus alias en inglés siguen siendo buscables.

## Conviene saber

- **Nativa, no emulada.** El plugin llama a la acción de cita y a la vía de inserción en el
  cuadro de mensaje del propio DSH. No analiza Markdown, no modifica el DOM del cuadro de
  mensaje ni accede al portapapeles.
- **Consciente de la selección.** Si la selección desapareció o el cuadro de mensaje rechaza
  la cita, no se inserta nada y la selección queda intacta.
- **Solo cliente y autocontenido.** Sin rutas de Host, dependencias adicionales, peticiones
  de red, telemetría ni almacenamiento persistente.
- **Verificado en Windows Desktop.** Los valores predeterminados para macOS y Linux usan las
  mismas API públicas, pero no se probaron por separado en esos sistemas.

Para ver el registro del atajo, el puente oculto de selección y las notas de ciclo de vida,
consulta los
[detalles técnicos](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/docs/DETAIL.md)
y el [README en inglés](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/README.md).
