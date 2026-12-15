## Cómo crear una curva de aceleración CSS

Elige un valor predefinido o arrastra los dos puntos de control. También puedes introducir sus coordenadas directamente. Selecciona **Reproducir** para comparar tu curva con el movimiento lineal durante el mismo tiempo. Copia el valor en una transición CSS o úsalo como valor de `animation-timing-function`.

Por ejemplo, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` hace que un cambio en `transform` comience despacio, acelere y luego vuelva a frenarse. Esta curva equivale a `ease-in-out`. Cambia `300ms` para ajustar la duración sin cambiar la curva.

## Cómo leer el gráfico

El eje horizontal muestra el tiempo transcurrido como fracción de la duración. El eje vertical muestra el progreso desde el valor inicial hasta el final. Un tramo más inclinado significa un cambio más rápido. El gráfico describe la distribución temporal, no la trayectoria del objeto en la pantalla.

Los extremos permanecen en `(0, 0)` y `(1, 1)`. Los cuatro números de `cubic-bezier(x1, y1, x2, y2)` describen los dos puntos de control intermedios. CSS exige que ambas coordenadas X estén entre 0 y 1. Y puede quedar fuera de ese intervalo. Prueba `cubic-bezier(0.34, 1.56, 0.64, 1)` para ver cómo un objeto supera su destino y vuelve a él. Las propiedades con intervalos limitados, como la opacidad, pueden ocultar este efecto.

## ¿Qué valor predefinido debo usar?

Prueba `ease-out` para un elemento que entra rápidamente en pantalla y se frena hasta detenerse. Usa `ease-in` para una salida que acelera. Elige `linear` para una velocidad constante. Al animar una interfaz, respeta la preferencia `prefers-reduced-motion` del usuario. Para un efecto al pasar el cursor sobre una tarjeta, usa el [generador de sombras CSS](/es/tools/css-box-shadow-generator/) para diseñar los dos estados de la sombra.
