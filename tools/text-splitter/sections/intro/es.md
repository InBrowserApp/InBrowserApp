## Cómo dividir un mensaje largo por número de caracteres

Pega el texto e introduce la longitud máxima de cada parte. Usa las flechas para revisar y copiar una parte a la vez. Para guardar todas, descarga el ZIP. Sus archivos de texto UTF-8 numerados siguen el orden original.

Por ejemplo, si un formulario acepta 500 caracteres, fija el máximo en 500. Con los cortes en espacios activados, una parte puede terminar antes para mantener junta la siguiente palabra. Una palabra más larga que el límite se divide. Desactiva la opción para llenar cada parte lo máximo posible.

## ¿Qué cuenta como carácter?

**Caracteres visibles** cuenta grupos de grafemas. Una letra con acento combinado o un emoji de familia puede contener varios puntos de código Unicode y contar como uno. Los espacios y saltos de línea también cuentan.

**Unidades de código UTF-16** coincide con el límite de longitud de muchos formularios web. Por ejemplo, 📝 ocupa dos unidades. El divisor nunca corta un carácter por la mitad. Si un carácter supera el límite, auméntalo o cambia el método de conteo. Algunos sitios cuentan bytes, tokens o enlaces de otra manera.

## ¿Puedo volver a unir el texto?

Las partes conservan los espacios y saltos de línea del cuadro de texto. Únelas en orden sin añadir separadores para recuperar el texto. La [herramienta para combinar archivos de texto](/es/tools/merge-text-files/) puede unir los archivos extraídos. El procesamiento permanece en tu navegador.
