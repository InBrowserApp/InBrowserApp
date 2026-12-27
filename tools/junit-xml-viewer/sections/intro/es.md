## Cómo leer un informe JUnit XML

Descarga el artefacto XML del trabajo de CI o elige un informe local. Por ejemplo, Maven Surefire suele guardar `TEST-*.xml` en `target/surefire-reports`. Con pytest, ejecuta `pytest --junitxml=report.xml` y abre el archivo resultante. Elige un informe UTF-8 cada vez.

Selecciona un recuento de estado para filtrar. Busca por nombre de prueba, clase o suite. Expande un caso con detalles para revisar su mensaje, traza de pila o salida capturada. Copia solo lo necesario y comprueba si los registros contienen secretos antes de compartirlos.

## ¿Qué significan los estados?

El visor lee elementos `testcase` bajo un `testsuite` o una colección `testsuites`, incluidas suites anidadas. Por ejemplo, un caso `test_total` con `<failure message="Expected 42"/>` cuenta como una prueba fallida. Un valor `time` de `0.25` significa un cuarto de segundo.

- `failure` suele indicar una aserción incumplida.
- `error` suele indicar una excepción inesperada o un problema de preparación.
- `skipped` marca una prueba que no se ejecutó.
- Un caso sin ninguno de esos tres elementos hijos cuenta como correcto. Si aparecen varios, error tiene prioridad sobre fallo y después sobre omitida.

## ¿Por qué pueden diferir los totales del panel de CI?

Los recuentos proceden de los casos del archivo, no de los totales en atributos de suite. Los nombres duplicados cuentan por separado. Un panel de CI puede combinar archivos o agrupar reintentos. No se interpretan atributos de estado específicos del ejecutor ni extensiones de reintento. Solo se muestra la salida adjunta directamente a un caso. Un informe con solo totales de suite no tiene resultados individuales para mostrar.

Para buscar en un registro de consola separado usa el [visor de registros de texto](/es/tools/text-log-viewer/). Para la estructura XML subyacente usa [XML a JSON](/es/tools/xml-to-json-converter/).
