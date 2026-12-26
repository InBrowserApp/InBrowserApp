## Cómo comprobar si las fuentes están incrustadas en un PDF

Elige un PDF para ver sus recursos de fuentes. Revisa primero las entradas **No incrustada**. Si la imprenta necesita fuentes incrustadas, abre el documento original, elige una fuente que permita incrustarla y exporta de nuevo el PDF con la incrustación activada. Comprueba el archivo nuevo antes de enviarlo.

Busca por nombre para filtrar el informe. Al copiar se incluyen todos los resultados, incluso los que no aparecen en la lista visible. Las páginas se numeran desde 1, incluida la portada. Recursos de fuentes distintos pueden tener el mismo nombre y diferente estado de incrustación.

## ¿Qué significan los detalles de las fuentes?

- **Incrustada** significa que el PDF contiene un flujo de programa de fuente o definiciones de glifos para una fuente Type 3. No garantiza que funcionen todos los glifos. Incluso una fuente estándar como Helvetica puede sustituirse si no está incrustada.
- Un **prefijo de subconjunto** como `ABCDEF+` en `ABCDEF+MyFont` indica que probablemente se incluyeron solo algunos glifos al exportar. Un subconjunto puede estar incrustado. El nombre por sí solo no demuestra qué glifos contiene.
- **ToUnicode** indica un mapa explícito de códigos de caracteres a texto Unicode. Sin él, la copia puede funcionar mediante otras codificaciones. Prueba a [extraer el texto](../pdf-text-extractor/) para comprobar el resultado.

## ¿Por qué puede diferir la lista de la página impresa?

La herramienta recorre los recursos de página y los XObject Form anidados. Un recurso compartido puede aparecer en páginas donde nunca se dibuja. No busca en apariencias de anotaciones ni en patrones. Las páginas escaneadas y las letras convertidas en contornos pueden carecer de recursos de fuentes.

Usa el [comprobador de sangrado PDF](../pdf-bleed-checker/) para las dimensiones de corte o [valida PDF/A](../validate-pdfa/) para los requisitos de archivo. Una lista de fuentes no basta para confirmar que el archivo esté listo para imprimir o cumpla una norma.
