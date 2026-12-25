## Cómo añadir una marca de tiempo a un mensaje de Discord

Elige la zona horaria del evento e introduce allí la fecha y la hora. Copia una etiqueta y pégala directamente en el mensaje, sin acentos graves. La vista previa usa la zona horaria de tu dispositivo. Discord muestra el mismo instante en la zona horaria y el idioma de cada lector, por lo que la fecha puede variar un día.

## ¿Qué formato de marca de tiempo de Discord debo usar?

Para anunciar un evento, combina la fecha y hora completas con una cuenta atrás. Por ejemplo, `<t:1767225600:F>` y `<t:1767225600:R>` se refieren al 1 de enero de 2026 a las 00:00 UTC. El primero muestra el día de la semana, la fecha y la hora. El segundo cambia a medida que se acerca el evento y después muestra el tiempo transcurrido.

Los [formatos de marca de tiempo de Discord](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) distinguen entre mayúsculas y minúsculas. Usa `t` o `T` para la hora, `d` o `D` para una fecha, `f` o `F` para una fecha con el nombre del mes y la hora, y `s` o `S` para una fecha numérica con hora. La vista previa aproxima las expresiones y los redondeos de Discord.

## ¿Por qué parece incorrecta la hora?

Discord usa segundos Unix enteros. Al pegar milisegundos se añaden tres cifras. Comprueba un número con el [conversor de marcas de tiempo Unix](/es/tools/unix-timestamp-converter/). El día en que se retrasa el reloj, una misma hora local puede ocurrir dos veces. Selecciona el desfase UTC deseado antes de copiar. Usa el [planificador de reuniones](/es/tools/meeting-time-planner/) para encontrar una hora adecuada para varias ciudades.
