## Cómo encontrar frases repetidas

Pega un borrador o respuestas de una encuesta. Empieza con dos palabras por frase para encontrar pares recurrentes como **entrega rápida**. Selecciona una para una lista de frecuencias de palabras, o de tres a cinco para expresiones más largas. Usa el filtro para buscar frases que contengan una palabra o parte de ella. Descarga las filas coincidentes como CSV UTF-8. El límite es de 50.000 unidades de código UTF-16; algunos caracteres, como los emojis, cuentan como dos.

## ¿Cómo se calculan los recuentos y porcentajes?

Una secuencia de palabras consecutivas se denomina **n-grama**. Un par es un bigrama y un grupo de tres es un trigrama. La ventana de recuento avanza una palabra cada vez, por lo que las apariciones pueden solaparse.

Por ejemplo, **rojo azul rojo azul** contiene tres pares. **rojo azul** aparece dos veces y **azul rojo** una. Sus porcentajes son **66,67%** y **33,33%**. El denominador es el número total de apariciones para la longitud elegida, incluso después de filtrar. En caso de empate se conserva el orden de primera aparición.

## ¿Qué cuenta como palabra?

El navegador identifica las palabras según el idioma de la página. Los números también cuentan. Un salto de línea o un signo de puntuación separado termina una secuencia, por lo que dos respuestas en líneas distintas nunca forman una frase juntas. El navegador puede conservar puntuación interna, como un apóstrofo, dentro de una palabra.

Las mayúsculas y minúsculas se agrupan salvo que actives su distinción. Las terminaciones diferentes permanecen separadas. Para tiempo de lectura y recuento total de palabras usa [Estadísticas de texto](/es/tools/text-statistics/). Para visualizar palabras individuales, prueba el [generador de nubes de palabras](/es/tools/word-cloud-generator/).
