## ¿Qué mide el ratio de Sharpe?

El ratio de Sharpe indica cuánto rendimiento obtuvo una inversión por encima de una alternativa libre de riesgo por unidad de volatilidad. Compara fondos con las mismas fechas, moneda y referencia libre de riesgo. Si ambos ratios son positivos, uno mayor indica más exceso de rendimiento por unidad de riesgo.

## Calcularlo con datos anuales

Resta la tasa anual libre de riesgo del rendimiento anual medio aritmético y divide entre la desviación estándar anual de los rendimientos. Para un fondo con un rendimiento medio del 12 %, volatilidad del 15 % y tasa libre de riesgo del 3 %, el ratio es `(12 − 3) / 15 = 0.60`. El resultado no tiene unidades. La [tasa de crecimiento anual compuesto](../cagr-calculator/) mide el crecimiento compuesto y puede diferir de la media aritmética.

## Calcularlo con rendimientos mensuales

Pega una columna de rendimientos porcentuales de meses consecutivos, incluidas las pérdidas y los meses con rendimiento cero. Usa rendimientos totales con las distribuciones reinvertidas, no precios ni saldos. Se ignoran las líneas vacías, así que comprueba que no falten meses. Todos los cálculos se realizan en el navegador.

La calculadora convierte una tasa anual efectiva libre de riesgo constante en su equivalente mensual: calcula la raíz duodécima de uno más la tasa expresada en decimal y resta uno. Resta esa tasa mensual del rendimiento mensual medio, divide entre la desviación estándar muestral (con `n − 1`) y multiplica por `√12` para anualizar.

Con rendimientos mensuales del 3 %, −1 % y 1 % y una tasa libre de riesgo de cero, la media es 1 % y la desviación estándar muestral es 2 %. El ratio anualizado es aproximadamente 1,732. Tres meses ilustran el cálculo, pero producen una estimación muy incierta. El escalado por raíz cuadrada supone rendimientos mensuales no correlacionados y varianza estable.

## ¿Puede ser negativo el ratio de Sharpe?

Sí. Un ratio negativo indica que la inversión obtuvo menos que la referencia libre de riesgo. Con el mismo exceso de rendimiento negativo, una mayor volatilidad acerca el ratio a cero; compara por separado los rendimientos y riesgos subyacentes. Con volatilidad cero, el ratio no está definido. Para medir tu rendimiento con aportaciones y retiradas en fechas diferentes, usa la [calculadora XIRR](../xirr-calculator/).
