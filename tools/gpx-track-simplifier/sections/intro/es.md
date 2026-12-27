## Cómo reducir un GPX a 500 puntos de trayecto

Si tu dispositivo GPS admite 500 puntos y el archivo contiene 5.000, introduce 500 como límite. El recuento incluye todos los trayectos del archivo. Las rutas y los puntos de paso son independientes y no cuentan para este límite.

Alterna entre los trayectos original y simplificado en el mapa. Revisa curvas cerradas, zigzags y cruces antes de descargar. Si la línea corta una curva, aumenta el límite o [divide el trayecto](../gpx-track-merge-split/) en archivos más pequeños. La distancia mostrada sigue el recorrido horizontal entre coordenadas y excluye los huecos entre segmentos.

## ¿Qué puntos se conservan?

La herramienta elimina primero los puntos que aportan poco a la forma del trayecto y después las curvas más destacadas. Conserva el primer y último punto de cada segmento. Un bucle cerrado necesita puntos adicionales para mostrar el recorrido de ida y vuelta al inicio. El mínimo depende del archivo.

Los puntos conservados mantienen sus coordenadas, elevación, marcas de tiempo y extensiones originales. Al eliminar un punto también se pierden las muestras de frecuencia cardíaca, cadencia u otros sensores guardadas en él. Conserva el original para analizar el entrenamiento. Los resúmenes del dispositivo pueden seguir describiendo el registro completo.

## ¿La simplificación oculta mi ubicación?

No. Las rutas, los puntos de paso y los metadatos permanecen en el archivo y el trayecto aún puede revelar tu domicilio. Usa el [recortador de trayectos GPX](../gpx-track-trimmer/) para eliminar el inicio o el final antes de compartir. Revisa el archivo exportado en el [visor GPX](../gpx-viewer/).
