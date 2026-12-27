## Crear un indicador de carga para una página web

Elige un anillo giratorio, puntos pulsantes o barras en movimiento. Ajusta el ancho en píxeles y la duración de un ciclo en milisegundos. Una duración menor acelera la animación. Prueba **24 px y 900 ms** para un indicador compacto junto a «Guardando cambios…».

Usa el fondo oscuro para comprobar el color sobre otra superficie. El fondo de la vista previa y el control de pausa permanecen en el generador. Solo el color del indicador se incluye en el CSS. El texto hereda su color de la página, así que [comprueba su contraste](/es/tools/color-contrast-checker/) con el fondo real.

## Dónde colocar el HTML y el CSS

Pega el CSS en tu hoja de estilos e inserta el HTML donde deba aparecer el estado. La animación usa fotogramas clave CSS y no necesita una biblioteca JavaScript ni un archivo de imagen. Tu aplicación controla cuándo aparece el estado y cuándo se elimina o sustituye por un resultado.

El anillo gira una vez por ciclo. Los puntos y las barras usan tres elementos con retrasos escalonados. Para usar distintos diseños en una página, asigna nombres diferentes a cada conjunto de clases y fotogramas clave y actualiza sus referencias. Usa el [generador de animaciones CSS](/es/tools/css-animation-generator/) para crear una transición entre dos estados.

## Mantener útil el mensaje sin movimiento

El HTML generado usa `role="status"` para una región de estado que no interrumpe la lectura en curso y `aria-hidden="true"` para la forma decorativa. Para que los anuncios sean fiables, coloca primero una región de estado vacía en la página y actualiza su contenido al empezar el trabajo. Evita repetir el mensaje en cada ciclo de animación.

La animación solo se ejecuta cuando se cumple `prefers-reduced-motion: no-preference`. Con movimiento reducido, la forma permanece quieta y el mensaje visible. Usa un indicador cuando se desconozca el trabajo restante. Si conoces el porcentaje completado, un elemento `<progress>` con etiqueta puede ofrecer información más útil.
