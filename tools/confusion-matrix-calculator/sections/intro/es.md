## Cómo leer la matriz de confusión

Elige como positiva la clase que quieres detectar, por ejemplo el spam. El correo normal es negativo. Las filas indican la clase real y las columnas, la predicción. Introduce **recuentos** de un mismo umbral y usa 0 para resultados ausentes.

De 200 mensajes, el filtro entregó correctamente 90 normales (TN) y detectó 80 de spam (TP). Marcó por error 10 normales (FP) y dejó pasar 20 de spam (FN).

Si las predicciones están en filas, transpón la tabla. Con la clase negativa primero, arriba va `TN, FP` y abajo `FN, TP`. Comprueba el orden de clases antes de copiar desde scikit-learn.

## Precisión, sensibilidad y F1

- La **precisión** indica qué parte de los mensajes marcados era spam. `TP / (TP + FP)` da 80 de 90, un **88,89 %**.
- La **sensibilidad** (recall) indica qué parte del spam se detectó. `TP / (TP + FN)` da 80 de 100, un **80 %**.
- **F1** es la media armónica de precisión y sensibilidad cuando ambas son positivas. Con los recuentos, `2 × TP / (2 × TP + FP + FN)` da **84,21 %**.

Prioriza la precisión si bloquear correo importante sale caro y la sensibilidad si preocupa dejar pasar spam. Usa una matriz distinta para cada umbral que compares.

## Cuándo engaña la exactitud

La exactitud es la proporción de aciertos `(TP + TN) / total`. Si solo el 1 % es spam, dejar pasar todo da un 99 % de exactitud sin detectar un solo mensaje de spam.

La especificidad es `TN / (TN + FP)` y la tasa de falsos positivos es `FP / (TN + FP)`. La exactitud equilibrada promedia especificidad y sensibilidad, dando igual peso a ambas clases. Explora el efecto de la tasa base en la precisión con la [calculadora del teorema de Bayes](../bayes-theorem-calculator/).

Un guion indica denominador cero. Sin predicciones positivas, la precisión no está definida. Si hay positivos reales, la sensibilidad y F1 valen entonces cero. La exactitud equilibrada requiere al menos un caso real de cada clase.
