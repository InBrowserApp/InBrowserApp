## ¿Cuánto debe medir el puerto de un subwoofer?

En una caja de **50 L** netos sintonizada a **35 Hz**, un puerto circular de **10 cm de diámetro interior** mide unos **31,15 cm (12,26 pulgadas)**. Un extremo queda a ras del frontal y el otro libre dentro de la caja. Incluye el grosor del panel si el orificio forma parte del conducto.

Introduce el volumen neto, el diámetro interior y la cantidad de puertos idénticos. El resultado es la longitud de **cada puerto**. Para comprobar una caja existente, elige **Frecuencia de sintonía** e introduce la longitud medida de un tubo.

## Volumen neto y área de los puertos

Calcula el [volumen de la caja vacía](../volume-calculator/) con las medidas interiores. Resta el espacio del altavoz, los refuerzos y los tramos de tubo dentro de la caja, incluido el aire de esos tramos. Si la longitud calculada cambia el espacio ocupado, actualiza el volumen neto y repite el cálculo.

Dos tubos del mismo diámetro duplican el área. Mantener el volumen neto y la sintonía exige tubos más largos. Comprueba que quepan y que el aire circule por la boca interior.

## Fórmula y corrección de los extremos

Para cajas bass reflex, una aproximación al modelo de Helmholtz es `L = 23562.5 × N × D² / (V × f²) − k × D`. `L` y `D` son la longitud física y el diámetro interior en cm, `V` el volumen neto en litros, `f` la frecuencia de sintonía en Hz y `N` el número de puertos. El área total es `N × π × D² / 4`.

El aire junto a las bocas también se mueve. La corrección `k × D` compensa esa longitud acústica adicional. Usa `k = 0.732` con un extremo a ras de un panel plano amplio y otro libre, `0.614` con ambos libres y `0.850` con ambos en panel. El panel rodea la boca y no equivale a un ensanchamiento redondeado.

No se modelan puertos de ranura, grandes abocinamientos, paredes cercanas ni velocidad del aire. Mide la sintonía antes de fijar los tubos. Para el cableado, consulta la [calculadora de impedancia de subwoofers](../subwoofer-wiring-calculator/).
