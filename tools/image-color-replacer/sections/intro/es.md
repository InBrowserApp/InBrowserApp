## Cómo sustituir un color de una imagen

Abre un archivo PNG, JPEG o WebP sin animación. Selecciona un píxel en la vista previa para tomar su color original o introduce un código hexadecimal de seis dígitos. Elige un color nuevo o haz transparentes los píxeles que coincidan. Compara el resultado con el original antes de descargar el PNG. La imagen permanece en tu navegador.

Por ejemplo, para cambiar un logotipo de naranja a azul, introduce `#FF8800` como color original y `#2563EB` como color nuevo. Con la tolerancia a cero, solo cambian los píxeles cuyos valores RGB coinciden exactamente. El cambio se aplica a todas las zonas de ese color, aunque estén muy separadas.

## ¿Cómo funciona la tolerancia?

Si en un JPEG los bordes tienen tonos ligeramente distintos, aumenta la tolerancia poco a poco. El control deslizante fija la distancia máxima entre colores en el espacio RGB como porcentaje de la distancia del negro al blanco. Al 100 % se seleccionan todos los píxeles visibles. Todos reciben el mismo color, por lo que una tolerancia alta puede eliminar sombras y texturas.

## Cómo hacer transparente un color uniforme

Para quitar un fondo blanco, elige el blanco y activa la opción de transparencia. También desaparecerán los detalles blancos del objeto principal. Si la fotografía tiene un fondo complejo, prueba la [herramienta para quitar el fondo de imágenes](/es/tools/image-background-remover/).

El patrón de cuadros representa la transparencia y no aparece en el PNG. Al sustituir un color por otro, cada píxel conserva su opacidad original. Al hacerlo transparente, los píxeles coincidentes desaparecen por completo. El PNG conserva las dimensiones originales en píxeles y usa 8 bits por canal.
