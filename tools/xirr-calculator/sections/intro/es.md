## Cómo calcular la TIR.NO.PER a partir de las fechas de inversión

La TIR.NO.PER (XIRR) mide la rentabilidad anualizada ponderada por el dinero invertido. Tiene en cuenta el importe y la fecha de cada movimiento. Una aportación de julio dispone de menos tiempo para generar rentabilidad que una de enero.

Pega dos columnas sin encabezado, primero la fecha y después el importe. Usa una sola moneda. Pon el signo menos en las compras y comisiones y registra las retiradas y distribuciones como importes positivos. Si aún mantienes la inversión, añade su valor de mercado en positivo en la fecha de valoración. Omite los dividendos reinvertidos que nunca salieron de la cuenta.

## Ejemplo con una aportación adicional

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Invertiste 1.500 y al final tenías 1.650. La ganancia de 150 representa el 10 % del capital invertido. La TIR.NO.PER es de aproximadamente un **12,0487 %** porque la segunda aportación solo estuvo invertida 184 días. En Excel o Google Sheets en español, con las fechas en A1:A3 y los importes en B1:B3, usa `=TIR.NO.PER(B1:B3;A1:A3)`.

## Cómo influyen las fechas en el resultado

XIRR busca la tasa anual `r` que hace que la suma de `importe / (1 + r)^(días / 365)` sea cero. Los días se cuentan desde el primer flujo de caja. Se incluye el 29 de febrero y el divisor sigue siendo 365. Un periodo breve puede dar una tasa anualizada muy alta.

Las filas se ordenan por fecha. Los totales incluyen cada movimiento por separado. La tasa y los días transcurridos se calculan con los saldos diarios distintos de cero. La calculadora admite aportaciones netas seguidas de cobros netos. Alternar los signos puede dar varias tasas o ninguna solución.

Para intervalos regulares, usa la [calculadora de TIR](/tools/irr-calculator/). Si solo tienes el valor inicial y el final, prueba la [calculadora de tasa de crecimiento anual compuesta](/tools/cagr-calculator/). Todos los cálculos se realizan en tu navegador.
