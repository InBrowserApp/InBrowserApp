## Prepara un diagrama de manos de bridge

Selecciona **Norte**, **Este**, **Sur** u **Oeste** y elige cartas de la baraja. Si vuelves a seleccionar una carta de esa mano, la quitas. Para mover una carta a otra mano, selecciona primero la mano de destino. Cada mano admite hasta 13 cartas. Selecciona **Probar ejemplo** para ver un reparto completo o usa **Deshacer** para revertir los cambios paso a paso.

Indica el **Dador** y la **Vulnerabilidad** para registrar las condiciones del reparto. Cada mano muestra sus puntos de honor (PH). El as vale 4, el rey 3, la dama 2 y el valet 1. La baraja completa suma 40 PH.

## Abre o pega un reparto en PBN

Abre un archivo `.pbn` o pega un registro y selecciona **Cargar PBN**. También puedes pegar el valor de la etiqueta `Deal`. Portable Bridge Notation enumera las manos en el sentido de las agujas del reloj desde la posición indicada al comienzo de ese valor. Dentro de cada mano, los palos aparecen en el orden de picas, corazones, diamantes y tréboles. Un punto separa los palos, `T` representa el diez y `-` indica una mano desconocida.

```text
[Deal "N:AKJ4.AJ8.KT7.643 T98.KT62.A84.QT2 Q65.Q94.J65.AKJ9 732.753.Q932.875"]
```

## Guarda el reparto para usarlo en otra herramienta de bridge

Selecciona **Copiar PBN** para pegar el reparto actualizado en otra herramienta de bridge o usa **Descargar PBN** para guardarlo en un archivo. La exportación registra las cuatro manos, el dador y la vulnerabilidad, incluso cuando solo se conoce parte del reparto. Las cartas se editan y los archivos se procesan en tu navegador.
