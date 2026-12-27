## Cómo calcular el TSS en ciclismo

Introduce tu potencia umbral funcional (FTP) en la fecha de la salida y la potencia normalizada (NP) indicada por tu ciclocomputador o aplicación. Usa el tiempo durante el que estuvo activo el temporizador, sin las pausas. Puedes introducir 90 minutos o 1 hora y 30 minutos. Los campos de tiempo vacíos cuentan como cero.

Para importar una salida, abre una actividad FIT con una sesión de ciclismo. La calculadora lee los campos registrados `normalized_power` y `total_timer_time`. Debes introducir el FTP por separado. Algunos dispositivos registran muestras de potencia sin guardar la NP. La calculadora no la reconstruye a partir de esas muestras ni la sustituye por la potencia media.

## Training Stress Score e Intensity Factor

El Intensity Factor (IF) es la potencia normalizada dividida entre el FTP. Multiplica la duración en horas por el cuadrado del IF y después por 100 para obtener el Training Stress Score (TSS) basado en potencia.

Para una salida de 90 minutos con 200 W de NP y 250 W de FTP, el IF es `200 ÷ 250 = 0,8`. La salida suma `1,5 × 0,8² × 100 = 96` TSS, o 64 puntos por hora. Una hora al FTP da 100 TSS. Los esfuerzos cortos e intensos pueden tener un IF superior a 1. El cálculo usa la proporción sin redondear.

## ¿Por qué puede diferir mi puntuación de la de mi aplicación?

La potencia normalizada da más peso a los esfuerzos intensos que una media simple. La diferencia puede ser grande en recorridos con desnivel o durante intervalos. Comprueba el FTP vigente en la fecha de la salida, el tratamiento de las pausas y si la aplicación recalcula la NP. Las puntuaciones basadas en frecuencia cardíaca o carrera usan otros métodos. Dos salidas con el mismo TSS pueden tener patrones de intensidad muy distintos.

Consulta la [fórmula de TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Usa la [calculadora de zonas de potencia](/es/tools/cycling-power-zone-calculator/) para convertir el FTP en rangos de entrenamiento o [exporta muestras FIT a CSV](/es/tools/fit-to-csv-converter/) para revisar los vatios registrados.
